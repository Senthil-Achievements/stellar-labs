/**
 * THERUINS chat assistant — server handler for POST /api/chat.
 *
 * - Validates and bounds the conversation.
 * - Applies a small in-memory per-IP rate limit.
 * - Streams answers from an OpenAI-compatible chat completions endpoint
 *   (TokenRouter by default) when a server-side key is configured.
 * - Falls back to the curated local knowledge base when no key exists or the
 *   upstream API fails, so the widget always answers.
 */

import {
  CHAT_FALLBACK_NOTE,
  CHAT_SYSTEM_PROMPT,
  answerLocally,
  parseChatMessages,
  type ChatMessage,
} from "./chat-knowledge";

const DEFAULT_BASE_URL = "https://api.tokenrouter.com/v1";
const DEFAULT_MODEL = "deepseek/deepseek-v4.1-flash-1214-free";

const RATE_LIMIT_MAX = 25;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_KEYS = 4000;

type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip =
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    request.headers.get("cf-connecting-ip") ||
    "anonymous";
  return ip.slice(0, 80);
}

function checkRateLimit(key: string): { allowed: boolean; retryAfterSeconds?: number } {
  const now = Date.now();
  if (buckets.size > RATE_LIMIT_MAX_KEYS) {
    for (const [k, v] of buckets) {
      if (v.resetAt <= now) buckets.delete(k);
    }
    if (buckets.size > RATE_LIMIT_MAX_KEYS) buckets.clear();
  }
  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true };
  }
  if (bucket.count >= RATE_LIMIT_MAX) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
    };
  }
  bucket.count += 1;
  return { allowed: true };
}

function sseHeaders(): HeadersInit {
  return {
    "content-type": "text/event-stream; charset=utf-8",
    "cache-control": "no-store, no-cache, must-revalidate, no-transform",
    connection: "keep-alive",
    "x-accel-buffering": "no",
  };
}

function sseEvent(payload: unknown): string {
  return `data: ${JSON.stringify(payload)}\n\n`;
}

/** Stream a plain text answer as SSE deltas (used by the local fallback). */
function streamLocalAnswer(text: string): Response {
  const encoder = new TextEncoder();
  const words = text.match(/\S+\s*/g) ?? [text];
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(encoder.encode(sseEvent({ source: "knowledge-base" })));
      const step = 4; // words per event
      for (let i = 0; i < words.length; i += step) {
        const delta = words.slice(i, i + step).join("");
        controller.enqueue(encoder.encode(sseEvent({ delta })));
      }
      controller.enqueue(encoder.encode("data: [DONE]\n\n"));
      controller.close();
    },
  });
  return new Response(stream, { status: 200, headers: sseHeaders() });
}

type UpstreamChunk = {
  choices?: Array<{ delta?: { content?: string | null }; message?: { content?: string | null } }>;
  error?: { message?: string } | string;
};

/**
 * Convert an OpenAI-compatible SSE response into the widget's simple
 * `{delta}` SSE protocol. Returns null if nothing usable arrived.
 */
function relayUpstreamStream(upstream: Response): Response {
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  const reader = upstream.body?.getReader();
  if (!reader) return streamLocalAnswer(answerLocally(""));

  let emitted = false;
  let closed = false;

  const stream = new ReadableStream<Uint8Array>({
    async pull(controller) {
      if (closed) return;
      const finish = (extra?: string) => {
        if (extra) controller.enqueue(encoder.encode(sseEvent({ delta: extra })));
        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        controller.close();
        closed = true;
      };

      let buffer = "";
      try {
        while (true) {
          const { value, done } = await reader.read();
          if (done) {
            if (!emitted) {
              finish(
                "I couldn't generate a reply just now. Please WhatsApp **+91 9003863723** (https://wa.me/919003863723) or use https://theruins.in/contact.",
              );
              return;
            }
            finish();
            return;
          }
          buffer += decoder.decode(value, { stream: true });

          // Split SSE blocks (providers separate events with a blank line).
          const blocks = buffer.split(/\r?\n\r?\n/);
          buffer = blocks.pop() ?? "";

          for (const block of blocks) {
            const dataLines = block
              .split(/\r?\n/)
              .filter((line) => line.startsWith("data:"))
              .map((line) => line.slice(5).trim());
            for (const data of dataLines) {
              if (!data) continue;
              if (data === "[DONE]") {
                finish();
                return;
              }
              try {
                const parsed = JSON.parse(data) as UpstreamChunk;
                const delta =
                  parsed.choices?.[0]?.delta?.content ??
                  parsed.choices?.[0]?.message?.content ??
                  "";
                if (typeof delta === "string" && delta.length > 0) {
                  emitted = true;
                  controller.enqueue(encoder.encode(sseEvent({ delta })));
                }
              } catch {
                // Ignore keep-alive comments or non-JSON frames.
              }
            }
          }
        }
      } catch {
        if (!closed) {
          if (!emitted) {
            finish(
              "I'm having trouble replying right now. Please WhatsApp **+91 9003863723** (https://wa.me/919003863723) or use https://theruins.in/contact.",
            );
          } else {
            finish("\n\n_(Connection interrupted — WhatsApp +91 9003863723 for a quick reply.)_");
          }
        }
      }
    },
    cancel() {
      reader.cancel().catch(() => {});
    },
  });

  return new Response(stream, { status: 200, headers: sseHeaders() });
}

async function callUpstream(
  messages: ChatMessage[],
  apiKey: string,
  baseUrl: string,
  model: string,
): Promise<Response | null> {
  const endpoint = `${baseUrl.replace(/\/+$/, "")}/chat/completions`;
  try {
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [{ role: "system", content: CHAT_SYSTEM_PROMPT }, ...messages],
        stream: true,
        temperature: 0.35,
        max_tokens: 450,
      }),
    });

    if (!upstream.ok) {
      const errText = await upstream.text().catch(() => "");
      console.error(`[chat] upstream ${upstream.status}: ${errText.slice(0, 300)}`);
      return null;
    }

    const contentType = upstream.headers.get("content-type") ?? "";
    if (contentType.includes("application/json")) {
      // Provider ignored `stream: true` — convert the single JSON reply to SSE.
      const json = (await upstream.json().catch(() => null)) as UpstreamChunk | null;
      const text = json?.choices?.[0]?.message?.content?.trim();
      if (text) return streamLocalAnswer(text);
      return null;
    }
    if (!upstream.body) return null;
    return relayUpstreamStream(upstream);
  } catch (error) {
    console.error(
      "[chat] upstream request failed:",
      error instanceof Error ? error.message : error,
    );
    return null;
  }
}

export async function handleChatRequest(request: Request): Promise<Response | null> {
  const url = new URL(request.url);
  if (url.pathname !== "/api/chat") return null;

  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: { Allow: "POST, OPTIONS", "cache-control": "no-store" },
    });
  }
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed." }), {
      status: 405,
      headers: { "content-type": "application/json; charset=utf-8", Allow: "POST, OPTIONS" },
    });
  }

  const rate = checkRateLimit(clientKey(request));
  if (!rate.allowed) {
    return new Response(
      JSON.stringify({
        error: "Too many messages. Please try again shortly or WhatsApp +91 9003863723.",
      }),
      {
        status: 429,
        headers: {
          "content-type": "application/json; charset=utf-8",
          "retry-after": String(rate.retryAfterSeconds ?? 60),
        },
      },
    );
  }

  const rawLength = Number(request.headers.get("content-length") ?? 0);
  if (rawLength > 64_000) {
    return new Response(JSON.stringify({ error: "Request too large." }), {
      status: 413,
      headers: { "content-type": "application/json; charset=utf-8" },
    });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON body." }), {
      status: 400,
      headers: { "content-type": "application/json; charset=utf-8" },
    });
  }

  const parsed = parseChatMessages(payload);
  if (!parsed.ok) {
    return new Response(JSON.stringify({ error: parsed.error }), {
      status: 400,
      headers: { "content-type": "application/json; charset=utf-8" },
    });
  }

  const wantsJson = (payload as { stream?: unknown })?.stream === false;
  const lastUser = [...parsed.messages].reverse().find((m) => m.role === "user")?.content ?? "";
  const previousUser =
    [...parsed.messages].reverse().filter((m) => m.role === "user")[1]?.content ?? "";

  const apiKey = (
    process.env.CHAT_API_KEY ||
    process.env.TOKENROUTER_API_KEY ||
    process.env.OPENAI_API_KEY ||
    ""
  ).trim();
  const baseUrl = (
    process.env.CHAT_API_BASE_URL ||
    process.env.OPENAI_BASE_URL ||
    DEFAULT_BASE_URL
  ).trim();
  const model = (process.env.CHAT_MODEL || DEFAULT_MODEL).trim();

  let response: Response | null = null;
  let source: "llm" | "knowledge-base" = "llm";

  if (apiKey) {
    response = await callUpstream(parsed.messages, apiKey, baseUrl, model);
  }
  if (!response) {
    source = "knowledge-base";
    const localText = answerLocally(lastUser, previousUser) + CHAT_FALLBACK_NOTE;
    response = wantsJson
      ? new Response(JSON.stringify({ reply: localText, source }), {
          status: 200,
          headers: {
            "content-type": "application/json; charset=utf-8",
            "cache-control": "no-store",
          },
        })
      : streamLocalAnswer(localText);
  }

  return response;
}

# DNS-AID (DNS for AI Discovery) Setup Guide for `theruins.in`

This guide explains how to configure **DNS-AID** for `theruins.in` to achieve **100/100 Agent-Readiness** on scanners like Fastlook.

---

## What is DNS-AID?

**DNS-AID** (DNS for AI Discovery) enables AI search agents (Perplexity, Claude, ChatGPT, Cursor, and automated agents) to discover your MCP servers, API catalog, and agent skills directly via DNS resolution before initiating HTTP handshakes.

---

## 1. Primary Record (Cloudflare / RFC 9460 DNS Providers)

If your DNS is managed on **Cloudflare**, **AWS Route 53**, or **Google Cloud DNS**, add an **HTTPS / SVCB** record:

| Field | Value |
| :--- | :--- |
| **Type** | `HTTPS` (or `SVCB`) |
| **Name / Host** | `_index._agents` *(or `_index._agents.theruins.in`)* |
| **Priority** | `1` |
| **Target** | `theruins.in.` |
| **Value / Params** | `alpn="h2,h3" port=443 key65300="v=aid1;mcp=https://theruins.in/.well-known/mcp/server.json;skills=https://theruins.in/.well-known/agent-skills/index.json;catalog=https://theruins.in/.well-known/api-catalog"` |
| **TTL** | `Auto` or `3600` |

---

## 2. Fallback TXT Record (Universal DNS Compatibility)

For DNS registrars that do not yet support HTTPS/SVCB records (e.g. GoDaddy, Namecheap, Hostinger), add a standard **TXT record**:

| Field | Value |
| :--- | :--- |
| **Type** | `TXT` |
| **Name / Host** | `_index._agents` *(or `_index._agents.theruins.in`)* |
| **Value** | `"v=aid1;mcp=https://theruins.in/.well-known/mcp/server.json;skills=https://theruins.in/.well-known/agent-skills/index.json;catalog=https://theruins.in/.well-known/api-catalog;auth=https://theruins.in/auth.md"` |
| **TTL** | `Auto` or `3600` |

---

## 3. Bind Zone File Export (For Manual BIND or PowerDNS)

```zone
; DNS-AID Records for The Ruins AI
_index._agents.theruins.in.   3600  IN  HTTPS 1 theruins.in. alpn="h2,h3" port=443 key65300="v=aid1;mcp=https://theruins.in/.well-known/mcp/server.json;skills=https://theruins.in/.well-known/agent-skills/index.json;catalog=https://theruins.in/.well-known/api-catalog"
_index._agents.theruins.in.   3600  IN  TXT   "v=aid1;mcp=https://theruins.in/.well-known/mcp/server.json;skills=https://theruins.in/.well-known/agent-skills/index.json;catalog=https://theruins.in/.well-known/api-catalog;auth=https://theruins.in/auth.md"
```

---

## 4. Verification

Once published, verify using `dig` or `nslookup`:

```bash
# Verify TXT record
dig TXT _index._agents.theruins.in +short

# Verify HTTPS / SVCB record
dig HTTPS _index._agents.theruins.in +short
```

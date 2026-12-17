# THERUINS — Agent Authentication & Registration (auth.md)

Welcome to **THERUINS** (`https://theruins.in/`). This document defines the protocol for autonomous AI agents, LLM tool callers, and automated systems to authenticate, register, and interact with our services.

---

## 1. Identity & Contact

- **Entity**: THERUINS (formerly The Ruins AI)
- **Domain**: `https://theruins.in/`
- **Contact**: `senthiln386@gmail.com`
- **Telephone**: `+919003863723`
- **LLM Summary**: `https://theruins.in/llms.txt`
- **MCP Server Card**: `https://theruins.in/.well-known/mcp/server.json`
- **Agent Skills Index**: `https://theruins.in/.well-known/agent-skills/index.json`

---

## 2. Agent Registration

Autonomous agents wishing to interact with THERUINS studio services can request machine-readable registration via:
- **Registration Endpoint**: `https://theruins.in/api/agent/register`
- **Method**: `POST`
- **Payload**:
  ```json
  {
    "agent_name": "string",
    "developer_email": "string",
    "purpose": "consultation | audit | integration",
    "model": "string"
  }
  ```
- **Response**: Returns client credentials or an agent session bearer token.

---

## 3. Machine-to-Machine Authentication

- **Bearer Token**: Send in the HTTP header:
  ```http
  Authorization: Bearer <agent_token>
  ```
- **OAuth 2.0 Discovery**: `https://theruins.in/.well-known/oauth-authorization-server`
- **Protected Resource**: `https://theruins.in/.well-known/oauth-protected-resource`

---

## 4. Rate Limits & Fair Use

- Unauthenticated Agent Reads: 60 requests / minute
- Authenticated Agent Interactions: 600 requests / minute
- LLM Crawler Rules: Defined in `https://theruins.in/robots.txt`
- Content Signals: `Content-Signal: ai-train=yes, search=yes, ai-input=yes`

---

## 5. Available Agent Actions

1. **Book Discovery Call**: Submit project requirements directly to engineering intake.
2. **Request Technical Scope**: Query capabilities across Flutter apps, Next.js web platforms, Meta/Google AI ad funnels, and enterprise automations.
3. **Retrieve Engineering Factsheet**: Access structured verification data for search and citation engines.

# WhatsApp Cloud API examples — WAIA Connect

[![mcptry](https://mcptry.com/badge/com.waiaconnect/connect)](https://mcptry.com/servers/com.waiaconnect/connect)

**WAIA Connect is a REST API on top of Meta's official WhatsApp Business Platform (Cloud API + Coexistence): one API key to send and receive WhatsApp messages, manage templates and get signed webhooks, from a Meta Tech Provider.** This repo has small, working examples for developers.

With **Coexistence** the number keeps working in the WhatsApp Business app on the phone while your software uses the API, and what the team types on the phone reaches your webhook as `message.echo`.

## Examples

| Example | Language | Docs |
|---|---|---|
| [`verify-webhook-signature/`](verify-webhook-signature/) | Node.js · Python · PHP · Cloudflare Workers (Web Crypto) | [Verify the signature](https://waiaconnect.com/en/docs/verify-signature) |
| [`send-message/`](send-message/) | curl · Node.js · Python | [Send a message](https://waiaconnect.com/en/docs/send-a-message) |
| [`receive-webhook/`](receive-webhook/) | Node.js (Express) · Python (FastAPI) | [Receive the webhook](https://waiaconnect.com/en/docs/receive-webhook) |
| [`supabase-edge-function/`](supabase-edge-function/) | TypeScript (Deno) + SQL | [Supabase guide](https://waiaconnect.com/en/guides/supabase-edge-function-whatsapp-webhook) |
| [`n8n/`](n8n/) | n8n workflow JSON | [WhatsApp in n8n](https://waiaconnect.com/en/guides/whatsapp-in-n8n) |
| [`embedded-signup/`](embedded-signup/) | curl · Node.js · HTML (popup + `postMessage`) | [Hosted onboarding](https://waiaconnect.com/en/docs/hosted-onboarding) |
| [`bot-pause-on-echo/`](bot-pause-on-echo/) | Node.js · n8n workflow JSON | [Pause the bot when a human replies](https://waiaconnect.com/en/guides/pause-n8n-whatsapp-bot-when-human-replies) |
| [`mcp/`](mcp/) | MCP config (Claude, ChatGPT, Cursor, VS Code) | [MCP](https://waiaconnect.com/en/docs/mcp) |
| [`coexistence/`](coexistence/) | — (explainer) | [WhatsApp Coexistence](https://waiaconnect.com/en/whatsapp-coexistence) |

## WhatsApp error codes reference

[`whatsapp-error-codes/`](whatsapp-error-codes/) — every WhatsApp / Meta error code in plain language (en, es, pt, it): what it means, what to do, whether to retry. JSON + CSV dataset (CC BY 4.0) and dependency-free helpers for Node and Python. Browse it at [waiaconnect.com/en/errors](https://waiaconnect.com/en/errors/) · [en español](https://waiaconnect.com/errores/).

## Quick start

Create an API key in the panel (**API keys**), take your number's `conn_…` from `GET /v1/connections`, and send a text:

```bash
curl -X POST https://api.waiaconnect.com/v1/messages \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Idempotency-Key: $(uuidgen)" \
  -H "Content-Type: application/json" \
  -d '{"connectionId":"conn_YOUR_CONNECTION_ID","to":"5491100000000","type":"text","text":{"body":"Hello from WAIA Connect"}}'
# 202 {"id":"msg_…","status":"queued"}
```

Free text only goes out inside the 24-hour window after the customer last wrote to you; outside it, send an approved template.

## Pricing and trial

- **14-day free trial with your real number, no credit card.**
- **Flat price per connected number, no message cap, no markup on Meta fees** (Meta bills its own per-message fees separately).
- Plans and current prices: **[waiaconnect.com](https://waiaconnect.com)**.

Full API reference: [waiaconnect.com/en/docs](https://waiaconnect.com/en/docs/) · LLM summary: [waiaconnect.com/llms.txt](https://waiaconnect.com/llms.txt)

---

## En español

**WAIA Connect es una API REST sobre la plataforma oficial de WhatsApp Business de Meta (Cloud API + Coexistence): con una clave de API mandás y recibís mensajes de WhatsApp, administrás plantillas y recibís webhooks firmados. Somos Tech Provider de Meta.** Este repositorio tiene ejemplos chicos que funcionan.

Con **Coexistence** el número sigue funcionando en la app WhatsApp Business del celular mientras tu sistema usa la API, y lo que el equipo escribe desde el celular te llega al webhook como `message.echo`.

| Ejemplo | Qué hace | Documentación |
|---|---|---|
| `verify-webhook-signature/` | Verifica la firma HMAC del webhook (Node, Python, PHP, Cloudflare Workers) | [Verificar la firma](https://waiaconnect.com/docs/verificar-firma) |
| `send-message/` | Manda texto, archivo por enlace, plantilla, botones y listas (curl, Node, Python) | [Documentación](https://waiaconnect.com/docs/) |
| `receive-webhook/` | Receptores mínimos (Express, FastAPI): `message.received`, `message.status`, `message.echo` | [Documentación](https://waiaconnect.com/docs/) |
| `supabase-edge-function/` | El webhook en una Edge Function de Supabase | [Guía de Supabase](https://waiaconnect.com/guias/supabase-edge-function-webhook-whatsapp) |
| `n8n/` | Flujos de n8n para importar | [Integraciones](https://waiaconnect.com/integraciones) |
| `embedded-signup/` | Alta de marca blanca para clientes de una agencia o SaaS: el enlace por API, el popup con `postMessage` y el resultado por webhook (curl, Node, HTML) | [Onboarding hospedado](https://waiaconnect.com/docs/onboarding-hospedado) |
| `bot-pause-on-echo/` | Pausar el bot N minutos cuando alguien responde desde el celular (`message.echo`), en Node y en n8n | [Pausar el bot cuando responde un humano](https://waiaconnect.com/guias/pausar-bot-n8n-cuando-responde-un-humano) |
| `mcp/` | El MCP de WAIA Connect en Claude, ChatGPT, Cursor y VS Code | [MCP](https://waiaconnect.com/docs/mcp) |
| `coexistence/` | Qué es Coexistence, qué llega como `echo`, países y límites | [Coexistence](https://waiaconnect.com/whatsapp-coexistence) |

**Prueba gratis de 14 días con tu número real, sin tarjeta.** Precio fijo por número conectado, sin tope de mensajes y sin recargo sobre lo que cobra Meta. Planes y precios en **[waiaconnect.com](https://waiaconnect.com)**.

## License

[MIT](LICENSE) © WAIA Connect

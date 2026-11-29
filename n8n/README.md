# WhatsApp in n8n with WAIA Connect

Importable n8n workflows, the same ones published on [waiaconnect.com](https://waiaconnect.com/en/integrations). No secrets inside: credentials are placeholders you fill in n8n.

| File | What it does |
|---|---|
| `waia-connect-whatsapp-customer-service.json` | **Complete WhatsApp customer service**: AI replies from your business instructions, hand-off to a person, goes quiet when you reply from the phone (`message.echo`, Coexistence), opening hours, opt-out, signature check. Needs n8n 2.3.0+ and your own OpenAI/Anthropic key. |
| `waia-connect-webhook.json` | Receive events (base): webhook POST + Header Auth, optional signature check, branch by event type. |
| `waia-connect-auto-reply.json` | Reply automatically to an incoming `message.received`. |
| `waia-connect-notify-crm.json` | Push incoming messages to a CRM or sheet (generic HTTP node). |
| `waia-connect-send-template.json` | Send an approved template (`POST /v1/messages`). |
| `waia-connect-send-template-media.json` | Send a template with a file in the header (by link). |
| `template-official/` | The customer-service flow prepared for the official n8n template gallery (English-only notes, no disabled nodes, no pinData) + `SUBMISSION.md`. |
| [`../bot-pause-on-echo/n8n/`](../bot-pause-on-echo/n8n/) | Only the pause: the bot goes quiet in a chat for N minutes when a human replies from the phone (`message.echo`). |
| `waia-connect-ai-assistant.json` | Technical example: wire an LLM to the API (your own AI key). |

**Import:** n8n → *Workflows → ⋮ → Import from File*. Each workflow has a sticky note with its steps.
⚠ The n8n Webhook trigger defaults to GET: Connect delivers **POST** with a JSON body. Authenticate with the static header (`X-Connect-Token`, Header Auth credential) or verify the HMAC signature.

Guide: [WhatsApp customer service bot in n8n](https://waiaconnect.com/en/guides/whatsapp-in-n8n) · [Static header vs signature](https://waiaconnect.com/en/docs/authenticate-webhook)

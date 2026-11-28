# n8n template submission — WAIA Connect

Paste-ready content for **n8n.io → Creators → Submit workflow**. The file to upload is [`workflow.json`](workflow.json) (same folder).

## Title (≤ 60 characters)

```
WhatsApp AI customer service with human hand-off
```

## Description

```markdown
## Who is this for
Small and mid-size businesses that answer customers on WhatsApp and want an AI assistant that knows when to step aside: shops, clinics, agencies, restaurants. Also for agencies and developers who build WhatsApp automations for clients on n8n. Works with a number on the **WhatsApp Cloud API** or in **Coexistence** (the WhatsApp Business app keeps working on the phone).

## What it does
- Answers incoming WhatsApp messages with AI, using **your business instructions** (what you sell, hours, tone) and **memory per contact**.
- **Hands off to a person** when the customer asks for one or the AI doesn't know: alerts you (email or a WhatsApp template) and goes quiet in that chat.
- **Goes quiet when you reply from the WhatsApp Business app** (Coexistence, `message.echo` event), so the bot never talks over you.
- **Business hours:** outside them, one notice and nothing else.
- **Opt-out:** "stop" and the bot never writes again (until "start").
- **Audio and images:** an honest reply instead of silence.
- **Never answers twice:** dedupe by WhatsApp message id.
- **Send errors** are logged and alerted, never retried in a loop.
- Optional: uses the imported **chat history** (`history.batch`) as context.

## How it works
1. A **Webhook** node receives the events from WAIA Connect (POST, Header Auth with a static token).
2. The raw body is checked against the **HMAC-SHA256 signature** (`X-Connect-Signature-256` over `timestamp.body`, constant-time compare, 5-minute anti-replay window). Invalid → 401.
3. A **Switch** routes by event: `message.received`, `message.echo`, `message.status`, and the history events.
4. For each incoming message, a single **Decide** step reads the contact state (n8n Data tables) and picks one action: opt-out, opt-in, closed notice, media reply, hand-off, AI reply or stay quiet.
5. The **AI Agent** (OpenAI by default) answers from your instructions; if it can't, it asks for a person.
6. Every reply goes out through one **HTTP Request** to `POST /v1/messages` of WAIA Connect, with an `Idempotency-Key` so a repeat never sends twice.

## Setup
1. Press ▶ on **Run once: create tables** (creates 4 Data tables).
2. Create the credentials (no secret lives in the nodes):
   - **Connect webhook token** → Header Auth, Name `X-Connect-Token`, Value your `wct_…` token.
   - **Connect API key** → Header Auth, Name `Authorization`, Value `Bearer wc_live_…`.
   - **OpenAI** and, for email alerts, **SMTP**.
3. In the **Config** node, describe your business in `businessInstructions` and set `timezone`, `openingHours` and `ownerEmail`. Paste your `whsec_…` in `signingSecret`.
4. Activate the workflow and copy the Production URL of **Connect webhook**.
5. In WAIA Connect → Webhooks → Add endpoint: paste the URL, select `message.received`, `message.echo` and `message.status`, generate the static token and press Test.

## Requirements
- A WAIA Connect account (14-day trial, no card): https://waiaconnect.com
- A WhatsApp number connected in WAIA Connect (Cloud API or Coexistence).
- n8n 2.3.0 or newer (Data tables).
- An OpenAI API key, or any n8n chat model.
- Optional: an SMTP account for email alerts.

## How to customize
- Everything lives in the **Config** node: business instructions, hours, fixed texts, opt-out / human keywords, quiet times (`ownerReplySilenceMinutes`, `handoffSilenceHours`).
- Alerts: `ownerAlert` = `email`, `whatsapp_template` (an approved template with one body variable) or `none`.
- Swap **OpenAI model** for any n8n chat model (Anthropic Claude, Gemini, Ollama…).
- Branch after **Event type** to push messages to a CRM, a sheet or a database.
- To send files, `POST /v1/messages` takes a public `link`.

Docs: https://waiaconnect.com/en/docs · Guide: https://waiaconnect.com/en/guides/whatsapp-in-n8n
```

## Categories

- AI
- Support (Customer Support)
- Communication

## Tags

`whatsapp`, `whatsapp business`, `whatsapp cloud api`, `coexistence`, `customer service`, `ai agent`, `chatbot`, `human handoff`, `openai`, `webhook`, `hmac`

## Suggested screenshots (to capture by hand; none are generated)

1. **Full canvas** after import, zoomed to fit: the four sticky notes on the left (What it does, Requirements, Setup) and the flow from *Connect webhook* through *Event type* and *Route* to *Send via Connect*.
2. **Signature and routing close-up:** *Connect webhook → Read raw body → Config → HMAC of the body → Check signature → Signature OK?* with *Accept (200)* / *Reject (401)* and the *Event type* switch with its outputs visible.
3. **A successful test execution** (n8n Executions view) of a `message.received` reaching *AI agent* and *Send via Connect*, with the customer phone and message text blurred or from a test number.

Existing reference image in this repo: [`../waia-connect-whatsapp-customer-service.png`](../waia-connect-whatsapp-customer-service.png) (the published flow; retake it from `workflow.json`, since the sticky notes changed).

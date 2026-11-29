# Pause the bot when a human replies from the phone (`message.echo`)

With **Coexistence** your number keeps working in the WhatsApp Business app while your bot uses the API. Every message the team sends **from the app** reaches your webhook as **`message.echo`** (`origin: "device"`, `message.from` = your business number, `message.to` = the customer). Use it to let the person take over: the bot goes quiet in **that** chat for N minutes.

Guide (same names, same pattern): [Pause your n8n WhatsApp bot when a human replies](https://waiaconnect.com/en/guides/pause-n8n-whatsapp-bot-when-human-replies) · [Event types](https://waiaconnect.com/en/docs/event-types) · [Verify the signature](https://waiaconnect.com/en/docs/verify-signature) · [Idempotency](https://waiaconnect.com/en/docs/idempotency)

| Folder | What it does |
|---|---|
| [`node/`](node/) | No dependencies (Node 18+): verifies the signature, dedupes on the event `id`, silences the chat on `message.echo`, and only answers a `message.received` when the chat is not silenced, with `Idempotency-Key: reply-<wamid>`. Tests: `node --test`. |
| [`n8n/waia-connect-bot-pause-on-echo.json`](n8n/waia-connect-bot-pause-on-echo.json) | The same as an importable n8n workflow (Data Tables, Crypto node for the HMAC). Its nodes are the ones of the [complete customer-service workflow](../n8n/), reduced to this pattern. |

## The pattern, in four pieces

1. **Signed webhook.** `X-Connect-Signature-256: sha256=HMAC_SHA256(secret, "<X-Connect-Timestamp>.<raw body>")`. Bad signature → `401`.
2. **Anti-replay.** The timestamp is inside what is signed: reject anything older than **5 minutes**. Then dedupe on the event `id` (`evt_…`): WAIA Connect retries when it doesn't get a 2xx.
3. **The echo → "human" for N minutes.** On `message.echo`, store `silencedUntil = now + ownerReplySilenceMinutes` for `message.to`. Each new reply from the phone extends it. Default: **120 minutes**.
4. **The bot checks before answering.** On `message.received`, if `silencedUntil` is in the future, do nothing. If it answers, the send carries an `Idempotency-Key` tied to the incoming WhatsApp id: a retry returns the same message instead of sending another.

## Keep in mind

- **Only Coexistence numbers produce echoes.** Messages your bot sends through the API do not come back as `message.echo`.
- **The app's automatic messages** (greeting, away) also leave from the phone: if they are on, they count as a human reply.
- Messages from a linked device (WhatsApp Web, the computer, a tablet) also arrive as echoes; per Meta, all except WhatsApp for Windows and Wear OS. The echo does not say which device sent it.
- To give the chat back to the bot early, clear that customer's `silencedUntil`.

## Run it

```bash
cd node
node --test
CONNECT_WEBHOOK_SECRET=whsec_YOUR_ENDPOINT_SECRET \
CONNECT_API_KEY=YOUR_API_KEY \
OWNER_REPLY_SILENCE_MINUTES=120 \
node server.js          # POST /webhook; subscribe it to message.received and message.echo
```

**n8n:** *Workflows → ⋮ → Import from File*, then follow the *Start here* note (create the tables once, two Header Auth credentials, your `whsec_…` in **Config**, subscribe the webhook to `message.received` and `message.echo`).

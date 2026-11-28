# WhatsApp Coexistence: the WhatsApp Business app and the API on the same number

**Coexistence** is Meta's official way to keep using a number in the **WhatsApp Business app on the phone** while your software uses it **at the same time through the Cloud API**. Same number, same account, same conversations: the team keeps answering from the phone and you add automation, a CRM or a bot without cutting that service.

## How it connects
Through **Embedded Signup**, Meta's official window: the number's owner logs in with Facebook, picks or creates the business portfolio and, at the end, scans a QR code from the WhatsApp Business app (*Settings → Linked devices*). With WAIA Connect you can do it from the panel or send your customer a branded onboarding link, so they never hand you their Meta credentials.

## What your system receives
- `message.received`: incoming messages.
- **`message.echo`**: what the team types **on the phone**, with its content (`data.origin = "device"`). It does not count against your plan. See [`../receive-webhook/`](../receive-webhook/).
- `message.status`: sent, delivered, read, failed. A receipt with `origin: "device"` belongs to a message sent from the phone.
- `message.edited` / `message.revoked`, and the chat history if you choose it when connecting (`history.batch`, `history.completed`, `history.synced`; up to 6 months, Meta shares it only once).

## Countries
Coexistence works with numbers from almost every country; what counts is the **number's country code**. According to Infobip and 8x8 (other providers of the platform; Meta does not publish a country list) it is not available for **Nigeria (+234)** and **South Africa (+27)**, where the Cloud API works. In sanctioned places (Cuba, Iran, North Korea, Syria, Crimea, Donetsk, Luhansk) neither works. Up-to-date list: [Is Coexistence available in my country?](https://waiaconnect.com/en/guides/coexistence-countries)

## Limits (Meta's, with any provider)
- WhatsApp Business app **2.24.17 or later**.
- Broadcast lists and view-once messages are disabled; groups, disappearing messages, live location and calling through the API are not supported.
- The number is capped at **20 messages per second**.
- Open the app on the primary phone regularly: after about **14 days** without use, Meta disconnects the number.
- Messages sent from the app stay free; messages sent through the API carry Meta's usual pricing.

More: [WhatsApp Coexistence](https://waiaconnect.com/en/whatsapp-coexistence) · [Cloud API or Coexistence](https://waiaconnect.com/en/whatsapp-cloud-api-vs-coexistence) · [Connect your number (step by step)](https://waiaconnect.com/en/docs/connect-whatsapp-coexistence-guide)

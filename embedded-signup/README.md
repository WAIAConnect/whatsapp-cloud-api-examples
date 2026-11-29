# Embedded signup: your customers connect their own WhatsApp number

For agencies and SaaS: your customer connects **their** number on a page with **your brand**, without sharing their Meta credentials with you and without entering your WAIA Connect panel. You get the result by webhook, with **your** `externalId`.

Docs: [Hosted onboarding](https://waiaconnect.com/en/docs/hosted-onboarding) · [Webhooks with the API](https://waiaconnect.com/en/docs/webhooks-api) · [Intro page of the link](https://waiaconnect.com/en/docs/onboarding-link-intro-page) · [Event types](https://waiaconnect.com/en/docs/event-types) · [Integrator journey](https://waiaconnect.com/en/docs/integrator-journey)

| Folder | What it does | Based on |
|---|---|---|
| [`curl/create-link.sh`](curl/create-link.sh) | Create the link (`POST /v1/onboarding-links`) with its webhook; follow it with `GET`, list by `externalId`, revoke with `DELETE`. | [Hosted onboarding](https://waiaconnect.com/en/docs/hosted-onboarding), [Webhooks with the API](https://waiaconnect.com/en/docs/webhooks-api) |
| [`node/create-link.mjs`](node/create-link.mjs) | The same from Node: a link you send by hand (WhatsApp, email…), with `intro: "minimal"`. | [Hosted onboarding](https://waiaconnect.com/en/docs/hosted-onboarding), [Intro page](https://waiaconnect.com/en/docs/onboarding-link-intro-page) |
| [`node/server.js`](node/server.js) | No dependencies: serves the page, creates the link for the popup (`returnOrigin`) and receives the signed webhook (`connection.created`, `onboarding.completed`, `onboarding.failed`). | [Hosted onboarding](https://waiaconnect.com/en/docs/hosted-onboarding), [Verify the signature](https://waiaconnect.com/en/docs/verify-signature) |
| [`popup/index.html`](popup/index.html) | A "Connect WhatsApp" button that opens the hosted page as a popup and listens to its `postMessage`. | [Hosted onboarding](https://waiaconnect.com/en/docs/hosted-onboarding) (the published popup snippet) |

## Two ways

1. **Send a link (no code).** Create it from the panel (*Numbers → Send a link to a customer*) or with `create-link.mjs`, and hand it to your customer. From the panel it lasts 7 days by default; from the API, 1 hour unless you set `expiresIn` (5 min–30 days).
2. **Inside your product (with code).** Your backend calls `POST /v1/onboarding-links` when the customer taps *Connect WhatsApp* and sends them to the `url` by **redirect** (most robust, recommended on mobile) or **popup** (feels embedded; needs `returnOrigin`).

## The postMessage (popup flow)

The hosted page posts to your `returnOrigin` (exact https origin, never `*`):

```js
{ type: "waia_connect_onboarding", status: "success" | "cancelled" | "error" }
```

Check `e.origin` against the link's origin (`new URL(url).origin`). **Never inside an iframe**: Meta's window breaks there.

## The webhook is the source of truth

The `postMessage` is lost if your customer closes the window; the webhook is not.

| Event | What it means | What the example does |
|---|---|---|
| `connection.created` | A new number connected; `envelope.connection.externalId` = your id. | Provision the customer. |
| `onboarding.completed` | The customer finished with a link (`data.reconnected` for a number that came back). | Mark the link as done. |
| `onboarding.failed` | An attempt ended without a number: `reason`, `metaErrorCode`, `metaSessionId`, `linkUsable`. | `linkUsable: true` → retry the **same** link; otherwise send a new one. |

If you send `webhook: { url, events }` when creating the link, the number is born with that webhook and its `whsec_…` secret comes back **once**, in the `201`. Store it then.

## Good to know

- The `url` (with its single-use token) is returned **once**, like an API key. The token is consumed only when the number connects: a customer who closes the window reopens the **same** link until it expires.
- `externalId` already used by another number of your account → `409 CONNECTION_EXTERNAL_ID_TAKEN` at link creation.
- `mode`: omit it and the page connects with Coexistence (the number keeps working in the WhatsApp Business app); `cloud_api` for a number that is not on any phone.
- Your brand (logo, name) is set in the dashboard: *Settings → Brand*.

## Run it

```bash
cd node
node --test                                   # handler + signature tests, no network
CONNECT_API_KEY=YOUR_API_KEY \
CONNECT_WEBHOOK_SECRET=whsec_YOUR_ENDPOINT_SECRET \
PUBLIC_ORIGIN=https://app.yourcompany.com \
node server.js                                # serve it behind https on PUBLIC_ORIGIN
```

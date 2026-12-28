# WhatsApp error codes — plain-language reference

Also in: [Español](README.es.md) · [Português](README.pt.md)

Every error code Meta documents for the WhatsApp Business Platform (Cloud API, Embedded Signup, phone number health), plus the ones we observed sending and onboarding numbers, explained in plain language in English, Spanish, Portuguese and Italian: what it means, what to do, whether to retry and who has to act. Maintained by WAIA Connect, a Meta Tech Provider.

**→ https://waiaconnect.com/en/errors/**

## What's here

- [`whatsapp-error-codes.json`](whatsapp-error-codes.json) — the dataset (one entry per code, all four languages)
- [`whatsapp-error-codes.csv`](whatsapp-error-codes.csv) — the same, one row per code
- [`explain.js`](explain.js) — `explainMetaError(code, lang)` for Node / TypeScript, no dependencies (+ `explain.d.ts`, `explain.test.js`)
- [`explain.py`](explain.py) — `explain_meta_error(code, lang)` for Python, no dependencies (+ `test_explain.py`)
- [`examples/message-status-failed.js`](examples/message-status-failed.js) — handle a failed `message.status` webhook: show the explanation and decide whether to retry
- [`n8n/explain-meta-error.json`](n8n/explain-meta-error.json) — n8n workflow: a Code node that turns the error code into its explanation (no credentials)
- [`TROUBLESHOOTING.md`](TROUBLESHOOTING.md) — checklist for connecting a number with Coexistence, and the most common sign-up codes

## 25 common codes

The first 18 are the ones we see most on WAIA Connect sends (90 days to 2026-12-01), in order; the rest are sending and template codes developers often hit. Full list (257 codes): https://waiaconnect.com/en/errors/

| Code | Meaning | What to do | Retry? |
|---|---|---|---|
| [131052](https://waiaconnect.com/en/errors/131052) | Meta couldn't download the media | The link must be https, public and point straight to the file (not a Drive or Dropbox page), not expired and within Meta's size limit. | yes (after 300 s) |
| [131026](https://waiaconnect.com/en/errors/131026) | Message undeliverable | Typical causes: the number has no WhatsApp, is mistyped or missing the country code, the person blocked the number, uses an old WhatsApp version or hasn't accepted its terms. | no |
| [131047](https://waiaconnect.com/en/errors/131047) | Outside the 24-hour window | Use an approved template to restart the conversation; free text works again once the person replies. | no |
| [130403](https://waiaconnect.com/en/errors/130403) | The business blocked that user | Unblock the contact in the WhatsApp Business app (or WhatsApp Manager) to write to them again. | no |
| [131042](https://waiaconnect.com/en/errors/131042) | Payment method problem | Check the card in the portfolio's Meta payment settings (default, same portfolio). | no |
| [131049](https://waiaconnect.com/en/errors/131049) | Marketing message limited by Meta | Retry after 24 h; insisting earlier lowers the number's quality. | yes (after 86400 s) |
| [132000](https://waiaconnect.com/en/errors/132000) | Template variable count mismatch | Send one value for each {{n}} of the template, in order; most common: the template has a file in the header and the send went without it. | no |
| [130472](https://waiaconnect.com/en/errors/130472) | Recipient in a Meta experiment | It doesn't depend on the message or the number; retrying doesn't help. | no |
| [131005](https://waiaconnect.com/en/errors/131005) | Access denied by Meta | Check WhatsApp Manager › Account quality for a restriction or review; try a test message from WhatsApp Manager (if Meta rejects it too, it's Meta's side); request a review or open a case with Meta and move forward… | no |
| [131053](https://waiaconnect.com/en/errors/131053) | Media upload error | Check the file type and size and that the link points straight to the file. | no |
| [10](https://waiaconnect.com/en/errors/10) | Send rejected for permission | Check the number's and the account's status in WhatsApp Manager: if it shows limited or blocked, Meta says which part (number, WhatsApp account, business or app) and with which code. | no |
| [131031](https://waiaconnect.com/en/errors/131031) | WhatsApp Business Account locked | Check the account's and the number's health: if it shows blocked or restricted, see the reason in WhatsApp Manager › Account quality and request a review. | no |
| [130497](https://waiaconnect.com/en/errors/130497) | Can't message users in that country | Check the account status in Meta (Business Support Home, or WhatsApp Business account › Quality and limits) and appeal if it applies. | no |
| [132001](https://waiaconnect.com/en/errors/132001) | Template not found in that language | A template is identified by exact name + language: check both and that it's approved for that number. | no |
| [100](https://waiaconnect.com/en/errors/100) | Invalid parameter in the send | Usually the recipient (digits only, full international format, no leading 0) or a text over 4096 characters. | no |
| [131009](https://waiaconnect.com/en/errors/131009) | Invalid parameter for the template | Check: number of variables (header and body separately), the template's EXACT language, empty variables or with line breaks, button parameters the template doesn't have, and the recipient in international format… | no |
| [131000](https://waiaconnect.com/en/errors/131000) | Generic Meta error | Retry in a few minutes. | yes (after 300 s) |
| [132018](https://waiaconnect.com/en/errors/132018) | Line break in a template parameter | Replace line breaks with « · » or commas and collapse the spaces. | no |
| [131048](https://waiaconnect.com/en/errors/131048) | Spam rate limit hit | Lower the volume, send only to people who opted in, and check the number's quality in WhatsApp Manager before ramping up again. | yes (after 3600 s) |
| [131056](https://waiaconnect.com/en/errors/131056) | Too many messages to the same user | Space out the messages to that person; Connect retries them with a wait. | yes (after 60 s) |
| [130429](https://waiaconnect.com/en/errors/130429) | Message throughput limit reached | Retry in a moment and send more slowly. | yes (after 60 s) |
| [131051](https://waiaconnect.com/en/errors/131051) | Unsupported message type | Send a supported message type (text, template, image, document…). | no |
| [132012](https://waiaconnect.com/en/errors/132012) | Wrong template parameter format | Send each parameter with the type the template asks for (text, image, document, currency, date). | no |
| [131021](https://waiaconnect.com/en/errors/131021) | Sender and recipient are the same | Send to another number; to test, use a phone different from the connected one. | no |
| [190](https://waiaconnect.com/en/errors/190) | Access token expired | Reconnect your number from the panel: that creates a new permission. | no |

## Use it

```js
const { explainMetaError } = require("./explain.js");
const e = explainMetaError(131047, "en");
// { code: '131047', title, explanation, action, retryable: false, retryAfterSeconds: null, url, ... } — null if unknown
```

```python
from explain import explain_meta_error
e = explain_meta_error(131047, "en")
```

```bash
node --test whatsapp-error-codes/            # Node tests
python -m unittest discover -s whatsapp-error-codes   # Python tests
```

Each entry has `code`, `family`, `official` (false = not on Meta's pages, observed by us), `scope`, `category`, `retryable`, `retryAfterSeconds`, `responsible`, `title` / `explanation` / `action` / `url` per language (`en`, `es`, `pt`, `it`), `sourceUrls`, `verifiedOn` and `origen` (`oficial` = on Meta's pages, `observado` = observed by us; added at the end of each entry and as the last CSV column, existing fields unchanged).

The same files are served at https://waiaconnect.com/data/whatsapp-error-codes.json · https://waiaconnect.com/data/whatsapp-error-codes.csv

## Sources

Codes and families come from Meta's official pages, read on 2026-11-30:

- https://developers.facebook.com/documentation/business-messaging/whatsapp/support/error-codes
- https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/errors
- https://developers.facebook.com/documentation/business-messaging/whatsapp/support/health-status

The explanations, the actions, the retry advice and who has to act are ours (WAIA Connect), written from those pages and from what we see sending messages and onboarding numbers; they are not Meta's text. Codes with `official: false` are not on Meta's pages. When in doubt, Meta's documentation wins.

## License

The data (`whatsapp-error-codes.json`, `.csv`) is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) — see [LICENSE-DATA](LICENSE-DATA). Attribution: **WAIA Connect — waiaconnect.com**. The code (`explain.*`, `examples/`, `n8n/`) is MIT, like the rest of the repo.

<sub>Generated from the WAIA Connect catalog; do not edit by hand (changes are overwritten).</sub>

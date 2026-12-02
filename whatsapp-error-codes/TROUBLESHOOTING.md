# Troubleshooting: connecting a WhatsApp Business app number (Coexistence)

A short checklist for the Embedded Signup window when the number keeps its WhatsApp Business app (Coexistence), and what the most common sign-up error codes mean. Each code links to its full explanation; every code is also in [`whatsapp-error-codes.json`](whatsapp-error-codes.json) and [`.csv`](whatsapp-error-codes.csv).

## Before you open Meta's window

- [ ] **A computer and Chrome, without extensions.** Ad blockers and privacy extensions can stop Meta's pop-up halfway. A private window with no extensions also works.
- [ ] **A portfolio admin.** Sign in to Facebook with a user who is an admin of the business portfolio you will use, and who has **two-factor authentication** turned on.
- [ ] **The WhatsApp Business app, up to date.** Update it from the app store. The number must be on the **WhatsApp Business** app, not on regular WhatsApp.
- [ ] **Real use for a few days.** A number that was just registered on the app may not be eligible yet. Meta doesn't publish a minimum.
- [ ] **The phone at hand.** The app open, with internet. You will scan a QR code with it.
- [ ] **The number is not registered by hand in WhatsApp Manager.** If someone already added it as a Cloud API number (in your portfolio or another one), that entry gets in the way.

## Inside the window

1. Choose **“Enter a new phone number”** and type the number you already use on the app. “New” means new to that Meta portfolio; it doesn't delete the app or the chats.
2. Don't pick the virtual number (“Use a display name with a virtual number instead”) or Meta's test number.
3. When Meta shows the QR code, scan it from the app: **Settings › Linked devices › Link a device**.
4. If the window offers to **“disconnect”** or **“delete”** the number, **don't accept**: it would move the number to the API without the app.
5. **One attempt.** If it fails, read the code below before trying again. Retrying over and over can lock the number for a while.

## Reading the session ID

When the window fails, Meta's error screen shows the code and a **session ID** (a long string of letters and numbers). Copy both exactly as they appear, or take a screenshot of the whole screen. If you handle the window's messages in your own page, the same values come in the `WA_EMBEDDED_SIGNUP` event as `data.error_code` and `data.session_id`. Never share passwords or access tokens together with them.

## Common sign-up codes

“Observed” = the code is not on Meta's official list; the meaning comes from the text on Meta's screen and from what we've seen (`origen: observado` in the dataset).

| Code | Meaning | What to do | Source |
|---|---|---|---|
| [3441049](https://waiaconnect.com/en/errors/3441049) | Number already registered with another product | In the WhatsApp Business app go to Settings, Account, Business Platform, select the connected platform and tap Disconnect. Wait 15 minutes before retrying. | Meta's list |
| [2655094](https://waiaconnect.com/en/errors/2655094) | Disconnect the business platform | In the WhatsApp Business app go to Settings, Account, Business Platform, tap the connected platform and choose Disconnect. Wait 15 minutes before retrying. | Meta's list |
| [2655093](https://waiaconnect.com/en/errors/2655093) | Account shared with another provider | Remove that provider's access in Meta business settings (Partners) or disconnect it from that provider, then retry. | Meta's list |
| [2655049](https://waiaconnect.com/en/errors/2655049) | Account already shared with another provider | Unshare the account from that partner, or create a new WhatsApp Business account. | Meta's list |
| [3441030](https://waiaconnect.com/en/errors/3441030) | Number already registered on the API | With Coexistence, don't type the number: choose «Connect the WhatsApp Business app» and let Meta take it from the app. If it's in another account's or provider's WhatsApp Manager, remove it there (without verifying by SMS) and retry. | Meta's list |
| [3441041](https://waiaconnect.com/en/errors/3441041) | Number not associated with the business | Enter a number associated with the business you selected. Or unlink the WhatsApp account of that number: in Meta Business Suite go to Settings, Accounts, WhatsApp Accounts, Remove Account. | Meta's list |
| [3441067](https://waiaconnect.com/en/errors/3441067) | Number in a portfolio you don't manage | Don't delete the WhatsApp Business app account. Look for it in every portfolio and login (Meta Business Suite › Settings › Accounts › WhatsApp accounts; WhatsApp Manager › Phone numbers). | observed |
| [3441045](https://waiaconnect.com/en/errors/3441045) | Number not eligible yet | Keep using the number in the WhatsApp Business app and try again later. Or connect a different number. | Meta's list |
| [2494064](https://waiaconnect.com/en/errors/2494064) | Number already on WhatsApp | Coexistence: the number must be in the WhatsApp BUSINESS app (not regular WhatsApp) and not held by another provider. Cloud API: remove it from every app first. | observed |
| [4563015](https://waiaconnect.com/en/errors/4563015) | Update the WhatsApp Business app | Update the WhatsApp Business app to the latest version. | Meta's list |
| [2655082](https://waiaconnect.com/en/errors/2655082) | Number linked to a Facebook Page | To remove a Facebook Page from a business portfolio: go to Meta Business Suite, select your business, then Settings, Accounts, Pages, Remove. | Meta's list |
| [3441042](https://waiaconnect.com/en/errors/3441042) | Feature unavailable for this region | Enter a phone number from a different region. | Meta's list |
| [2859009](https://waiaconnect.com/en/errors/2859009) | Two-factor authentication required | Follow the link in the error description to set it up. | Meta's list |
| [2388367](https://waiaconnect.com/en/errors/2388367) | Too many verification code requests | Wait. Retrying uses another request and makes it worse. | Meta's list |
| [2388386](https://waiaconnect.com/en/errors/2388386) | Portfolio phone number limit reached | Delete the old, «Unverified» or «Offline» entry you don't use in WhatsApp Manager › Phone numbers (it doesn't touch the WhatsApp Business app, the chats or the number on the phone). | observed |
| [2655145](https://waiaconnect.com/en/errors/2655145) | Facebook account restricted by Meta | Turn on two-factor authentication on that Facebook account (guide: https://waiaconnect.com/en/help#two-factor) and connect again a few minutes later; retrying without it gives the same error. | observed |
| [3441084](https://waiaconnect.com/en/errors/3441084) | WhatsApp can't send a code to this number | If the number is registered on WhatsApp or the WhatsApp Business app, enter a different number. Otherwise, try again in a few minutes. | Meta's list |

Step-by-step guides: [“Enter a new phone number”: will I lose my number or my app?](https://waiaconnect.com/en/guides/whatsapp-coexistence-enter-a-new-phone-number) · [Error 3441067: the number is in a portfolio you don't manage](https://waiaconnect.com/en/guides/whatsapp-error-3441067-number-in-another-portfolio) · [Sign-up errors](https://waiaconnect.com/en/guides/whatsapp-embedded-signup-errors)

Full list: https://waiaconnect.com/en/errors/ · [README](README.md)

<sub>Generated from the WAIA Connect catalog; do not edit by hand (changes are overwritten). When in doubt, Meta's documentation wins.</sub>

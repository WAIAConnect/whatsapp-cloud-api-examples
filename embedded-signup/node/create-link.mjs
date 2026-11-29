// Create a white-label onboarding link from the command line and print it.
// Hand the url to your customer (WhatsApp, email…): they connect their own number on a page
// with YOUR brand (Settings → Brand in the dashboard), without your Meta credentials.
//
//   CONNECT_API_KEY=YOUR_API_KEY node create-link.mjs pharmacy-42 "Sample Pharmacy"
//
// Docs: https://waiaconnect.com/en/docs/hosted-onboarding
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { createOnboardingLink } = require("./onboarding.js");

const [externalId = "pharmacy-42", label = "Sample Pharmacy"] = process.argv.slice(2);

const link = await createOnboardingLink({
  apiKey: process.env.CONNECT_API_KEY,
  externalId,
  label,
  lang: "en",
  intro: "minimal", // one button + one line (https://waiaconnect.com/en/docs/onboarding-link-intro-page)
  expiresIn: 7 * 24 * 3600, // a link you send by hand: give it days, not the API default of 1 hour
  webhook: {
    url: "https://api.yourcompany.com/hooks/connect",
    events: ["connection.created", "onboarding.completed", "onboarding.failed", "message.received", "message.status"]
  }
});

console.log("link (shown once):", link.url);
console.log("expires:", link.expiresAt, "· id:", link.publicId);
if (link.webhook) console.log("store this webhook secret now:", link.webhook.secret);

// Pause the bot in ONE chat for N minutes when a human replies from the phone.
// Same names as the guide: https://waiaconnect.com/en/guides/pause-n8n-whatsapp-bot-when-human-replies
//
// message.echo (Coexistence) = a message the business sent FROM THE WHATSAPP BUSINESS APP.
// origin is "device", message.from is your business number and message.to is the customer.
"use strict";

const OWNER_REPLY_SILENCE_MINUTES = 120; // the default of the n8n guide's workflow

const digits = s => String(s || "").replace(/\D/g, "");

/**
 * In-memory store. In production keep silencedUntil per customer in your database
 * (the n8n workflow uses a Data Table row per phone).
 */
function createPauseStore({ ownerReplySilenceMinutes = OWNER_REPLY_SILENCE_MINUTES, now = () => Date.now() } = {}) {
  const contacts = new Map(); // phone → { silencedUntil, silenceReason }

  return {
    /** On message.echo: silencedUntil = now + N minutes for message.to. Each new echo extends it. */
    onEcho(event) {
      const m = (event.data && event.data.message) || {};
      const phone = digits(m.to);
      if (!phone) return null;
      const row = { phone, silencedUntil: now() + Number(ownerReplySilenceMinutes) * 60e3, silenceReason: "owner replied" };
      contacts.set(phone, row);
      return row;
    },
    /** Before the bot answers a message.received from this phone. */
    isSilenced(phone) {
      const c = contacts.get(digits(phone));
      return Boolean(c && Number(c.silencedUntil || 0) > now());
    },
    /** Give the chat back to the bot early. */
    clear(phone) {
      contacts.delete(digits(phone));
    },
    get(phone) {
      return contacts.get(digits(phone)) || null;
    }
  };
}

module.exports = { createPauseStore, OWNER_REPLY_SILENCE_MINUTES };

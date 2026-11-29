// What to do with the onboarding events of a signed, verified webhook delivery.
// Events: https://waiaconnect.com/en/docs/event-types
// Pure function (no I/O) so it can be tested; server.js wires it to your database.
"use strict";

/**
 * @param {object} event  the parsed envelope: { id, type, connection: { id, externalId, … } | null, data }
 * @returns {{ action: string, externalId?: string|null, connectionId?: string|null, [k: string]: any }}
 */
function handleOnboardingEvent(event) {
  const conn = event.connection || {};
  const d = event.data || {};
  switch (event.type) {
    case "connection.created":
      // A NEW number connected. Your externalId travels in the envelope → provision the customer.
      return {
        action: "provision_customer",
        externalId: conn.externalId || null,
        connectionId: conn.id || null,
        mode: d.mode || null
      };
    case "onboarding.completed":
      // The customer finished with a link (new or reconnected number: data.reconnected).
      return {
        action: "mark_link_completed",
        externalId: d.externalId || conn.externalId || null,
        connectionId: conn.id || null,
        onboardingLinkId: d.onboardingLinkId || null,
        reconnected: Boolean(d.reconnected)
      };
    case "onboarding.failed":
      // An attempt ended without a number. While linkUsable is true, the SAME link still works.
      return {
        action: d.linkUsable ? "ask_customer_to_retry_same_link" : "send_new_link",
        externalId: d.externalId || null,
        onboardingLinkId: d.onboardingLinkId || null,
        reason: d.reason || null,
        metaErrorCode: d.metaErrorCode == null ? null : d.metaErrorCode,
        metaSessionId: d.metaSessionId || null
      };
    default:
      return { action: "ignore" }; // answer 2xx anyway: new event types can be added
  }
}

module.exports = { handleOnboardingEvent };

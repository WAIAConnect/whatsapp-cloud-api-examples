"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const { handleOnboardingEvent } = require("./handlers");
const { verifySignature } = require("./verify");

test("connection.created → provision the customer by externalId", () => {
  const r = handleOnboardingEvent({
    id: "evt_1",
    type: "connection.created",
    connection: { id: "conn_abc", externalId: "pharmacy-42" },
    data: { mode: "coexistence" }
  });
  assert.equal(r.action, "provision_customer");
  assert.equal(r.externalId, "pharmacy-42");
  assert.equal(r.connectionId, "conn_abc");
});

test("onboarding.failed with linkUsable → retry the same link", () => {
  const r = handleOnboardingEvent({
    id: "evt_2",
    type: "onboarding.failed",
    connection: null,
    data: { onboardingLinkId: "onb_1", externalId: "pharmacy-42", reason: "meta_error", metaErrorCode: 2655093, linkUsable: true }
  });
  assert.equal(r.action, "ask_customer_to_retry_same_link");
  assert.equal(r.metaErrorCode, 2655093);
});

test("onboarding.failed without linkUsable → send a new link", () => {
  const r = handleOnboardingEvent({ id: "evt_3", type: "onboarding.failed", connection: null, data: { reason: "link_expired", linkUsable: false } });
  assert.equal(r.action, "send_new_link");
});

test("onboarding.completed carries the reconnected flag", () => {
  const r = handleOnboardingEvent({ id: "evt_4", type: "onboarding.completed", connection: { id: "conn_abc" }, data: { externalId: "pharmacy-42", reconnected: true } });
  assert.equal(r.action, "mark_link_completed");
  assert.equal(r.reconnected, true);
});

test("unknown types are ignored, never thrown", () => {
  assert.equal(handleOnboardingEvent({ id: "evt_5", type: "webhook.test", connection: null, data: {} }).action, "ignore");
});

test("the copied verify.js accepts a good signature and rejects a tampered body", () => {
  const secret = "whsec_test_only";
  const ts = String(Math.floor(Date.now() / 1000));
  const body = Buffer.from('{"id":"evt_1","type":"connection.created"}');
  const sig = "sha256=" + crypto.createHmac("sha256", secret).update(ts + ".").update(body).digest("hex");
  assert.equal(verifySignature(secret, ts, body, sig), true);
  assert.equal(verifySignature(secret, ts, Buffer.from(body.toString() + " "), sig), false);
});

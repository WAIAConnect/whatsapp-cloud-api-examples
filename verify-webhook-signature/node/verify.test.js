"use strict";
const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const v = require(path.join(__dirname, "..", "test-vector.json"));
const { verifySignature } = require("./verify");

const now = Number(v.timestamp) + 10;

test("accepts the known test vector", () => {
  assert.strictEqual(verifySignature(v.secret, v.timestamp, v.rawBody, v.expectedSignature, now), true);
});

test("accepts the raw body as a Buffer", () => {
  assert.strictEqual(verifySignature(v.secret, v.timestamp, Buffer.from(v.rawBody), v.expectedSignature, now), true);
});

test("rejects a tampered body", () => {
  assert.strictEqual(verifySignature(v.secret, v.timestamp, v.rawBody.replace("hello", "hellO"), v.expectedSignature, now), false);
});

test("rejects a wrong secret", () => {
  assert.strictEqual(verifySignature("whsec_wrong", v.timestamp, v.rawBody, v.expectedSignature, now), false);
});

test("rejects a delivery older than 5 minutes (replay)", () => {
  assert.strictEqual(verifySignature(v.secret, v.timestamp, v.rawBody, v.expectedSignature, Number(v.timestamp) + 301), false);
});

test("rejects a missing signature", () => {
  assert.strictEqual(verifySignature(v.secret, v.timestamp, v.rawBody, "", now), false);
});

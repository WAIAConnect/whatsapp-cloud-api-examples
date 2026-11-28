// Runs on Node 18+ (global Web Crypto): node --test cloudflare-workers/
import test from "node:test";
import assert from "node:assert";
import { readFileSync } from "node:fs";
import { verifySignature } from "./verify.js";

const v = JSON.parse(readFileSync(new URL("../test-vector.json", import.meta.url), "utf8"));
const now = Number(v.timestamp) + 10;

test("accepts the known test vector", async () => {
  assert.strictEqual(await verifySignature(v.secret, v.timestamp, v.rawBody, v.expectedSignature, now), true);
});

test("rejects a tampered body", async () => {
  assert.strictEqual(await verifySignature(v.secret, v.timestamp, v.rawBody.replace("hello", "hellO"), v.expectedSignature, now), false);
});

test("rejects a wrong secret", async () => {
  assert.strictEqual(await verifySignature("whsec_wrong", v.timestamp, v.rawBody, v.expectedSignature, now), false);
});

test("rejects a delivery older than 5 minutes", async () => {
  assert.strictEqual(await verifySignature(v.secret, v.timestamp, v.rawBody, v.expectedSignature, Number(v.timestamp) + 301), false);
});

"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const data = require("./whatsapp-error-codes.json");
const { explainMetaError, retryDecision, normalizeCode } = require("./explain.js");

test("dataset is well formed", () => {
  assert.equal(data.count, data.codes.length);
  assert.ok(data.codes.length > 100);
  assert.equal(data.license, "CC BY 4.0");
  for (const c of data.codes) for (const l of ["en", "es", "pt", "it"]) assert.ok(c.title[l] && c.explanation[l] && c.action[l], `${c.code} ${l}`);
});

test("131047 (24-hour window) in English and Spanish", () => {
  const en = explainMetaError(131047);
  assert.equal(en.code, "131047");
  assert.equal(en.retryable, false);
  assert.match(en.url, /^https:\/\/waiaconnect\.com\//);
  const es = explainMetaError("131047", "es");
  assert.notEqual(es.title, en.title);
});

test("origen: additive, oficial | observado, consistent with official", () => {
  for (const c of data.codes) {
    assert.ok(c.origen === "oficial" || c.origen === "observado", c.code);
    assert.equal(c.origen === "oficial", c.official, c.code);
  }
  assert.equal(explainMetaError(3441067).origen, "observado");
  assert.equal(explainMetaError(131047).origen, "oficial");
});

test("unknown language falls back to English; unknown code is null", () => {
  assert.equal(explainMetaError(131047, "xx").title, explainMetaError(131047, "en").title);
  assert.equal(explainMetaError(99999999), null);
  assert.equal(explainMetaError(null), null);
});

test("normalizeCode and retryDecision", () => {
  assert.equal(normalizeCode("(#131047) Re-engagement message"), "131047");
  const r = retryDecision(130429);
  assert.equal(r.retry, true);
  assert.deepEqual(retryDecision(99999999), { retry: false, afterSeconds: null, reason: "unknown code" });
});

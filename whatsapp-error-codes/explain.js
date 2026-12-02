// explainMetaError(code, lang) — plain-language explanation of a WhatsApp / Meta error code.
// No dependencies. Reads whatsapp-error-codes.json from this folder (CC BY 4.0, WAIA Connect — waiaconnect.com).
// Node 18+ (CommonJS; works from TypeScript with explain.d.ts).
"use strict";
const fs = require("node:fs");
const path = require("node:path");

const LANGS = ["en", "es", "pt", "it"];
let BY_CODE = null;

function load(file) {
  const data = JSON.parse(fs.readFileSync(file || path.join(__dirname, "whatsapp-error-codes.json"), "utf8"));
  BY_CODE = new Map(data.codes.map(c => [c.code, c]));
  return data;
}

/** Accepts 131047, "131047", "#131047" or "(#131047) Re-engagement message". Returns the code as a string, or null. */
function normalizeCode(code) {
  if (code == null) return null;
  const m = /\d{1,8}/.exec(String(code));
  return m ? m[0] : null;
}

/**
 * @param {string|number} code  Meta's error code (errors[].code in a webhook or in a Graph API error)
 * @param {"en"|"es"|"pt"|"it"} [lang="en"]
 * @returns {null | {code, title, explanation, action, retryable, retryAfterSeconds, category, responsible, scope, official, url, sourceUrls, verifiedOn, origen}}
 *          null = the code is not in the dataset (neither on Meta's pages nor observed by us).
 */
function explainMetaError(code, lang = "en") {
  if (!BY_CODE) load();
  const c = normalizeCode(code);
  const row = c && BY_CODE.get(c);
  if (!row) return null;
  const l = LANGS.includes(lang) ? lang : "en";
  return {
    code: row.code,
    title: row.title[l],
    explanation: row.explanation[l],
    action: row.action[l],
    retryable: row.retryable,
    retryAfterSeconds: row.retryAfterSeconds,
    category: row.category,
    responsible: row.responsible,
    scope: row.scope,
    official: row.official,
    url: row.url[l],
    sourceUrls: row.sourceUrls,
    verifiedOn: row.verifiedOn,
    origen: row.origen
  };
}

/** Should this failure be retried, and when? Unknown codes: no automatic retry (look at them by hand). */
function retryDecision(code) {
  const e = explainMetaError(code);
  if (!e) return { retry: false, afterSeconds: null, reason: "unknown code" };
  return { retry: e.retryable, afterSeconds: e.retryable ? e.retryAfterSeconds : null, reason: e.category };
}

module.exports = { explainMetaError, retryDecision, normalizeCode, load, LANGS };

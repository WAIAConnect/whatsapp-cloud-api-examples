"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { failedStatuses, handleFailure } = require("./message-status-failed.js");

test("WAIA Connect message.status failed: 131047 is not retried", () => {
  const f = failedStatuses({ type: "message.status", data: { messageId: "msg_1", status: "failed", errors: [{ code: 131047 }] } });
  assert.equal(f.length, 1);
  const r = handleFailure(f[0], "es");
  assert.equal(r.retry, false);
  assert.ok(r.action.length > 0);
});

test("raw Meta webhook: 130429 is retried; delivered statuses are ignored", () => {
  const f = failedStatuses({
    entry: [{ changes: [{ value: { statuses: [{ id: "wamid.1", status: "failed", errors: [{ code: 130429 }] }, { id: "wamid.2", status: "delivered" }] } }] }]
  });
  assert.equal(f.length, 1);
  assert.equal(handleFailure(f[0]).retry, true);
});

test("unknown code: no automatic retry", () => {
  assert.equal(handleFailure({ messageId: "x", code: 99999999 }).retry, false);
});

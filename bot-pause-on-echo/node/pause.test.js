"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { createPauseStore } = require("./pause");

const echo = (to, id = "evt_e1") => ({
  id,
  type: "message.echo",
  data: { origin: "device", message: { id: "wamid.X", from: "5491100000000", to, type: "text", text: { body: "on it" } } }
});

test("an echo silences the bot for that customer only", () => {
  let t = 1_000_000;
  const s = createPauseStore({ ownerReplySilenceMinutes: 120, now: () => t });
  s.onEcho(echo("5491100000001"));
  assert.equal(s.isSilenced("5491100000001"), true);
  assert.equal(s.isSilenced("+54 9 11 0000-0001"), true, "phone is normalized to digits");
  assert.equal(s.isSilenced("5491100000002"), false, "other chats keep the bot");
});

test("the silence expires after N minutes", () => {
  let t = 0;
  const s = createPauseStore({ ownerReplySilenceMinutes: 120, now: () => t });
  s.onEcho(echo("5491100000001"));
  t = 119 * 60e3;
  assert.equal(s.isSilenced("5491100000001"), true);
  t = 120 * 60e3 + 1;
  assert.equal(s.isSilenced("5491100000001"), false);
});

test("each new reply from the phone extends it", () => {
  let t = 0;
  const s = createPauseStore({ ownerReplySilenceMinutes: 10, now: () => t });
  s.onEcho(echo("5491100000001", "evt_a"));
  t = 9 * 60e3;
  s.onEcho(echo("5491100000001", "evt_b"));
  t = 15 * 60e3;
  assert.equal(s.isSilenced("5491100000001"), true);
  assert.equal(s.get("5491100000001").silenceReason, "owner replied");
});

test("clear() gives the chat back to the bot early", () => {
  const s = createPauseStore();
  s.onEcho(echo("5491100000001"));
  s.clear("5491100000001");
  assert.equal(s.isSilenced("5491100000001"), false);
});

test("an echo without message.to changes nothing", () => {
  const s = createPauseStore();
  assert.equal(s.onEcho({ id: "evt_x", type: "message.echo", data: {} }), null);
});

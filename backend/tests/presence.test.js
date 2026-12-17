import test from "node:test";
import assert from "node:assert/strict";
import { Presence } from "../src/lib/presence.js";

test("disconnect only removes the closing tab", () => {
  const users = new Presence();
  users.connect(1, "a");
  users.connect("1", "b");
  users.connect("1", "b");
  assert.deepEqual(users.sockets(1), ["a", "b"]);
  users.disconnect(1, "a");
  assert.deepEqual(users.users(), ["1"]);
  assert.deepEqual(users.sockets(1), ["b"]);
  users.disconnect(1, "b");
  assert.deepEqual(users.users(), []);
});

test("stale disconnects do not affect another user", () => {
  const users = new Presence();
  users.connect("two", "new");
  users.disconnect("one", "new");
  users.disconnect("two", "old");
  assert.deepEqual(users.sockets("two"), ["new"]);
  assert.deepEqual(users.sockets("one"), []);
});

import test from "node:test";
import assert from "node:assert/strict";
import "../lib/cache.js";

const { showProduct } = globalThis.ProductCache;
const OLD = { versions: { live: "1.0.0" }, store: { users: 5 } };
const NEW = { versions: { live: "1.0.1" }, store: { users: 6 } };

function fakeStorage(initial = {}) {
  const items = { ...initial };
  return {
    items,
    get: async (key) => ({ [key]: items[key] }),
    set: async (values) => Object.assign(items, values),
  };
}

async function run(storage, load) {
  const shown = [];
  await showProduct({
    storage,
    productId: "a",
    load,
    show: (data, error) => shown.push([data, error?.message ?? null]),
  });
  return shown;
}

test("shows saved values first, then fresh ones, and saves them", async () => {
  const storage = fakeStorage({ "product:a": OLD });
  assert.deepEqual(await run(storage, async () => NEW), [[OLD, null], [NEW, null]]);
  assert.deepEqual(storage.items["product:a"], NEW);
});

test("keeps saved values when the refresh fails", async () => {
  const storage = fakeStorage({ "product:a": OLD });
  const shown = await run(storage, async () => {
    throw new Error("offline");
  });
  assert.deepEqual(shown, [[OLD, null], [OLD, "offline"]]);
  assert.deepEqual(storage.items["product:a"], OLD);
});

test("keeps the last user count if only the store fails", async () => {
  const storage = fakeStorage({ "product:a": OLD });
  await run(storage, async () => ({ versions: NEW.versions, store: null }));
  assert.deepEqual(storage.items["product:a"], {
    versions: NEW.versions,
    store: OLD.store,
  });
});

test("drops the user count of an unpublished extension", async () => {
  const storage = fakeStorage({ "product:a": OLD });
  await run(storage, async () => ({ versions: { live: null }, store: null }));
  assert.equal(storage.items["product:a"].store, null);
});

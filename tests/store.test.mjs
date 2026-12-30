import test from "node:test";
import assert from "node:assert/strict";
import { fetchDetails, isStoreId, parseDetails } from "../lib/store.js";

const ID = "gjmmkdhondjbofkenaaooiknoffmmclc";

test("accepts only 32 letter store IDs", () => {
  assert.equal(isStoreId(ID), true);
  assert.equal(isStoreId("../secret"), false);
  assert.equal(isStoreId(undefined), false);
});

test("parses users and live version", () => {
  assert.deepEqual(parseDetails({ activeInstallCount: 12, version: "1.2.2" }), {
    users: 12,
    liveVersion: "1.2.2",
  });
  assert.deepEqual(parseDetails({}), { users: null, liveVersion: null });
});

test("reports failed requests", async () => {
  await assert.rejects(
    fetchDetails(ID, async () => ({ ok: false, status: 404 })),
    /404/
  );
});

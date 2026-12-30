import test from "node:test";
import assert from "node:assert/strict";
import "../lib/partner.js";

const { productIdFromPath, apiBase, summarize, loadProduct } = globalThis.PartnerData;
const GUID = "7e340659-be6a-4cdd-8b02-495e38b521b5";

test("reads the product ID and API base from paths", () => {
  const path = `/en-us/dashboard/microsoftedge/${GUID}/packages/dashboard`;
  assert.equal(productIdFromPath(path), GUID);
  assert.equal(productIdFromPath("/en-us/dashboard/microsoftedge/overview"), null);
  assert.equal(apiBase(path), "/en-us/dashboard/microsoftedge/api/");
  assert.equal(apiBase("/en-us/dashboard/home"), null);
});

test("summarizes live, review and draft versions", () => {
  assert.deepEqual(
    summarize([
      { state: "InDraftStage", version: "4.5.8" },
      { state: "InReview", version: "4.5.7" },
      { state: "InExtensionStore", version: "4.5.6" },
    ]),
    { live: "4.5.6", review: "4.5.7", draft: "4.5.8", other: [] }
  );
});

test("hides a draft equal to live and names unknown states", () => {
  const result = summarize([
    { state: "InDraftStage", version: "1.0.0" },
    { state: "InExtensionStore", version: "1.0.0" },
    { state: "CertificationFailed", version: "1.0.1" },
  ]);
  assert.equal(result.draft, null);
  assert.deepEqual(result.other, [{ version: "1.0.1", label: "certification failed" }]);
});

test("loads a product from the Partner Center endpoints", async () => {
  const replies = {
    identity: { crxId: "abc" },
    submissions: [{ submissionId: "42", submissionState: "InReview" }],
    "submissiondetails/42": { extensionVersion: "2.0.1" },
  };
  const original = globalThis.fetch;
  globalThis.fetch = async (url) => ({
    ok: true,
    json: async () => replies[url.split("/overview/")[1]],
  });
  try {
    const product = await loadProduct("/x/api/", GUID);
    assert.equal(product.storeId, "abc");
    assert.equal(product.versions.review, "2.0.1");
  } finally {
    globalThis.fetch = original;
  }
});

// Reads what Partner Center itself shows: store ID and submission versions.
// Classic script (content scripts cannot import modules).
(() => {
  const PRODUCT_ID =
    /\/microsoftedge\/([0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12})(?:\/|$)/i;

  const productIdFromPath = (path) => path?.match(PRODUCT_ID)?.[1] ?? null;

  // "/en-us/dashboard/microsoftedge/overview" -> ".../microsoftedge/api/"
  const apiBase = (path) => {
    const root = path.match(/^.*?\/dashboard\/microsoftedge(?=\/|$)/i);
    return root ? `${root[0]}/api/` : null;
  };

  // Turns [{state, version}] into the three things the table shows.
  const summarize = (submissions) => {
    const result = { live: null, review: null, draft: null, other: [] };
    for (const { state, version } of submissions) {
      if (!version) continue;
      if (state === "InExtensionStore") result.live = version;
      else if (state === "InReview") result.review = version;
      else if (state === "InDraftStage") result.draft = version;
      else {
        const label = String(state).replace(/([a-z])([A-Z])/g, "$1 $2");
        result.other.push({ version, label: label.toLowerCase() });
      }
    }
    // A draft that only mirrors the live or reviewed package is no news.
    if (result.draft === result.live || result.draft === result.review) {
      result.draft = null;
    }
    return result;
  };

  async function getJson(url) {
    const response = await fetch(url, { credentials: "same-origin" });
    if (!response.ok) throw new Error(`Partner Center (${response.status})`);
    return response.json();
  }

  async function loadProduct(base, productId) {
    const root = `${base}${productId}/overview/`;
    const [identity, list] = await Promise.all([
      getJson(`${root}identity`),
      getJson(`${root}submissions`),
    ]);
    const submissions = await Promise.all(
      list.map(async ({ submissionId, submissionState }) => {
        const url = `${root}submissiondetails/${encodeURIComponent(submissionId)}`;
        const details = await getJson(url);
        return { state: submissionState, version: details.extensionVersion };
      })
    );
    return { storeId: identity.crxId, versions: summarize(submissions) };
  }

  globalThis.PartnerData = {
    productIdFromPath,
    apiBase,
    summarize,
    loadProduct,
  };
})();

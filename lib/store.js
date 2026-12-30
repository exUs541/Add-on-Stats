// Public Edge Add-ons data for one listing (no sign-in needed).
export const DETAILS_URL =
  "https://microsoftedge.microsoft.com/addons/getproductdetailsbycrxid/";

const ID_PATTERN = /^[a-p]{32}$/;

export function isStoreId(id) {
  return typeof id === "string" && ID_PATTERN.test(id);
}

export function parseDetails(data) {
  const number = (value) => (Number.isFinite(value) ? value : null);
  return {
    users: number(data?.activeInstallCount),
    liveVersion: typeof data?.version === "string" ? data.version : null,
  };
}

export async function fetchDetails(id, fetchImpl = fetch) {
  if (!isStoreId(id)) throw new Error("Invalid store ID");
  const response = await fetchImpl(DETAILS_URL + id, { credentials: "omit" });
  if (!response.ok) throw new Error(`Store request failed (${response.status})`);
  return parseDetails(await response.json());
}

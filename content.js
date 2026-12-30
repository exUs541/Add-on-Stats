// Adds "Users" and "Versions" columns to the Edge extension overview table.
(() => {
  const { productIdFromPath, apiBase, loadProduct } = globalThis.PartnerData;
  const { showProduct } = globalThis.ProductCache;
  const pending = new Map(); // one request per product at a time

  const element = (tag, className, text) => {
    const node = document.createElement(tag);
    node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  async function storeDetails(id) {
    const reply = await chrome.runtime.sendMessage({ type: "store-details", id });
    if (!reply?.ok) throw new Error(reply?.error ?? "Store request failed");
    return reply.details;
  }

  async function loadRow(base, productId) {
    const product = await loadProduct(base, productId);
    // The user count is optional: versions still show if the store fails.
    const store = await storeDetails(product.storeId).catch(() => null);
    return { versions: product.versions, store };
  }

  function fetchRow(base, productId) {
    if (!pending.has(productId)) {
      const request = loadRow(base, productId).finally(() =>
        pending.delete(productId)
      );
      pending.set(productId, request);
    }
    return pending.get(productId);
  }

  function versionLine(label, version, kind) {
    const line = element("div", `eas-line eas-${kind}`);
    line.append(
      element("span", "eas-label", label),
      element("span", "eas-version", version ?? "–")
    );
    return line;
  }

  function render(usersCell, versionsCell, { versions, store }) {
    usersCell.textContent = store?.users?.toLocaleString("en-US") ?? "–";
    const lines = [versionLine("Live", versions.live, "live")];
    if (versions.review) {
      lines.push(versionLine("In review", versions.review, "review"));
    }
    if (versions.draft) {
      lines.push(versionLine("Draft", versions.draft, "draft"));
    }
    for (const { label, version } of versions.other) {
      lines.push(versionLine(label, version, "draft"));
    }
    versionsCell.replaceChildren(...lines);
  }

  function fillRow(row, base) {
    const link = row.querySelector("td.extension-name a[href]");
    const productId = productIdFromPath(link?.pathname);
    if (!productId || row.dataset.easProduct === productId) return;
    row.dataset.easProduct = productId;
    row.querySelectorAll(".eas-cell").forEach((cell) => cell.remove());

    const usersCell = element("td", "eas-cell eas-users", "…");
    const versionsCell = element("td", "eas-cell eas-versions", "…");
    // After the "Status" column.
    row.children[1].after(usersCell, versionsCell);

    showProduct({
      storage: chrome.storage.local,
      productId,
      load: () => fetchRow(base, productId),
      show: (data, error) => show([usersCell, versionsCell], data, error),
    });
  }

  function show(cells, data, error) {
    if (data) render(...cells, data);
    for (const cell of cells) {
      if (!data) cell.textContent = "?";
      cell.classList.toggle("eas-stale", Boolean(data && error));
      cell.title = error ? `Could not refresh: ${error.message}` : "";
    }
  }

  function update() {
    const base = apiBase(location.pathname);
    const table = document.querySelector("td.extension-name")?.closest("table");
    if (!base || !table) return;

    const header = table.querySelector("thead tr");
    if (header && !header.querySelector(".eas-cell") && header.children[1]) {
      header.children[1].after(
        ...["Users", "Versions"].map((title) => {
          const cell = element("th", "eas-cell win-color-fg-primary", title);
          cell.scope = "col";
          return cell;
        })
      );
    }
    table.classList.add("eas-table");
    table.querySelectorAll("tbody tr").forEach((row) => fillRow(row, base));
  }

  let scheduled = false;
  new MutationObserver(() => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      update();
    });
  }).observe(document.documentElement, { childList: true, subtree: true });
  update();
})();

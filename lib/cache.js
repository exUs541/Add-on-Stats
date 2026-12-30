// Shows the last saved values first, then always replaces them with fresh ones.
// Classic script (content scripts cannot import modules).
(() => {
  async function showProduct({ storage, productId, load, show }) {
    const key = `product:${productId}`;
    const fresh = load();
    fresh.catch(() => {}); // handled below, after the saved values are shown

    const saved = await storage.get(key).then(
      (items) => items[key],
      () => undefined
    );
    if (saved) show(saved, null);

    let data;
    try {
      data = await fresh;
    } catch (error) {
      show(saved ?? null, error);
      return;
    }
    // A failed store request must not wipe the last known user count of a
    // published extension.
    const keep = data.versions.live ? saved?.store : null;
    const next = { versions: data.versions, store: data.store ?? keep ?? null };
    show(next, null);
    await storage.set({ [key]: next }).catch(() => {});
  }

  globalThis.ProductCache = { showProduct };
})();

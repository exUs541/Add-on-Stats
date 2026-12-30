// Renders logo, promo tiles and screenshots. Screenshots load the unpacked
// extension on a mocked Partner Center page with sample data.
// Run: PW_EXPERIMENTAL_SERVICE_WORKER_NETWORK_EVENTS=1 node render.js <extensionDir>
const { chromium } = require("playwright");
const path = require("path");
const fs = require("fs");

const ext = path.resolve(process.argv[2]);
const out = path.join(__dirname, "..");
const BLUE = "#2563eb";
const FONT = "'Segoe UI', 'Open Sans', system-ui, sans-serif";

const logo = (size, pad = 8) => `<svg width="${size}" height="${size}" viewBox="0 0 128 128">
<rect x="${pad}" y="${pad}" width="${128 - 2 * pad}" height="${128 - 2 * pad}" rx="24" fill="${BLUE}"/>
<g fill="#fff"><rect x="30" y="68" width="18" height="32" rx="4"/><rect x="55" y="48" width="18" height="52" rx="4"/>
<rect x="80" y="28" width="18" height="72" rx="4"/></g></svg>`;

const EXTENSIONS = [
  { name: "Focus Timer", stars: 4, ratings: 37, updated: "12/29/2026", color: "#16a34a", status: "In the Store", users: 1248, live: "2.3.0" },
  { name: "Quick Notes for Tabs", stars: 5, ratings: 128, updated: "12/28/2026", color: "#dc2626", status: "In review", users: 5310, live: "4.1.2", review: "4.2.0", draft: "4.2.1" },
  { name: "Reading Mode Plus", stars: 4, ratings: 12, updated: "12/21/2026", color: "#7c3aed", status: "In the Store", users: 862, live: "1.8.4" },
  { name: "Color Picker Kit", stars: 0, ratings: 0, updated: "12/11/2026", color: "#d97706", status: "In review", users: 214, live: "1.0.3", review: "1.1.0" },
  { name: "Link Cleaner", stars: 5, ratings: 3, updated: "11/24/2026", color: "#0891b2", status: "In the Store", users: 97, live: "3.0.1" },
].map((e, i) => ({
  ...e,
  id: `0000000${i}-1111-2222-3333-444444444444`,
  storeId: "abcde"[i].repeat(32),
}));

const stars = (n) => "&#9733;".repeat(n) + "&#9734;".repeat(5 - n);

const themes = {
  dark: { bg: "#1f1f1f", fg: "#ffffff", row: "#383838", line: "#555555", top: "#e6e6e6", link: "#74b3f0", bar: "#333333" },
  light: { bg: "#ffffff", fg: "#201f1e", row: "#f3f2f1", line: "#d2d0ce", top: "#323130", link: "#0f6cbd", bar: "#e1dfdd" },
};

function mockPage({ title, subtitle, theme, rows, zoom }) {
  const t = themes[theme];
  return `<!doctype html><style>
body{margin:0;width:1280px;height:800px;overflow:hidden;background:linear-gradient(135deg,#1d4ed8,#3b82f6);font-family:${FONT}}
header{color:#fff;text-align:center;padding:40px 40px 0}
h1{margin:0;font-size:42px}p{margin:10px 0 0;font-size:21px;opacity:.9}
.window{margin:30px auto 0;width:1180px;background:${t.bg};color:${t.fg};border-radius:12px;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,.35)}
.bar{background:${t.bar};padding:13px 24px;font-weight:600;font-size:15px;display:flex;justify-content:space-between}
.bar span{font-weight:400;opacity:.7}
.content{padding:18px 28px 26px;zoom:${zoom}}
h2{font-size:23px;margin:0 0 14px}
.create{font-size:14px;margin:0 0 16px 8px;display:flex;align-items:center;gap:8px}
.create b{color:${t.link};font-weight:300;font-size:26px;line-height:18px}
table{width:100%;border-collapse:collapse;font-size:14px}
th{text-align:left;font-weight:600;padding:12px 0;border-top:1px solid ${t.top};border-bottom:1px solid ${t.line};white-space:nowrap}
td{padding:11px 0;height:28px;white-space:nowrap;border-bottom:1px solid ${t.line}}
tbody tr:nth-child(odd){background:${t.row}}
a{color:${t.link}}
th:nth-child(2),td:nth-child(2){padding-right:24px}
.rating{color:${t.link};letter-spacing:1px;padding-right:22px}
.rating small{font-size:13px;letter-spacing:0;margin-left:4px}
.icon{display:inline-block;width:28px;height:28px;border-radius:7px;margin:0 14px 0 16px;vertical-align:middle;color:#fff;font-weight:700;font-size:15px;line-height:28px;text-align:center}
</style>
<header><h1>${title}</h1><p>${subtitle}</p></header>
<div class="window"><div class="bar">Partner Center &rsaquo; Edge <span>Sample data</span></div>
<div class="content"><h2>Overview</h2><div class="create"><b>+</b>Create new extension</div><table><thead><tr><th style="width:34%"><span style="margin-left:58px">Name</span></th><th>Status</th><th>Ratings</th><th>Last updated date (mm/dd/yyyy)</th></tr></thead><tbody>
${rows.map((e) => `<tr><td class="extension-name"><span class="icon" style="background:${e.color}">${e.name[0]}</span><a href="/en-us/dashboard/microsoftedge/${e.id}/packages/dashboard">${e.name}</a></td><td>${e.status}</td><td class="rating">${stars(e.stars)}<small>(${e.ratings})</small></td><td>${e.updated}</td></tr>`).join("")}
</tbody></table></div></div>`;
}

const SHOTS = [
  { file: "screenshot-1-overview.png", title: "Users and versions at a glance", subtitle: "Right in your Microsoft Edge extension overview. No clicking through every product.", theme: "dark", rows: EXTENSIONS, zoom: 1 },
  { file: "screenshot-2-versions.png", title: "Know what is live and what is waiting", subtitle: "Live version, version in review and drafts you have not submitted yet.", theme: "dark", rows: [EXTENSIONS[1], EXTENSIONS[3]], zoom: 1.18 },
  { file: "screenshot-3-light.png", title: "No empty columns on reload", subtitle: "Your last values show right away and are refreshed on every visit.", theme: "light", rows: EXTENSIONS, zoom: 1 },
];

function details(url) {
  const [, id, rest] = url.pathname.match(/api\/([0-9a-f-]{36})\/overview\/(.*)$/);
  const e = EXTENSIONS.find((x) => x.id === id);
  if (rest === "identity") return { crxId: e.storeId };
  const states = { InExtensionStore: e.live, InReview: e.review, InDraftStage: e.draft };
  if (rest === "submissions") {
    return Object.keys(states).filter((s) => states[s]).map((s) => ({ submissionId: s, submissionState: s }));
  }
  return { extensionVersion: states[rest.split("/")[1]] };
}

(async () => {
  const profile = fs.mkdtempSync("/tmp/render-");
  const context = await chromium.launchPersistentContext(profile, {
    channel: "chromium",
    viewport: { width: 1280, height: 800 },
    args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`],
  });
  let current;
  await context.route("https://partner.microsoft.com/**", (route) => {
    const url = new URL(route.request().url());
    return url.pathname.includes("/api/")
      ? route.fulfill({ json: details(url) })
      : route.fulfill({ contentType: "text/html; charset=utf-8", body: mockPage(current) });
  });
  await context.route("https://microsoftedge.microsoft.com/**", (route) => {
    const id = route.request().url().split("/").pop();
    const e = EXTENSIONS.find((x) => x.storeId === id);
    return route.fulfill({ json: { activeInstallCount: e.users, version: e.live } });
  });

  const page = await context.newPage();
  for (current of SHOTS) {
    await page.goto("https://partner.microsoft.com/en-us/dashboard/microsoftedge/overview");
    await page.waitForFunction(() => {
      const cells = [...document.querySelectorAll("td.eas-cell")];
      return cells.length && cells.every((c) => c.textContent !== "…" && c.textContent !== "?" && c.textContent !== "–");
    });
    await page.screenshot({ path: path.join(out, "screenshots", current.file) });
    console.log(current.file, "ok");
  }

  const plain = async (file, width, height, body, transparent = false) => {
    await page.setViewportSize({ width, height });
    await page.setContent(`<style>body{margin:0;width:${width}px;height:${height}px;overflow:hidden;font-family:${FONT}}</style>${body}`);
    await page.screenshot({ path: path.join(out, file), omitBackground: transparent });
  };
  await plain("brand/logo-300x300.png", 300, 300, logo(300), true);
  // Chrome Web Store icon: 96x96 artwork with 16px transparent padding.
  await plain("brand/logo-128x128.png", 128, 128, `<div style="padding:16px;line-height:0">${logo(96, 0).replace('viewBox="0 0 128 128"', 'viewBox="8 8 112 112"').replace('x="0" y="0" width="128" height="128"', 'x="8" y="8" width="112" height="112"')}</div>`, true);
  const tile = (w, h, icon, title, sub) => `<div style="width:${w}px;height:${h}px;background:linear-gradient(135deg,#1e3a8a,#2563eb);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center">
<div style="background:#fff;border-radius:${icon / 4}px;padding:${icon / 12}px;line-height:0">${logo(icon, 4)}</div>
<div style="font-size:${title}px;font-weight:700;margin-top:${icon / 5}px">Add-on Stats</div>
<div style="font-size:${sub}px;opacity:.9;margin-top:6px">Users and versions for Partner Center</div></div>`;
  await plain("promo-small-440x280.png", 440, 280, tile(440, 280, 96, 38, 19));
  await plain("promo-large-1400x560.png", 1400, 560, tile(1400, 560, 176, 84, 36));
  await context.close();
  fs.rmSync(profile, { recursive: true, force: true });
})();

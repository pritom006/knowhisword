/**
 * KnowHisWords launch acceptance checks.
 *
 * Runs the brief's launch checklist against a running site, through a real
 * browser where behaviour matters and raw HTTP where we must prove what the
 * server sends (premium text must never appear in public HTML or APIs).
 *
 *   npm run dev                      # or npm run build && npm start
 *   npm run test:acceptance          # BASE=http://localhost:3000 by default
 *
 * Env: BASE, CHROME_PATH, SESSION_SECRET (defaults to the demo secret),
 *      HEADED=1 to watch, REPORT=path to write a Markdown report.
 */
import { createHmac } from "node:crypto";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const BASE = (process.env.BASE ?? "http://localhost:3000").replace(/\/$/, "");
const SECRET = process.env.SESSION_SECRET ?? "khw-demo-only-secret-do-not-use-in-production";
const CHROME =
  process.env.CHROME_PATH ??
  {
    win32: "C:/Program Files/Google/Chrome/Application/chrome.exe",
    darwin: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  }[process.platform] ??
  "/usr/bin/google-chrome";

// ---------------------------------------------------------------- fixtures

const books = readFileSync(join(ROOT, "src/data/bible/books.json"), "utf8");
const BOOKS = JSON.parse(books);
const scripture = (slug, c, v) =>
  JSON.parse(readFileSync(join(ROOT, `src/data/scripture/${slug}.json`), "utf8"))[c - 1][v - 1];

/** Explanation records parsed from the sample content file, so the checks follow the data. */
function loadRecords() {
  const src = readFileSync(join(ROOT, "src/data/content/sample-explanations.ts"), "utf8");
  const field = (chunk, k) => {
    const m = chunk.match(new RegExp(`${k}:\\s*(null|"((?:[^"\\\\]|\\\\.)*)")`));
    return m && m[1] !== "null" ? m[2].replace(/\\"/g, '"') : null;
  };
  return src
    .split(/\n\s*\{\s*\n\s*book:/)
    .slice(1)
    .map((chunk) => {
      chunk = "book:" + chunk;
      return {
        book: field(chunk, "book"),
        chapter: Number(chunk.match(/chapter:\s*(\d+)/)[1]),
        verse: Number(chunk.match(/verse:\s*(\d+)/)[1]),
        status: field(chunk, "status"),
        simple: field(chunk, "simple"),
        child: field(chunk, "child"),
        context: field(chunk, "context"),
        application: field(chunk, "application"),
      };
    });
}
const RECORDS = loadRecords();
const PUBLISHED = RECORDS.filter((r) => r.status === "published");
const UNPUBLISHED = RECORDS.filter((r) => r.status !== "published");
const pathOf = (r) => `/bible/${r.book}/${r.chapter}/${r.verse}`;

/** A distinctive run of plain characters from a text, safe to search for in escaped HTML. */
function fingerprint(text) {
  if (!text) return null;
  const runs = text.match(/[A-Za-z ,]{24,}/g) ?? [];
  return (
    runs
      .sort((a, b) => b.length - a.length)[0]
      ?.trim()
      .slice(0, 48) ?? null
  );
}

const days = (d) => new Date(Date.now() + d * 864e5).toISOString();
const PERSONAS = {
  free: { name: "Ruth", email: "ruth@example.com", role: "member", subscription: null },
  premium: {
    name: "Ruth",
    email: "ruth@example.com",
    role: "member",
    subscription: { interval: "annual", status: "active", periodEnd: days(200) },
  },
  expired: {
    name: "Ruth",
    email: "ruth@example.com",
    role: "member",
    subscription: { interval: "monthly", status: "cancelled", periodEnd: days(-2) },
  },
  admin: { name: "Admin", email: "admin@example.com", role: "admin", subscription: null },
};
function cookieFor(persona) {
  const payload = Buffer.from(JSON.stringify(PERSONAS[persona])).toString("base64url");
  return `${payload}.${createHmac("sha256", SECRET).update(payload).digest("base64url")}`;
}

async function http(path, persona, init = {}) {
  const headers = { ...(init.headers ?? {}) };
  if (persona && persona !== "visitor")
    headers.cookie = `khw_session=${persona.includes(".") ? persona : cookieFor(persona)}`;
  return fetch(BASE + path, { redirect: "manual", ...init, headers });
}
const html = async (path, persona) => (await http(path, persona)).text();

// ---------------------------------------------------------------- harness

const results = [];
let current = "";
function section(name) {
  current = name;
  console.log(`\n${name}`);
}
async function check(name, fn) {
  const started = Date.now();
  try {
    await fn();
    results.push({ section: current, name, ok: true });
    console.log(`  \x1b[32m✓\x1b[0m ${name} \x1b[2m${Date.now() - started}ms\x1b[0m`);
  } catch (err) {
    results.push({ section: current, name, ok: false, error: err.message });
    console.log(`  \x1b[31m✗ ${name}\x1b[0m\n      ${err.message.split("\n")[0]}`);
  }
}
function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}
const eq = (a, b, msg) => assert(a === b, `${msg}: expected ${JSON.stringify(b)}, got ${JSON.stringify(a)}`);

const browser = await chromium.launch({ executablePath: CHROME, headless: !process.env.HEADED });
const consoleErrors = [];
async function newPage(persona = "visitor", viewport = { width: 1280, height: 900 }) {
  const ctx = await browser.newContext({ viewport, reducedMotion: "reduce" });
  if (persona !== "visitor") await ctx.addCookies([{ name: "khw_session", value: cookieFor(persona), url: BASE }]);
  const page = await ctx.newPage();
  page.on("pageerror", (e) => consoleErrors.push(`${page.url()}: ${e.message}`));
  page.on("console", (m) => {
    if (m.type() === "error" && !/favicon|Download the React DevTools/.test(m.text()))
      consoleErrors.push(`${page.url()}: ${m.text().slice(0, 160)}`);
  });
  return page;
}
const close = (page) => page.context().close();
const combo = (page, label) => page.getByRole("combobox", { name: new RegExp(`^${label}\\b`) }).first();
async function choose(page, label, option) {
  await combo(page, label).click();
  await page.getByRole("option", { name: option, exact: true }).first().click();
}

try {
  await fetch(BASE);
} catch {
  console.error(`Nothing is answering at ${BASE}. Start the site first (npm run dev).`);
  process.exit(2);
}

const JOHN = RECORDS.find((r) => r.book === "john" && r.chapter === 3 && r.verse === 16);
assert(JOHN, "fixture John 3:16 missing from sample content");
const JOHN_PATH = pathOf(JOHN);

// ================================================================ Navigation

section("Navigation: Book > Chapter > Verse");

await check("Book list has all 66 books in canonical order", async () => {
  const page = await newPage();
  await page.goto(BASE + "/");
  await combo(page, "Book").click();
  const names = await page.getByRole("option").allTextContents();
  eq(names.length, 66, "number of books");
  eq(names.map((n) => n.trim()).join("|"), BOOKS.map((b) => b.name).join("|"), "book order");
  assert(names[0].trim() === "Genesis" && names[65].trim() === "Revelation", "starts at Genesis, ends at Revelation");
  await close(page);
});

await check("Chapter and verse stay disabled until their parent is chosen", async () => {
  const page = await newPage();
  await page.goto(BASE + "/");
  assert(await combo(page, "Chapter").isDisabled(), "chapter should start disabled");
  assert(await combo(page, "Verse").isDisabled(), "verse should start disabled");
  assert(await page.getByRole("button", { name: /^Read and understand$/ }).isDisabled(), "read button disabled");
  await choose(page, "Book", "Ruth");
  assert(!(await combo(page, "Chapter").isDisabled()), "chapter enabled after book");
  assert(await combo(page, "Verse").isDisabled(), "verse still disabled before chapter");
  await close(page);
});

await check("Only real chapters and verses are offered (Psalm 117 has 2 verses, Jude 1 chapter)", async () => {
  const page = await newPage();
  await page.goto(BASE + "/");
  await choose(page, "Book", "Psalms");
  await combo(page, "Chapter").click();
  eq(await page.getByRole("option").count(), 150, "Psalms chapters");
  await page.getByRole("option", { name: "117", exact: true }).click();
  await combo(page, "Verse").click();
  eq(await page.getByRole("option").count(), 2, "Psalm 117 verses");
  await page.keyboard.press("Escape");
  await choose(page, "Book", "Jude");
  await combo(page, "Chapter").click();
  eq(await page.getByRole("option").count(), 1, "Jude chapters");
  await close(page);
});

await check("Changing the book resets chapter and verse", async () => {
  const page = await newPage();
  await page.goto(BASE + "/");
  await choose(page, "Book", "Genesis");
  await choose(page, "Chapter", "3");
  await choose(page, "Verse", "5");
  await choose(page, "Book", "Exodus");
  assert(/Choose/.test(await combo(page, "Chapter").textContent()), "chapter should be cleared");
  assert(await combo(page, "Verse").isDisabled(), "verse should be disabled again");
  assert(await page.getByRole("button", { name: /^Read and understand$/ }).isDisabled(), "read disabled again");
  await close(page);
});

await check("“Read & Understand” loads the exact verse chosen", async () => {
  const page = await newPage();
  await page.goto(BASE + "/");
  await choose(page, "Book", "Psalms");
  await choose(page, "Chapter", "23");
  await choose(page, "Verse", "1");
  await page.getByRole("button", { name: /Read and understand Psalm 23:1/ }).click();
  await page.waitForURL("**/bible/psalms/23/1");
  eq((await page.locator("h1:visible").textContent()).trim(), "Psalm 23:1", "page heading");
  await close(page);
});

await check("The whole selection works by keyboard alone", async () => {
  const page = await newPage();
  await page.goto(BASE + "/");
  await combo(page, "Book").focus();
  await page.keyboard.press("Enter");
  await page.keyboard.type("joh");
  await page.keyboard.press("Enter");
  await page.waitForTimeout(100);
  await page.keyboard.press("Enter"); // chapter list opens on the focused control
  for (let i = 0; i < 2; i++) await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Enter"); // chapter 3
  await page.waitForTimeout(100);
  await page.keyboard.press("Enter");
  await page.keyboard.press("End");
  await page.keyboard.press("Enter"); // last verse of John 3
  await page.waitForTimeout(100);
  await page.keyboard.press("Enter"); // focus moved to the read button
  await page.waitForURL("**/bible/john/3/36");
  await close(page);
});

await check("Verse page opens with the dropdowns preselected", async () => {
  const page = await newPage();
  await page.goto(BASE + "/bible/genesis/1/3");
  assert(/Genesis$/.test((await combo(page, "Book").textContent()).trim()), "book preselected");
  assert(/Chapter\s*1$/.test((await combo(page, "Chapter").textContent()).trim()), "chapter preselected");
  assert(/Verse\s*3$/.test((await combo(page, "Verse").textContent()).trim()), "verse preselected");
  await close(page);
});

await check("Impossible references return 404", async () => {
  for (const p of [
    "/bible/genesis/51/1",
    "/bible/genesis/1/32",
    "/bible/fakebook/1/1",
    "/bible/acts/8/37",
    "/bible/genesis/51",
    "/bible/fakebook",
    "/bible/genesis/1/3/extra",
  ]) {
    eq((await http(p)).status, 404, p);
  }
});

await check("There is no search anywhere (out of scope)", async () => {
  for (const p of ["/", JOHN_PATH, "/bible", "/pricing"]) {
    const body = await html(p);
    assert(!/type="search"|role="search"/.test(body), `${p} has a search control`);
  }
});

// ================================================================ Content

section("Content");

await check("Scripture is the WEB text, verbatim", async () => {
  const page = await newPage();
  for (const [b, c, v] of [
    ["genesis", 1, 3],
    ["john", 3, 16],
    ["revelation", 22, 21],
  ]) {
    await page.goto(`${BASE}/bible/${b}/${c}/${v}`);
    const shown = (await page.locator("figure blockquote p").first().textContent()).replace(/^\s*\d+\s*/, "").trim();
    eq(shown, scripture(b, c, v).trim(), `${b} ${c}:${v}`);
  }
  await close(page);
});

await check("Every published verse lists all four explanation layers in order", async () => {
  for (const r of PUBLISHED) {
    const body = await html(pathOf(r), "premium");
    const order = ["layer-simple", "layer-child", "layer-context", "layer-application"].map((id) =>
      body.indexOf(`id="${id}"`),
    );
    assert(
      order.every((i) => i > 0),
      `${pathOf(r)} missing a layer`,
    );
    assert(
      order.every((v, i) => i === 0 || v > order[i - 1]),
      `${pathOf(r)} layers out of order`,
    );
  }
});

await check("Unpublished verses show Scripture and a clear “on their way” message", async () => {
  const body = await html("/bible/genesis/2/4");
  assert(body.includes(fingerprint(scripture("genesis", 2, 4))), "Scripture missing");
  assert(/on their way/.test(body), "no unavailable message");
  assert(!/id="layer-simple"/.test(body), "layers should not render");
});

await check("Content still in review is never shown, even to premium", async () => {
  for (const r of UNPUBLISHED) {
    const body = await html(pathOf(r), "premium");
    for (const k of ["simple", "child", "context", "application"]) {
      const f = fingerprint(r[k]);
      if (f) assert(!body.includes(f), `${pathOf(r)} leaked ${k} text`);
    }
  }
});

// ================================================================ Free access

section("Free access");

await check("Visitors read Scripture; the simple explanation asks them to register", async () => {
  const page = await newPage();
  await page.goto(BASE + JOHN_PATH);
  await page.locator("#layer-simple").getByRole("link", { name: "Register free" }).waitFor();
  eq(await page.locator("#layer-child").getByText("Premium", { exact: true }).count(), 1, "child layer marked premium");
  await close(page);
});

await check("Registering returns the reader to the same verse, now with the simple explanation", async () => {
  const page = await newPage();
  await page.goto(BASE + JOHN_PATH);
  await page.locator("#layer-simple").getByRole("link", { name: "Register free" }).click();
  await page.waitForURL(/\/register\?next=/);
  await page.fill('input[name="name"]', "Ruth");
  await page.fill('input[name="email"]', "ruth@example.com");
  await page.fill('input[name="password"]', "a-long-password-1");
  await page.check('input[name="terms"]');
  await page.getByRole("button", { name: /create/i }).click();
  await page.waitForURL("**" + JOHN_PATH);
  await page.getByText(fingerprint(JOHN.simple)).waitFor();
  await close(page);
});

await check("Signing in returns the reader to the same verse", async () => {
  const page = await newPage();
  await page.goto(BASE + JOHN_PATH);
  await page.locator("#layer-simple").getByRole("link", { name: "Sign in" }).click();
  await page.waitForURL(/\/sign-in\?next=/);
  await page.fill('input[name="email"]', "ruth@example.com");
  await page.fill('input[name="password"]', "a-long-password-1");
  await page.getByRole("button", { name: /sign in/i }).click();
  await page.waitForURL("**" + JOHN_PATH);
  await close(page);
});

await check("Free members read the simple explanation, with the upgrade prompt directly below it", async () => {
  const page = await newPage("free");
  await page.goto(BASE + JOHN_PATH);
  await page.getByText(fingerprint(JOHN.simple)).waitFor();
  const nextId = await page
    .locator("#layer-simple")
    .evaluate((el) => el.nextElementSibling?.getAttribute("aria-labelledby"));
  eq(nextId, "upgrade-title", "element after the simple layer");
  await close(page);
});

await check("Registration form explains its errors", async () => {
  const page = await newPage();
  await page.goto(BASE + "/register");
  await page.fill('input[name="email"]', "not-an-email");
  await page.getByRole("button", { name: /create/i }).click();
  await page.waitForTimeout(600);
  assert((await page.locator('[aria-invalid="true"]').count()) >= 2, "invalid fields are not flagged");
  await close(page);
});

// ================================================================ Premium access & security

section("Premium access and content security");

await check("Premium members see every layer and no prompts", async () => {
  const page = await newPage("premium");
  await page.goto(BASE + JOHN_PATH);
  for (const k of ["simple", "child", "context", "application"]) await page.getByText(fingerprint(JOHN[k])).waitFor();
  eq(await page.locator("#upgrade-title").count(), 0, "upgrade prompt");
  eq(await page.getByRole("link", { name: /go premium|see premium plans/i }).count(), 0, "upgrade links");
  await close(page);
});

for (const [who, allowed] of [
  ["visitor", []],
  ["free", ["simple"]],
  ["expired", ["simple"]],
]) {
  await check(
    `HTML sent to ${who === "expired" ? "a lapsed subscriber" : `a ${who}`} contains only what they may read (${PUBLISHED.length} verses)`,
    async () => {
      for (const r of PUBLISHED) {
        const body = await html(pathOf(r), who);
        for (const k of ["simple", "child", "context", "application"]) {
          const f = fingerprint(r[k]);
          if (!f) continue;
          eq(body.includes(f), allowed.includes(k), `${pathOf(r)} ${k} text present`);
        }
      }
    },
  );
}

await check("Verse API filters by entitlement and is never cached publicly", async () => {
  const api = `/api/verses/john/3/16`;
  for (const [who, allowed] of [
    ["visitor", []],
    ["free", ["simple"]],
    ["premium", ["simple", "child", "context", "application"]],
  ]) {
    const res = await http(api, who);
    eq(res.status, 200, `${who} status`);
    assert(/no-store/.test(res.headers.get("cache-control") ?? ""), "Cache-Control must be no-store");
    const body = await res.text();
    for (const k of ["simple", "child", "context", "application"])
      eq(body.includes(fingerprint(JOHN[k])), allowed.includes(k), `${who} ${k} in API`);
  }
});

await check("A forged session cookie is treated as a visitor", async () => {
  const [payload] = cookieFor("premium").split(".");
  const body = await html(JOHN_PATH, `${payload}.forged-signature`);
  assert(!body.includes(fingerprint(JOHN.child)), "forged cookie unlocked premium text");
  assert(!body.includes(fingerprint(JOHN.simple)), "forged cookie unlocked free text");
});

// ================================================================ Billing

section("Billing");

await check("Pricing shows £0.99 monthly and £9.99 annual, annual marked best value", async () => {
  const page = await newPage();
  await page.goto(BASE + "/pricing");
  const text = await page.locator("main").innerText();
  assert(/£0\.99/.test(text) && /£9\.99/.test(text), "prices missing");
  const annual = page.locator("article", { hasText: "Premium annual" });
  assert(/best value/i.test(await annual.innerText()), "annual not marked best value");
  await close(page);
});

await check("Checkout shows renewal and cancellation terms and needs consent before payment", async () => {
  const page = await newPage("free");
  await page.goto(`${BASE}/checkout?plan=monthly&next=${encodeURIComponent(JOHN_PATH)}`);
  const text = await page.locator("main").innerText();
  assert(/renews automatically/i.test(text), "no renewal terms");
  assert(/cancel/i.test(text), "no cancellation terms");
  const pay = page.getByRole("button", { name: /continue to secure payment/i });
  assert(await pay.isDisabled(), "payment should wait for consent");
  await page.getByRole("checkbox").check();
  assert(!(await pay.isDisabled()), "payment enabled after consent");
  await close(page);
});

await check("Upgrade journey: free member on a verse pays and lands back on that verse with every layer", async () => {
  const page = await newPage("free");
  await page.goto(BASE + JOHN_PATH);
  await page.getByRole("link", { name: /£9\.99 a year/ }).click();
  await page.waitForURL(/\/checkout\?plan=annual/);
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: /continue to secure payment/i }).click();
  await page.waitForURL(/\/test-checkout/);
  await page.getByRole("button", { name: /test success/i }).click();
  await page.waitForURL(/\/checkout\/success/);
  await page.getByRole("link", { name: /return to john 3:16/i }).click();
  await page.waitForURL("**" + JOHN_PATH + "?welcome=premium");
  await page.getByText(fingerprint(JOHN.application)).waitFor();
  eq(await page.locator("#upgrade-title").count(), 0, "upgrade prompt after paying");
  await close(page);
});

await check("A declined card leaves the member on free with a way to retry", async () => {
  const page = await newPage("free");
  await page.goto(`${BASE}/test-checkout?plan=monthly&next=${encodeURIComponent(JOHN_PATH)}`);
  await page.getByRole("button", { name: /declined/i }).click();
  await page.waitForURL(/\/checkout\/failed/);
  assert((await page.getByRole("link", { name: /try again/i }).count()) > 0, "no retry link");
  await page.goto(BASE + JOHN_PATH);
  eq(await page.locator("#upgrade-title").count(), 1, "still free after decline");
  await close(page);
});

await check("Visitors who pick a plan register first, then continue to checkout", async () => {
  const res = await http("/pricing");
  assert(res.status === 200, "pricing");
  const page = await newPage();
  await page.goto(`${BASE}/checkout?plan=annual&next=${encodeURIComponent(JOHN_PATH)}`);
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: /create account and continue/i }).click();
  await page.waitForURL(/\/register\?next=%2Fcheckout/);
  await close(page);
});

await check("Cancelling keeps premium until the period ends", async () => {
  const page = await newPage("premium");
  await page.goto(BASE + "/account/subscription");
  await page.getByRole("button", { name: "Cancel subscription" }).first().click();
  await page.getByRole("dialog").getByRole("button", { name: "Cancel subscription" }).click();
  await page.waitForURL(/cancelled=1/);
  assert(/Resume subscription/.test(await page.locator("main").innerText()), "no resume option");
  const cookie = (await page.context().cookies()).find((c) => c.name === "khw_session").value;
  const body = await html(JOHN_PATH, cookie);
  assert(body.includes(fingerprint(JOHN.child)), "premium lost immediately on cancel");
  await close(page);
});

await check("A lapsed subscription falls back to free", async () => {
  const body = await html(JOHN_PATH, "expired");
  assert(body.includes('id="upgrade-title"'), "lapsed member should see the upgrade prompt");
});

// ================================================================ SEO

section("SEO");

await check("Verse pages have unique titles, descriptions and self canonicals", async () => {
  const seen = new Set();
  for (const r of PUBLISHED) {
    const body = await html(pathOf(r));
    const title = body.match(/<title>([^<]+)<\/title>/)?.[1];
    const desc = body.match(/<meta name="description" content="([^"]+)"/)?.[1];
    const canonical = body.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    assert(title && desc && canonical, `${pathOf(r)} missing title/description/canonical`);
    assert(canonical.endsWith(pathOf(r)), `${pathOf(r)} canonical is ${canonical}`);
    assert(!seen.has(title) && !seen.has(desc), `${pathOf(r)} title or description repeats`);
    seen.add(title).add(desc);
  }
});

await check("Verse pages are server-rendered (Scripture and heading present without JavaScript)", async () => {
  const body = await html("/bible/genesis/1/3");
  assert(/<h1[^>]*>Genesis 1:3<\/h1>/.test(body), "h1 not in HTML");
  assert(body.includes(fingerprint(scripture("genesis", 1, 3)) ?? "Let there be light"), "Scripture not in HTML");
  assert(/"@type":"BreadcrumbList"/.test(body), "breadcrumb structured data");
});

await check("Sitemap lists published verses only", async () => {
  const xml = await html("/sitemap.xml");
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  for (const r of PUBLISHED) assert(locs.includes(pathOf(r)), `${pathOf(r)} missing from sitemap`);
  for (const r of UNPUBLISHED) assert(!locs.includes(pathOf(r)), `${pathOf(r)} should not be in sitemap`);
  assert(!locs.includes("/bible/genesis/2/4"), "verse without explanations in sitemap");
  assert(!locs.some((l) => /^\/(admin|account|checkout)/.test(l)), "private pages in sitemap");
});

await check("Verses without explanations are noindex; private areas are disallowed", async () => {
  assert(
    /<meta name="robots" content="noindex/.test(await html("/bible/genesis/2/4")),
    "genesis 2:4 should be noindex",
  );
  assert(
    !/<meta name="robots" content="noindex/.test(await html("/bible/genesis/1/3")),
    "genesis 1:3 must be indexable",
  );
  const robots = await html("/robots.txt");
  for (const p of ["/admin", "/account", "/checkout"])
    assert(robots.includes(`Disallow: ${p}`), `robots should disallow ${p}`);
  assert(/Sitemap: /.test(robots), "robots should point at the sitemap");
});

await check("Demo builds ask search engines not to index; launch builds don't", async () => {
  const res = await http("/");
  const demo = (await res.text()).includes("Viewing as");
  const tag = res.headers.get("x-robots-tag") ?? "";
  if (demo) assert(/noindex/.test(tag), `demo mode is on but X-Robots-Tag is "${tag}"`);
  else assert(!/noindex/.test(tag), `demo mode is off but X-Robots-Tag is "${tag}"`);
});

// ================================================================ Mobile & accessibility

section("Mobile and accessibility");

await check("No sideways scrolling at 360px on key pages", async () => {
  const page = await newPage("free", { width: 360, height: 780 });
  for (const p of [
    "/",
    JOHN_PATH,
    "/pricing",
    "/checkout?plan=annual",
    "/account",
    "/account/subscription",
    "/bible/psalms",
    "/sign-in",
  ]) {
    await page.goto(BASE + p);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    assert(over <= 0, `${p} overflows by ${over}px`);
  }
  await close(page);
});

await check("Mobile menu opens and lists the main links", async () => {
  const page = await newPage("visitor", { width: 390, height: 800 });
  await page.goto(BASE + "/");
  await page.getByRole("button", { name: /menu/i }).click();
  await page.getByRole("link", { name: "Pricing" }).last().waitFor({ state: "visible" });
  await close(page);
});

await check("Each page has one h1, a language, a skip link and labelled controls", async () => {
  const page = await newPage();
  for (const p of ["/", JOHN_PATH, "/pricing", "/sign-in", "/register", "/contact", "/privacy", "/terms"]) {
    await page.goto(BASE + p);
    eq(await page.locator("h1:visible").count(), 1, `${p} h1 count`);
    eq(await page.getAttribute("html", "lang"), "en-GB", `${p} lang`);
    assert((await page.locator('a[href="#main"]').count()) === 1, `${p} skip link`);
    const unlabelled = await page.evaluate(() =>
      [...document.querySelectorAll("input:not([type=hidden]), select, textarea, button")]
        .filter((el) => !el.closest("[hidden]") && el.offsetParent !== null)
        .filter(
          (el) =>
            !(
              el.labels?.length ||
              el.getAttribute("aria-label") ||
              el.getAttribute("aria-labelledby") ||
              el.textContent.trim()
            ),
        )
        .map((el) => el.outerHTML.slice(0, 80)),
    );
    eq(unlabelled.length, 0, `${p} unlabelled controls ${unlabelled.join(" ")}`);
    const noAlt = await page.locator("img:not([alt])").count();
    eq(noAlt, 0, `${p} images without alt`);
  }
  await close(page);
});

await check("Keyboard focus is visible", async () => {
  const page = await newPage();
  await page.goto(BASE + "/");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  const outline = await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle);
  assert(outline !== "none", "focused element has no outline");
  await close(page);
});

// ================================================================ Operations

section("Admin and operations");

await check("Admin is closed to visitors and members", async () => {
  for (const who of ["visitor", "free", "premium"]) {
    const res = await http("/admin", who);
    assert([303, 307, 308, 404].includes(res.status), `${who} got ${res.status}`);
  }
});

await check("Account pages send signed-out readers to sign in, keeping their place", async () => {
  const res = await http("/account/subscription");
  assert([303, 307, 308].includes(res.status), `got ${res.status}`);
  assert(/\/sign-in\?next=%2Faccount%2Fsubscription/.test(res.headers.get("location") ?? ""), "next not kept");
});

await check("Admin can reach import, validation report, content and membership pages", async () => {
  const page = await newPage("admin");
  for (const [p, text] of [
    ["/admin", /overview|published/i],
    ["/admin/import", /workbook/i],
    ["/admin/validation", /rows need fixing|problem/i],
    ["/admin/content", /published/i],
    ["/admin/members", /premium/i],
  ]) {
    const res = await page.goto(BASE + p);
    eq(res.status(), 200, p);
    assert(text.test(await page.locator("main").innerText()), `${p} content`);
  }
  await close(page);
});

await check("Privacy, terms and contact pages exist; contact form validates", async () => {
  for (const p of ["/privacy", "/terms", "/contact"]) eq((await http(p)).status, 200, p);
  const page = await newPage();
  await page.goto(BASE + "/contact");
  await page.getByRole("button", { name: /send/i }).click();
  await page.waitForTimeout(600);
  assert((await page.locator('[aria-invalid="true"]').count()) >= 1, "empty contact form accepted");
  await close(page);
});

await check("Security headers are sent", async () => {
  const res = await http("/");
  eq(res.headers.get("x-content-type-options"), "nosniff", "nosniff");
  eq(res.headers.get("x-frame-options"), "DENY", "frame options");
  assert(!res.headers.get("x-powered-by"), "x-powered-by should be hidden");
});

await check("No browser errors on the pages visited", async () => {
  const unique = [...new Set(consoleErrors)];
  eq(unique.length, 0, `errors:\n${unique.join("\n")}`);
});

await browser.close();

// ---------------------------------------------------------------- report

const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);

if (process.env.REPORT) {
  const lines = [`# Launch acceptance results`, ``, `Run against ${BASE} on ${new Date().toISOString()}.`, ``];
  lines.push(`**${results.length - failed.length} of ${results.length} checks passed.**`, ``);
  let sec = "";
  for (const r of results) {
    if (r.section !== sec) lines.push(``, `## ${(sec = r.section)}`, ``, `| Check | Result |`, `| --- | --- |`);
    lines.push(`| ${r.name} | ${r.ok ? "Pass" : `Fail: ${r.error.split("\n")[0].replace(/\|/g, "/")}`} |`);
  }
  mkdirSync(dirname(process.env.REPORT), { recursive: true });
  writeFileSync(process.env.REPORT, lines.join("\n") + "\n");
}
process.exit(failed.length ? 1 : 0);

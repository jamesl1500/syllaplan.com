#!/usr/bin/env node
// Site audit / smoke test. Usage: BASE_URL=http://localhost:3000 node scripts/audit.mjs
// Crawls every URL in sitemap.xml plus every internal link found, then checks SEO,
// structured data, security headers, and the public demo endpoint's abuse guards.
// Sends NO authenticated or cost-incurring requests. Exits non-zero on any failure.

const BASE = (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const failures = [];
const warnings = [];
let checks = 0;

const check = (ok, msg) => {
  checks++;
  if (!ok) failures.push(msg);
};
const warn = (ok, msg) => {
  if (!ok) warnings.push(msg);
};

async function get(path, init = {}) {
  return fetch(path.startsWith("http") ? path : BASE + path, { redirect: "manual", ...init });
}

const attr = (tag, name) => tag.match(new RegExp(`${name}="([^"]*)"`, "i"))?.[1];
const decode = (s = "") => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

function analyse(path, html) {
  const title = decode(html.match(/<title>([^<]*)<\/title>/i)?.[1]);
  const metas = [...html.matchAll(/<meta\s[^>]*>/gi)].map((m) => m[0]);
  const metaByName = (n) => metas.find((m) => attr(m, "name") === n || attr(m, "property") === n);
  const description = decode(attr(metaByName("description") ?? "", "content"));
  const canonical = html.match(/<link[^>]*rel="canonical"[^>]*>/i)?.[0];
  const robots = attr(metaByName("robots") ?? "", "content") ?? "";
  const h1s = (html.match(/<h1[\s>]/gi) ?? []).length;
  const lang = html.match(/<html[^>]*\slang="([^"]*)"/i)?.[1];
  const imgsNoAlt = [...html.matchAll(/<img\s[^>]*>/gi)].filter((m) => !/\salt=/.test(m[0])).length;
  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  const links = new Set(
    [...html.matchAll(/<a\s[^>]*href="([^"#]*)[^"]*"/gi)]
      .map((m) => decode(m[1]))
      .filter((h) => h.startsWith("/") && !h.startsWith("//") && !/\.(png|jpg|svg|ico|xml|txt)$/.test(h)),
  );
  return { title, description, canonical, robots, h1s, lang, imgsNoAlt, ld, links, ogTitle: metaByName("og:title"), twitter: metaByName("twitter:card") };
}

// ---- 1. Discover pages from the sitemap ------------------------------------
const sitemapRes = await get("/sitemap.xml");
check(sitemapRes.status === 200, "sitemap.xml should return 200");
const sitemapXml = await sitemapRes.text();
const sitemapPaths = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname || "/");
check(sitemapPaths.length >= 20, `sitemap should list the content pages (found ${sitemapPaths.length})`);
check(new Set(sitemapPaths).size === sitemapPaths.length, "sitemap has duplicate URLs");

// ---- 2. Audit every page ----------------------------------------------------
const titles = new Map();
const descriptions = new Map();
const discovered = new Set();

for (const path of sitemapPaths) {
  const res = await get(path);
  check(res.status === 200, `${path}: expected 200, got ${res.status}`);
  if (res.status !== 200) continue;
  check((res.headers.get("content-type") ?? "").includes("text/html"), `${path}: not HTML`);
  const a = analyse(path, await res.text());

  check(a.lang === "en", `${path}: <html lang> missing/incorrect`);
  check(a.h1s === 1, `${path}: expected exactly one <h1>, found ${a.h1s}`);
  check(a.title && a.title.length >= 15 && a.title.length <= 65, `${path}: title length ${a.title?.length} (want 15-65): "${a.title}"`);
  check(a.description && a.description.length >= 70 && a.description.length <= 170, `${path}: description length ${a.description?.length} (want 70-170)`);
  check(Boolean(a.canonical), `${path}: missing canonical`);
  if (a.canonical) {
    const href = attr(a.canonical, "href") ?? "";
    const canonPath = new URL(href, BASE).pathname || "/";
    check(canonPath === path, `${path}: canonical points to ${canonPath}`);
  }
  check(!/noindex/i.test(a.robots), `${path}: is in the sitemap but marked noindex`);
  check(Boolean(a.ogTitle) && Boolean(a.twitter), `${path}: missing Open Graph / Twitter tags`);
  check(a.imgsNoAlt === 0, `${path}: ${a.imgsNoAlt} <img> without alt`);
  for (const raw of a.ld) {
    try {
      JSON.parse(raw);
      check(!raw.includes("<"), `${path}: JSON-LD contains an unescaped "<"`);
    } catch {
      check(false, `${path}: invalid JSON-LD`);
    }
  }
  if (path !== "/privacy" && path !== "/terms" && path !== "/signup") warn(a.ld.length > 0, `${path}: no structured data`);

  if (titles.has(a.title)) check(false, `${path}: duplicate title with ${titles.get(a.title)}`);
  else titles.set(a.title, path);
  if (descriptions.has(a.description)) check(false, `${path}: duplicate description with ${descriptions.get(a.description)}`);
  else descriptions.set(a.description, path);

  for (const l of a.links) discovered.add(l);
}

// ---- 3. Every internal link must resolve -----------------------------------
const gated = (p) => /^\/(classes|account)(\/|$)/.test(p);
for (const link of [...discovered].sort()) {
  const res = await get(link);
  const ok = res.status === 200 || (gated(link) && [302, 303, 307, 308].includes(res.status));
  check(ok, `broken internal link ${link} -> ${res.status}`);
}
check(discovered.size > 15, `crawler found suspiciously few internal links (${discovered.size})`);

// ---- 4. Headers, robots, and routing ---------------------------------------
{
  const res = await get("/");
  const h = (n) => res.headers.get(n);
  check(h("x-content-type-options") === "nosniff", "missing X-Content-Type-Options: nosniff");
  check(Boolean(h("x-frame-options")), "missing X-Frame-Options");
  check(Boolean(h("referrer-policy")), "missing Referrer-Policy");
  check(Boolean(h("permissions-policy")), "missing Permissions-Policy");
  warn(Boolean(h("strict-transport-security")), "missing HSTS (expected over HTTPS in production)");
  check((h("content-security-policy") ?? "").includes("frame-ancestors"), "missing Content-Security-Policy (frame-ancestors)");
  check(!h("x-powered-by"), "X-Powered-By header should be removed");

  const robots = await (await get("/robots.txt")).text();
  check(/Sitemap:\s*https?:\/\/\S+\/sitemap\.xml/i.test(robots), "robots.txt missing Sitemap line");
  for (const p of ["/api", "/classes", "/account"]) check(robots.includes(`Disallow: ${p}`), `robots.txt should disallow ${p}`);

  const protectedRes = await get("/classes");
  check([302, 303, 307, 308].includes(protectedRes.status) && (protectedRes.headers.get("location") ?? "").includes("/login"), "unauthenticated /classes should redirect to /login");

  const missing = await get("/this-page-does-not-exist");
  check(missing.status === 404, `unknown route should 404, got ${missing.status}`);
  const badSlug = await get("/for/not-a-real-audience");
  check(badSlug.status === 404, `unknown audience slug should 404, got ${badSlug.status}`);
  const badFeed = await get("/api/feed/not-a-token");
  check(badFeed.status === 404, `malformed feed token should 404, got ${badFeed.status}`);
}

// ---- 5. Public demo endpoint: abuse guards (none of these reach the model) --
{
  const form = () => {
    const f = new FormData();
    f.set("file", new File(["%PDF-1.7"], "s.pdf", { type: "application/pdf" }));
    return f;
  };
  const noOrigin = await get("/api/demo/extract", { method: "POST", body: form() });
  check(noOrigin.status === 403, `demo POST without Origin should be 403, got ${noOrigin.status}`);
  const evil = await get("/api/demo/extract", { method: "POST", body: form(), headers: { origin: "https://evil.example" } });
  check(evil.status === 403, `demo POST from a foreign Origin should be 403, got ${evil.status}`);
  const wrongType = await get("/api/demo/extract", { method: "POST", body: "{}", headers: { origin: BASE, "content-type": "application/json" } });
  check([403, 415].includes(wrongType.status), `demo POST with JSON body should be rejected, got ${wrongType.status}`);
  const getRes = await get("/api/demo/extract");
  check(getRes.status === 405, `demo GET should be 405, got ${getRes.status}`);
  check((evil.headers.get("cache-control") ?? "").includes("no-store"), "demo errors should be no-store");
}

// ---- Report ------------------------------------------------------------------
console.log(`\nAudit of ${BASE}: ${sitemapPaths.length} sitemap pages, ${discovered.size} internal links, ${checks} checks`);
for (const w of warnings) console.log(`  WARN  ${w}`);
if (failures.length) {
  for (const f of failures) console.log(`  FAIL  ${f}`);
  console.log(`\n${failures.length} check(s) failed.`);
  process.exit(1);
}
console.log("All checks passed.");

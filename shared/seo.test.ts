import { test } from "node:test";
import assert from "node:assert/strict";
import { SITE_LANGS, TOURS_2027 } from "./tours-2027";
import { PAGE_SEGMENTS, localizedPath, tourPath, type PageKey } from "./site-routes";
import { buildSitemap, getSeo, injectSeo, SITE_ORIGIN } from "./seo";

const allPaths = SITE_LANGS.flatMap((l) => [
  ...(Object.keys(PAGE_SEGMENTS) as PageKey[]).map((k) => localizedPath(l, k)),
  ...TOURS_2027.map((t) => tourPath(l, t.slug)),
]);

test("every page has its own title, a description and a self canonical", () => {
  const titles = new Map<string, string>();
  for (const p of allPaths) {
    const seo = getSeo(p);
    assert.equal(seo.canonical, SITE_ORIGIN + p, p);
    assert.ok(seo.description.length > 15, p);
    const clash = titles.get(`${seo.lang}|${seo.title}`);
    assert.equal(clash, undefined, `${p} shares a title with ${clash}`);
    titles.set(`${seo.lang}|${seo.title}`, p);
  }
});

test("sitemap lists every page once", () => {
  const xml = buildSitemap();
  for (const p of allPaths) assert.equal(xml.split(`<loc>${SITE_ORIGIN}${p}</loc>`).length, 2, p);
});

test("root is canonical to /en/; admin and unknown pages are noindex", () => {
  assert.equal(getSeo("/").canonical, `${SITE_ORIGIN}/en/`);
  for (const p of ["/ont1", "/en/nope", "/en/tours/nope"]) assert.equal(getSeo(p).canonical, null, p);
});

test("tour offers match the catalogue; hunting has no price", () => {
  const trip = getSeo("/en/tours/summer-fishing").jsonLd[0] as { offers: { lowPrice: number; highPrice: number } };
  assert.equal(trip.offers.lowPrice, 1086);
  assert.equal(trip.offers.highPrice, 5841);
  assert.ok(!("offers" in getSeo("/en/tours/winter-hunting").jsonLd[0]));
});

test("injectSeo replaces the placeholder and the html lang", () => {
  const out = injectSeo('<html lang="en"><!--seo:start--><title>x</title><!--seo:end--></html>', "/mn/faq");
  assert.ok(out.includes('<html lang="mn"') && out.includes("Асуулт, хариулт") && !out.includes("<title>x"));
});

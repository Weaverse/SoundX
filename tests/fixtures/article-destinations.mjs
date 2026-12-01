import assert from "node:assert/strict";
import { mock } from "bun:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ArticleItem from "../../src/sections/articles/article-item";
import { ARTICLES_CONTEXT } from "../../src/sections/articles/context";

mock.module("server-only", () => ({}));
process.env.PUBLIC_STORE_DOMAIN = "soundx-test.myshopify.com";
process.env.PRIVATE_STOREFRONT_API_TOKEN = "test-token";

let { loadArticleItem } = await import("../../src/sections/articles/loader");
let path = "/blogs/news/sound";
let primary = "https://soundx.example";
let market = "https://soundx-market.example/en-ca";
let canonical = market + path;

async function renderArticle(
  {
    saved,
    onlineStoreUrl = null,
    articleHandle = "sound",
    blogHandle = "news",
  },
  expectedHref,
) {
  let fetchCount = 0;
  let query;
  globalThis.fetch = async (input, init) => {
    fetchCount++;
    let body = init?.body ?? (await input.text());
    let request = JSON.parse(body);
    query = request.query;
    assert.deepEqual(request.variables, {
      blogHandle: "news",
      articleHandle: "sound",
    });
    return Response.json({
      data: {
        shop: { primaryDomain: { url: primary } },
        blog: {
          handle: blogHandle,
          title: "News",
          articleByHandle: {
            id: "article-1",
            handle: articleHandle,
            title: "A guide to sound",
            content: "Listen more closely.",
            excerpt: "Listen more closely.",
            image: null,
            publishedAt: "2026-11-19T08:00:00Z",
            onlineStoreUrl,
          },
        },
      },
    });
  };
  let loaderData = await loadArticleItem({ data: { articleUrl: saved } });
  for (let layout of ["grid", "featured"]) {
    let html = renderToStaticMarkup(
      createElement(
        ARTICLES_CONTEXT.Provider,
        {
          value: {
            layout,
            readMoreLabel: "Read More",
            showExcerpt: true,
            showDate: true,
          },
        },
        createElement(ArticleItem, { loaderData, "data-wv-id": "post" }),
      ),
    );
    assert.match(html, /data-wv-id="post"[^>]*data-article-ready=""/);
    assert.match(html, /A guide to sound/);
    assert.match(
      html,
      layout === "grid" ? /Nov 19, 2026/ : /Listen more closely/,
    );
    assert.deepEqual(
      Array.from(html.matchAll(/href="([^"]+)"/g), ([, href]) => href),
      expectedHref ? [expectedHref] : [],
    );
    assert.equal(html.includes("Read More"), Boolean(expectedHref));
  }
  assert.equal(fetchCount, 1);
  assert.match(query, /\bonlineStoreUrl\b/);
  assert.match(query, /shop\s*\{\s*primaryDomain\s*\{\s*url\b/);
}

await renderArticle({ saved: path, onlineStoreUrl: canonical }, canonical);
await renderArticle(
  { saved: path.slice(1), onlineStoreUrl: canonical },
  canonical,
);
await renderArticle(
  { saved: primary + path, onlineStoreUrl: canonical },
  canonical,
);

for (let [saved, onlineStoreUrl] of [
  [`http://soundx-test.myshopify.com${path}`, null],
  [primary + path, path],
]) {
  await renderArticle({ saved, onlineStoreUrl }, saved);
}

for (let [name, onlineStoreUrl, saved] of [
  ["missing canonical with relative saved URL", null, path],
  ["relative canonical", path, path],
  ["protocol-relative canonical", `//soundx.example${path}`, path],
  ["malformed canonical", `https:///soundx.example${path}`, path],
  ["script canonical", "javascript:alert(1)", path],
  ["FTP canonical", `ftp://soundx.example${path}`, path],
  ["canonical credentials", `https://user@soundx.example${path}`, path],
  ["canonical empty credentials", `https://@soundx.example${path}`, path],
  ["canonical path traversal", `${primary}/redirect/%2e%2e${path}`, path],
  ["merchant credentials", null, `https://user@soundx.example${path}`],
  ["another Shopify store", null, `https://other.myshopify.com${path}`],
  ["lookalike host", null, `https://soundx.example.evil.test${path}`],
  ["non-default port", null, `https://soundx.example:444${path}`],
  ["merchant path traversal", null, `${primary}/redirect/..${path}`],
]) {
  try {
    await renderArticle({ saved, onlineStoreUrl }, null);
  } catch (cause) {
    throw new Error(name, { cause });
  }
}

for (let handles of [
  { articleHandle: "different" },
  { blogHandle: "different" },
]) {
  await renderArticle({ saved: primary + path, ...handles }, null);
}

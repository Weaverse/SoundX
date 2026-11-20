import assert from "node:assert/strict";
import { test } from "node:test";
import { AppRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Articles from "../src/sections/articles";
import ArticleItem, {
  type ArticleData,
} from "../src/sections/articles/article-item";
import { ARTICLES_CONTEXT } from "../src/sections/articles/context";

const ARTICLE: ArticleData = {
  id: "article-1",
  handle: "sound",
  title: "A guide to sound",
  excerpt: "Listen more closely.",
  publishedAt: "2026-11-19T08:00:00Z",
  href: "/blogs/news/sound",
  image: {
    url: "https://cdn.shopify.com/article.png",
    altText: "Speaker",
    width: 800,
    height: 800,
  },
  blog: { handle: "news", title: "News" },
  readingMinutes: 3,
};

test("Article card preserves Studio identity and shows real publication/reading metadata", () => {
  let html = renderToStaticMarkup(
    createElement(
      ARTICLES_CONTEXT.Provider,
      { value: { layout: "grid", showDate: true, showReadingTime: true } },
      createElement(ArticleItem, {
        loaderData: ARTICLE,
        "data-wv-id": "post",
        articleUrl: "/blogs/news/sound",
      }),
    ),
  );
  assert.match(html, /data-wv-id="post"/);
  assert.match(html, /href="\/blogs\/news\/sound"/);
  assert.match(html, /Nov 19, 2026/);
  assert.match(html, /3 min read/);
  assert.doesNotMatch(html, /loaderData=|articleUrl=|Read More/);
});

test("Featured article uses summary/read-more controls and hides grid metadata", () => {
  let html = renderToStaticMarkup(
    createElement(
      ARTICLES_CONTEXT.Provider,
      {
        value: {
          layout: "featured",
          showExcerpt: true,
          readMoreLabel: "Explore",
        },
      },
      createElement(ArticleItem, { loaderData: ARTICLE }),
    ),
  );
  assert.match(html, /Listen more closely/);
  assert.match(html, /Explore/);
  assert.doesNotMatch(html, /min read|Nov 19/);
  assert.match(
    renderToStaticMarkup(
      createElement(ArticleItem, { "data-wv-id": "empty", loaderData: null }),
    ),
    /data-wv-id="empty"[^>]*hidden/,
  );
});

test("Weaverse Articles passes settings and loader data to authored article children", async () => {
  let { WeaversePage } = await import("../src/lib/weaverse/page");
  let html = renderToStaticMarkup(
    createElement(
      AppRouterContext.Provider,
      {
        value: {
          back() {},
          forward() {},
          refresh() {},
          push() {},
          replace() {},
          prefetch() {},
          bfcacheId: "test",
        },
      },
      createElement(WeaversePage, {
        projectId: "articles-test",
        data: {
          page: {
            id: "page",
            rootId: "articles",
            items: [
              {
                id: "articles",
                type: "articles",
                children: [{ id: "post" }],
                data: {
                  layout: "featured",
                  heading: "Journal",
                  showExcerpt: true,
                  readMoreLabel: "Explore",
                },
              },
              {
                id: "post",
                type: "article-item",
                data: {},
                loaderData: ARTICLE,
              },
            ],
          },
        },
      }),
    ),
  );
  assert.match(html, /data-wv-id="articles"/);
  assert.match(html, /data-wv-id="post"/);
  assert.match(html, /Journal/);
  assert.match(html, /Listen more closely/);
});

test("Articles only renders a configured view-all destination", () => {
  let html = renderToStaticMarkup(
    createElement(Articles, {
      layout: "grid",
      heading: "Journal",
      showViewAll: true,
      viewAllLabel: "View all",
      viewAllUrl: "/blogs/news",
    }),
  );
  assert.match(html, /href="\/blogs\/news"/);
  assert.match(html, /Previous articles/);
});

test("Articles exposes the selected display count and omits navigation for at most two posts", () => {
  for (let layout of ["grid", "featured"] as const) {
    for (let articleLimit of [1, 2, 3, 4]) {
      let html = renderToStaticMarkup(
        createElement(Articles, { layout, articleLimit }),
      );
      assert.match(html, new RegExp(`data-articles-count="${articleLimit}"`));
      assert.equal(
        html.includes("Previous articles"),
        layout === "grid" && articleLimit > 2,
      );
      assert.doesNotMatch(html, /articleLimit=/);
    }
  }
});

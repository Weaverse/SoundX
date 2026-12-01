import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import type { WeaverseNextLoaderData } from "@weaverse/hydrogen/next";
import { AppRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Articles from "../src/sections/articles";
import ArticleItem, {
  type ArticleData,
} from "../src/sections/articles/article-item";
import { ARTICLES_CONTEXT } from "../src/sections/articles/context";
import {
  ARTICLE_EXAMPLES,
  articleItemSchema,
  articlesItemSchema,
  schema,
} from "../src/sections/articles/schema";

const ARTICLE: ArticleData = {
  id: "article-1",
  handle: "sound",
  title: "A guide to sound",
  excerpt: "Listen more closely.",
  publishedAt: "2026-11-19T08:00:00Z",
  href: "https://soundx.example/blogs/news/sound",
  image: {
    url: "https://cdn.shopify.com/article.png",
    altText: "Speaker",
    width: 800,
    height: 800,
  },
  blog: { handle: "news", title: "News" },
  readingMinutes: 3,
};

test("Shopify article destinations render safely in Grid and Featured", () => {
  execFileSync(process.execPath, [
    fileURLToPath(
      new URL("./fixtures/article-destinations.mjs", import.meta.url),
    ),
  ]);
});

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
  assert.match(html, /href="https:\/\/soundx\.example\/blogs\/news\/sound"/);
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

async function renderArticles(data: WeaverseNextLoaderData) {
  let { WeaversePage } = await import("../src/lib/weaverse/page");
  return renderToStaticMarkup(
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
        data,
      }),
    ),
  );
}

test("Weaverse Articles passes legacy settings and loader data to saved children", async () => {
  let html = await renderArticles({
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
            headingLevel: "h5",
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
  });
  assert.match(html, /data-wv-id="articles"/);
  assert.match(html, /data-wv-id="post"/);
  assert.match(html, /<h5[^>]*text-heading-h5[^>]*>Journal<\/h5>/);
  assert.match(html, /Listen more closely/);
});

test("Flat Articles blocks keep their identities and only valid articles fill the list", async () => {
  let blockItems = [
    { id: "blank", type: "articles--item", data: {} },
    {
      id: "view",
      type: "articles--view-all",
      data: { label: "Browse posts", url: "/blogs/news" },
    },
    {
      id: "heading",
      type: "articles--heading",
      data: { content: "Journal" },
    },
    { id: "post", type: "article-item", data: {}, loaderData: ARTICLE },
  ];
  let data = {
    useContentBlocks: true,
    layout: "featured",
    heading: "Old heading",
    viewAllLabel: "Old link",
    viewAllUrl: "/blogs/old",
    showViewAll: true,
    articleTitleHeadingLevel: "h4",
  };
  let section = {
    id: "articles",
    type: "articles",
    data,
    children: blockItems.map(({ id }) => ({ id })),
  };
  let page = {
    id: "page",
    rootId: "articles",
    items: [section, ...blockItems],
  };
  let html = await renderArticles({ page });
  let [header, list] = html.split("</header>");
  assert.match(header, /<h2[^>]*data-wv-id="heading"[^>]*>Journal<\/h2>/);
  assert.equal(header.match(/href="\/blogs\/news"/g)?.length, 1);
  assert.match(header, /data-wv-id="view"/);
  assert.doesNotMatch(list, /Browse posts|data-wv-id="heading"/);
  assert.match(list, /data-wv-id="blank"[^>]*hidden/);
  assert.equal(list.match(/data-article-ready=""/g)?.length, 1);
  assert.match(
    list,
    /<h4[^>]*text-heading-h4 font-heading[^>]*>A guide to sound<\/h4>/,
  );
  assert.doesNotMatch(
    list,
    /soundx-article-title-default|soundx-article-overlay/,
  );
  assert.doesNotMatch(html, /Old heading|Old link|\/blogs\/old/);

  data.showViewAll = false;
  assert.doesNotMatch(await renderArticles({ page }), /Browse posts/);
  section.children = [];
  assert.doesNotMatch(
    await renderArticles({ page }),
    /Journal|Old heading|A guide to sound/,
  );
});

test("Grid overlay adds no link or tab stop and blank metadata color uses the default", () => {
  let html = renderToStaticMarkup(
    createElement(
      Articles,
      { layout: "grid", metadataColor: "", readMoreLabel: "Explore" },
      createElement(ArticleItem, { loaderData: ARTICLE }),
    ),
  );
  assert.match(html, /--articles-metadata-color:#6B7280/);
  assert.match(html, /soundx-article-image.*soundx-article-overlay.*Explore/);
  assert.equal(html.match(/<a\b/g)?.length, 1);
  assert.doesNotMatch(html, /tabindex|<button[^>]*>Explore/i);
});

test("Articles preset uses flat blanks and previews distinct examples only in editor modes", async () => {
  assert.equal(schema.presets?.useContentBlocks, true);
  assert.equal(articleItemSchema.enabled, false);
  assert.equal(schema.childTypes?.includes("article-item"), false);
  let [heading, viewAll, ...items] = schema.presets?.children ?? [];
  assert.deepEqual(heading, { type: "articles--heading", content: "Articles" });
  assert.deepEqual(viewAll, {
    type: "articles--view-all",
    label: "View all articles",
    url: "",
  });
  assert.deepEqual(
    items,
    [0, 1, 2, 3].map((previewIndex) => ({
      type: articlesItemSchema.type,
      articleUrl: "",
      previewIndex,
    })),
  );
  let children = [heading, viewAll, ...items].map(
    ({ type, ...data }, index) => ({
      id: `block-${index}`,
      type,
      data,
    }),
  );
  children.push({
    id: "failed",
    type: "articles--item",
    data: { articleUrl: "/blogs/news/missing", previewIndex: 0 },
  });
  let page = {
    id: "weaverse-preview-page",
    rootId: "articles",
    items: [
      {
        id: "articles",
        type: "articles",
        children: children.map(({ id }) => ({ id })),
        data: { useContentBlocks: true, showViewAll: true },
      },
      ...children,
    ],
  };
  for (let configs of [{ isDesignMode: true }, { isPreviewMode: true }]) {
    let html = await renderArticles({ page, configs });
    for (let example of ARTICLE_EXAMPLES.grid) {
      assert.ok(html.includes(example.title));
    }
    assert.equal(html.match(/data-article-ready=""/g)?.length, 4);
    assert.match(
      html,
      /<span[^>]*data-wv-id="block-1"[^>]*>View all articles<\/span>/,
    );
    assert.match(html, /data-wv-id="failed"[^>]*hidden/);
  }
  let storefront = await renderArticles({ page });
  assert.doesNotMatch(storefront, /View all articles|data-article-ready/);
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

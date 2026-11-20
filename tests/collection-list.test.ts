import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import CollectionList from "../src/sections/collection-list";
import CollectionItem from "../src/sections/collection-list/collection-item";

test("Collection List renders authored blocks in order and keeps their Studio identity", () => {
  let item = {
    title: "Speakers",
    href: "https://shop.example/collections/speakers",
    imageUrl: "https://shop.example/collection.png",
    productCount: 24,
  };
  let html = renderToStaticMarkup(
    createElement(
      CollectionList,
      {
        layout: "image-cards",
        enableDesktopZoom: false,
        "data-wv-id": "section",
      },
      createElement(CollectionItem, {
        "data-wv-id": "empty",
      }),
      createElement(CollectionItem, {
        "data-wv-id": "speakers",
        loaderData: item,
      }),
    ),
  );
  assert.match(html, /<section[^>]*data-wv-id="section"/);
  assert.match(
    html,
    /<li[^>]*data-wv-id="empty"[^>]*hidden.*<li[^>]*data-wv-id="speakers"/,
  );
  assert.match(html, /href="https:\/\/shop.example\/collections\/speakers"/);
  assert.match(html, /src="https:\/\/shop.example\/collection.png"/);
  assert.doesNotMatch(html, /data-collection-zoom|\(24\)/);
});

test("Hover preview shows collections that have no Online Store URL", () => {
  let html = renderToStaticMarkup(
    createElement(
      CollectionList,
      { layout: "hover-preview" },
      createElement(CollectionItem, {
        loaderData: { title: "Headphones", productCount: 8 },
      }),
    ),
  );

  assert.match(html, /data-collection-ready/);
  assert.match(html, /Headphones/);
  assert.match(html, /\(8\)/);
  assert.doesNotMatch(html, /href=/);
});

test("Scrolling collections reuse loader data without duplicating Studio identities", async () => {
  let { AppRouterContext } = await import(
    "next/dist/shared/lib/app-router-context.shared-runtime"
  );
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
        projectId: "marquee-test",
        data: {
          page: {
            id: "marquee-page",
            rootId: "collections",
            items: [
              {
                id: "collections",
                type: "collection-list",
                children: [{ id: "speakers" }, { id: "empty" }],
                data: {
                  layout: "scrolling-collections",
                  heading: "Hidden heading",
                },
              },
              {
                id: "speakers",
                type: "collection-list-item",
                data: { image: { url: "https://shop.example/custom.png" } },
                loaderData: {
                  title: "Speakers",
                  href: "/collections/speakers",
                  productCount: 43,
                  imageUrl: "https://shop.example/collection.png",
                },
              },
              {
                id: "empty",
                type: "collection-list-item",
                data: {},
                loaderData: null,
              },
            ],
          },
        },
      }),
    ),
  );
  assert.equal((html.match(/data-wv-id="speakers"/g) ?? []).length, 1);
  assert.equal((html.match(/class="soundx-marquee-row"/g) ?? []).length, 4);
  assert.equal(
    (html.match(/href="\/collections\/speakers"/g) ?? []).length,
    12,
  );
  assert.match(html, /\(43\)/);
  assert.match(html, /aria-hidden="true".*tabindex="-1"/);
  assert.doesNotMatch(
    html,
    /Hidden heading|soundx-collection-title-active|<img/,
  );
});

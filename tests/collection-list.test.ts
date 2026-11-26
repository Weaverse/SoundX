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
  assert.match(html, /<img[^>]*object-position:center center/);
  assert.match(
    html,
    /<a [^>]*><span[^>]*><img[^>]*\/><\/span><span[^>]*>.*Speakers.*<\/a>/,
  );
  assert.doesNotMatch(html, /data-collection-zoom|\(24\)/);
});

test("Image cards keep the crop and below-image title in a single link", () => {
  let html = renderToStaticMarkup(
    createElement(
      CollectionList,
      { layout: "image-cards" },
      createElement(CollectionItem, {
        titlePlacement: "below-image",
        imagePosition: "top right",
        showProductCount: true,
        loaderData: {
          title: "Headphones",
          href: "/collections/headphones",
          imageUrl: "/headphones.png",
          productCount: 8,
        },
      }),
    ),
  );
  let links = html.match(/<a\b[^>]*>.*?<\/a>/g) ?? [];
  assert.equal(links.length, 1);
  assert.match(links[0], /href="\/collections\/headphones"/);
  assert.match(
    links[0],
    /<img[^>]*object-position:top right[^>]*\/><\/span><\/span>.*Headphones/,
  );
  assert.doesNotMatch(html, /\(8\)/);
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
                children: [
                  { id: "speakers" },
                  { id: "headphones" },
                  { id: "empty" },
                ],
                data: {
                  layout: "scrolling-collections",
                  heading: "Hidden heading",
                },
              },
              {
                id: "speakers",
                type: "collection-list-item",
                data: {
                  image: { url: "https://shop.example/custom.png" },
                  imagePosition: "bottom left",
                  showProductCount: false,
                },
                loaderData: {
                  title: "Speakers",
                  href: "/collections/speakers",
                  productCount: 43,
                  imageUrl: "https://shop.example/collection.png",
                },
              },
              {
                id: "headphones",
                type: "collection-list-item",
                data: { imagePosition: "top right" },
                loaderData: {
                  title: "Headphones",
                  href: "/collections/headphones",
                  productCount: 0,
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
  for (let [id, title, count] of [
    ["speakers", "Speakers", false],
    ["headphones", "Headphones", true],
  ] as const) {
    assert.equal(
      (html.match(new RegExp(`data-wv-id="${id}"`, "g")) ?? []).length,
      1,
    );
    let links =
      html.match(
        new RegExp(`<a [^>]*href="/collections/${id}"[^>]*>.*?</a>`, "g"),
      ) ?? [];
    assert.equal(links.length, 12);
    assert.equal(
      links.filter((link) => link.includes('tabindex="-1"')).length,
      11,
    );
    for (let link of links) {
      assert.ok(link.includes(title));
      assert.equal(link.includes("(0)"), count);
      assert.doesNotMatch(link, /\(43\)/);
    }
  }
  assert.equal((html.match(/class="soundx-marquee-row"/g) ?? []).length, 4);
  assert.match(html, /aria-hidden="true".*tabindex="-1"/);
  assert.doesNotMatch(
    html,
    /Hidden heading|soundx-collection-title-active|<img/,
  );
});

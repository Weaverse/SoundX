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

import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Comparison from "../src/sections/comparison";
import ComparisonProduct from "../src/sections/comparison/comparison-product";
import ComparisonRow from "../src/sections/comparison/comparison-row";
import { COMPARISON_CONTEXT } from "../src/sections/comparison/context";

test("Comparison keeps Studio block identities and aligns missing specification cells", () => {
  let html = renderToStaticMarkup(
    createElement(COMPARISON_CONTEXT.Provider, {
      value: {
        rows: [
          {
            id: "driver",
            label: "Driver",
            source: "metafield",
            namespace: "info",
            key: "driver",
          },
          {
            id: "weight",
            label: "Weight",
            source: "metafield",
            namespace: "info",
            key: "weight",
          },
        ],
        productIds: ["product"],
        cards: false,
      },
      // biome-ignore lint/correctness/noChildrenProp: Provider children are supplied through createElement in this non-JSX test.
      children: [
        createElement(ComparisonRow, {
          key: "row",
          "data-wv-id": "driver",
          label: "Driver",
        }),
        createElement(ComparisonProduct, {
          key: "product",
          "data-wv-id": "product",
          loaderData: null,
        }),
      ],
    }),
  );
  assert.match(html, /data-wv-id="driver"[^>]*grid-column:1;grid-row:3/);
  assert.match(
    html,
    /data-wv-id="product"[^>]*grid-column:1;grid-row:1 \/ span 4/,
  );
  assert.match(html, /<dt class="sr-only">Driver<\/dt><dd>—<\/dd>/);
  assert.match(html, /<dt class="sr-only">Weight<\/dt><dd>—<\/dd>/);
  assert.doesNotMatch(html, /loaderData=/);
});

test("Comparison renders the shared collection button in both layouts", () => {
  for (let layout of ["spec-table", "product-cards"] as const) {
    let html = renderToStaticMarkup(
      createElement(Comparison, {
        layout,
        buttonLabel: "Compare all audio",
        loaderData: { collectionHref: "/collections/audio" },
      }),
    );
    assert.match(
      html,
      /<a[^>]*href="\/collections\/audio"[^>]*>Compare all audio<\/a>/,
    );
    assert.match(html, /rounded-button/);
    let unselected = renderToStaticMarkup(
      createElement(Comparison, {
        layout,
        buttonLabel: "Compare all audio",
      }),
    );
    assert.match(
      unselected,
      /<button[^>]*disabled=""[^>]*>Compare all audio<\/button>/,
    );
  }
});

test("Comparison titles link to products in both layouts without View buttons", () => {
  let product = {
    id: "product",
    handle: "audio",
    title: "Audio",
    href: "/products/audio",
    image: { url: "/default.png", altText: "Audio", width: 160, height: 160 },
    price: "$10.00",
    metafields: [],
    colors: [
      {
        label: "Black",
        color: "#000000",
        image: undefined,
        variantImage: { url: "/black.png", altText: "Black" },
      },
    ],
  };
  for (let cards of [true, false]) {
    let html = renderToStaticMarkup(
      createElement(
        COMPARISON_CONTEXT.Provider,
        {
          value: {
            rows: [{ id: "colors", label: "Colors", source: "colors" }],
            productIds: ["product"],
            cards,
          },
        },
        createElement(ComparisonProduct, {
          "data-wv-id": "product",
          loaderData: product,
        }),
      ),
    );
    assert.match(html, /href="\/products\/audio"[^>]*>Audio<\/a>/);
    assert.doesNotMatch(html, />View<\/a>/);
    assert.match(html, /aria-label="Black" aria-pressed="true"/);
    assert.match(html, /src="\/black.png"/);
  }
});

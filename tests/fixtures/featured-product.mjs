import assert from "node:assert/strict";
import { mock } from "bun:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { FeaturedProductShopNow } from "../../src/sections/featured-product/blocks.tsx";
import { FeaturedProductSpecifications } from "../../src/sections/featured-product/specifications.tsx";

function page(nodes, endCursor = null, hasNextPage = false) {
  return {
    type: "list.metaobject_reference",
    references: { nodes, pageInfo: { hasNextPage, endCursor } },
  };
}

function group(id, title, groupItems) {
  return {
    __typename: "Metaobject",
    type: "soundx_spec_group",
    id,
    groupTitle: { value: title },
    groupItems,
  };
}

function item(id, label, value) {
  return {
    __typename: "Metaobject",
    type: "soundx_spec_item",
    id,
    itemKey: { value: id },
    itemLabel: { value: label },
    itemValue: { value },
  };
}

let calls = [];
let failure;
let audio = group(
  "audio",
  " Audio ",
  page(
    [
      item("driver", "Driver", " 38 mm "),
      item("blank", "Blank", " "),
      { __typename: "Product" },
    ],
    "item-next",
    true,
  ),
);
let power = group("power", "Power", page([item("input", "Input", "USB-C")]));
let fit = group("fit", "Fit", page([item("style", "Style", "Over-ear")]));

mock.module("server-only", () => ({}));
mock.module("../../src/lib/storefront/reviews/judge-me.ts", () => ({
  readJudgeMeRating: () => {
    throw new Error("Expected the Shopify rating");
  },
}));
mock.module("../../src/lib/storefront/shopify/client.ts", () => ({
  createShopifyReadClient: () => ({
    graphql: async (query, { variables }) => {
      calls.push(variables);
      if (variables.groupId) {
        if (failure === "transport") throw new Error("mock transport failure");
        assert.deepEqual(variables, { groupId: "audio", after: "item-next" });
        return {
          data: {
            node: {
              ...audio,
              groupItems: page([item("range", "Range", "20 Hz")]),
            },
          },
        };
      }
      if (variables.after) {
        assert.deepEqual(variables, { handle: "speaker", after: "group-next" });
        let specifications =
          failure === "repeated-cursor"
            ? page([power], "group-next", true)
            : page([power]);
        return { data: { product: { specifications } } };
      }
      assert.match(query, /onlineStoreUrl/);
      let { handle } = variables;
      let specifications = null;
      if (handle === "speaker") {
        specifications = page(
          [
            { __typename: "Product" },
            group("absent", "Absent references", {
              ...page([]),
              references: null,
            }),
            group("empty", "Empty group", page([])),
            { ...group("wrong", "Wrong definition", page([])), type: "other" },
            audio,
          ],
          failure === "missing-cursor" ? null : "group-next",
          true,
        );
      } else if (handle === "headphones") {
        specifications = page([fit]);
      }
      return {
        errors:
          failure === "specification-error"
            ? [{ path: ["product", "specifications", "references"] }]
            : undefined,
        data: {
          product: {
            id: handle,
            handle,
            title: handle,
            onlineStoreUrl: {
              speaker: "https://shop.example.com/products/speaker",
              headphones: "javascript:alert(1)",
              malformed: "https://[",
              relative: "/different",
              protocolRelative: "//shop.example.com/products/hidden",
            }[handle],
            featuredImage: null,
            images: { nodes: [] },
            priceRange: {
              minVariantPrice: { amount: "249.00", currencyCode: "USD" },
            },
            rating: { value: '{"value":"4.5","scale_max":"5"}' },
            ratingCount: { value: "12" },
            specifications,
          },
        },
      };
    },
  }),
}));

let { loadFeaturedProduct } = await import(
  "../../src/sections/featured-product/loader.ts"
);
let load = (handle) =>
  loadFeaturedProduct({
    data: { layout: "specifications", product: { handle } },
  });

let speaker = await load(" speaker ");
assert.equal(speaker.href, "https://shop.example.com/products/speaker");
let cta = (product) =>
  renderToStaticMarkup(
    createElement(FeaturedProductSpecifications, {
      product,
      shopNow: createElement(FeaturedProductShopNow, { label: "Shop Now" }),
    }),
  );
assert.match(
  cta(speaker),
  /href="https:\/\/shop\.example\.com\/products\/speaker"[^>]*>Shop Now<\/a>/,
);
assert.deepEqual(speaker.specifications, [
  {
    id: "audio",
    title: "Audio",
    items: [
      { id: "driver", key: "driver", label: "Driver", value: "38 mm" },
      { id: "range", key: "range", label: "Range", value: "20 Hz" },
    ],
  },
  {
    id: "power",
    title: "Power",
    items: [{ id: "input", key: "input", label: "Input", value: "USB-C" }],
  },
]);
assert.deepEqual(calls, [
  { handle: "speaker" },
  { handle: "speaker", after: "group-next" },
  { groupId: "audio", after: "item-next" },
]);
let headphones = await load("headphones");
assert.equal(headphones.specifications[0].title, "Fit");
assert.equal(headphones.href, undefined);
assert.doesNotMatch(cta(headphones), /<a[^>]*>Shop Now<\/a>/);
for (let handle of [
  "malformed",
  "relative",
  "protocolRelative",
  "space handle",
]) {
  assert.equal((await load(handle)).href, undefined);
}
assert.deepEqual((await load("missing")).specifications, []);

let warnings = [];
console.warn = (message) => warnings.push(message);
for (failure of [
  "missing-cursor",
  "repeated-cursor",
  "transport",
  "specification-error",
]) {
  let result = await load("speaker");
  assert.equal(result.title, "speaker");
  assert.equal(result.href, speaker.href);
  assert.deepEqual(result.specifications, []);
}
assert.equal(warnings.length, 4);

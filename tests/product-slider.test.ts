import assert from "node:assert/strict";
import { test } from "node:test";
import type {
  WeaverseNextComponentData,
  WeaverseNextLoaderData,
} from "@weaverse/hydrogen/next";
import { createWeaverseNextServerClient } from "@weaverse/hydrogen/next/server";
import { AppRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { WeaversePage } from "../src/lib/weaverse/page";
import { SECTION_SCHEMAS } from "../src/lib/weaverse/section-schemas";
import type { SliderProduct } from "../src/sections/product-slider/loader";
import { PRODUCT_SLIDER_TYPES } from "../src/sections/product-slider/schema";

async function preview() {
  let data = await createWeaverseNextServerClient({
    components: SECTION_SCHEMAS.map((schema) => ({
      schema,
      default: () => null,
    })),
    projectId: "slider-test",
    requestContext: {
      isPreviewMode: true,
      sectionType: PRODUCT_SLIDER_TYPES.root,
    },
    fetch: async () => {
      throw new Error("Section previews use the registered presets");
    },
  }).loadPage();
  assert.ok(data);
  return data;
}

function item(data: WeaverseNextLoaderData, type: string) {
  let block = data.page.items.find((entry) => entry.type === type);
  assert.ok(block, `Missing component ${type}`);
  return block;
}

function render(data: WeaverseNextLoaderData) {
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
      createElement(WeaversePage, { data, projectId: "slider-test" }),
    ),
  );
}

function identity(block: WeaverseNextComponentData) {
  return `data-wv-id="${block.id}" data-wv-type="${block.type}"`;
}

const FIRST: SliderProduct = {
  id: "1",
  title: "Studio Speaker",
  vendor: "Audio Company",
  onlineStoreUrl: "/products/studio-speaker",
  availableForSale: false,
  quantityAvailable: 0,
  featuredImage: null,
  formattedPrice: "$99.00",
  formattedCompareAtPrice: "$119.00",
  rating: { value: 4.5, count: 12 },
  colors: undefined,
  bestSeller: false,
};

test("SDK Section Preview materializes the nested banner and a selectable unconfigured card", async () => {
  let data = await preview();
  let root = item(data, PRODUCT_SLIDER_TYPES.root);
  let banner = item(data, PRODUCT_SLIDER_TYPES.banner);
  let eyebrow = item(data, PRODUCT_SLIDER_TYPES.eyebrow);
  let heading = item(data, PRODUCT_SLIDER_TYPES.heading);
  let product = item(data, PRODUCT_SLIDER_TYPES.product);
  assert.deepEqual(root.children, [{ id: banner.id }, { id: product.id }]);
  assert.deepEqual(banner.children, [{ id: eyebrow.id }, { id: heading.id }]);
  assert.equal(product.data?.product, null);

  let html = render(data);
  for (let block of [root, banner, eyebrow, heading, product]) {
    assert.ok(html.includes(identity(block)));
  }
  assert.match(html, /NEW ARRIVALS<\/p>/);
  assert.match(html, /text-heading-h5 md:text-heading-h4[^>]*>Speakers<\/h2>/);
  assert.match(html, /--product-slider-overlay:0\.2/);
  assert.match(html, /\/sections\/image-with-text\/terrace-speaker\.png/);
  assert.match(html, /Portable Speaker<\/h3>/);
  assert.doesNotMatch(
    html,
    /soundx-product-slider-pagination|href="\/products\//,
  );

  data.configs = { ...data.configs, isPreviewMode: false, sectionType: "" };
  data.page.id = "saved-empty-slider";
  html = render(data);
  assert.ok(html.includes(identity(banner)));
  assert.doesNotMatch(html, /soundx-product-slider-panel|Portable Speaker/);

  data.configs.isDesignMode = true;
  html = render(data);
  assert.ok(html.includes(identity(product)));
  assert.match(html, /Portable Speaker/);

  product.data = { product: { handle: "unavailable-product" } };
  product.loaderData = null;
  html = render(data);
  assert.doesNotMatch(html, /soundx-product-slider-panel|Portable Speaker/);
  data.configs.isDesignMode = false;

  banner.children = [];
  root.children = [{ id: banner.id }];
  html = render(data);
  assert.ok(html.includes(identity(banner)));
  assert.doesNotMatch(html, /NEW ARRIVALS|Speakers<|Portable Speaker/);

  root.children = [];
  html = render(data);
  assert.ok(html.includes(identity(root)));
  assert.doesNotMatch(
    html,
    /soundx-product-slider-banner|soundx-product-slider-panel/,
  );
});

test("saved slider orders only loaded products and renders active block identity, configured styles and real card fields", async () => {
  let data = await preview();
  data.configs = { ...data.configs, isPreviewMode: false, sectionType: "" };
  data.page.id = "saved-loaded-slider";
  let root = item(data, PRODUCT_SLIDER_TYPES.root);
  let banner = item(data, PRODUCT_SLIDER_TYPES.banner);
  let blank = item(data, PRODUCT_SLIDER_TYPES.product);
  let first = { id: "first-slide", type: blank.type, loaderData: FIRST };
  let duplicate = {
    id: "duplicate-slide",
    type: blank.type,
    loaderData: { ...FIRST, title: "Bookshelf Speaker", bestSeller: true },
  };
  let invalid = {
    id: "invalid-slide",
    type: blank.type,
    data: { product: { handle: "deleted" } },
    loaderData: null,
  };
  data.page.items.push(first, duplicate, invalid);
  root.data = {
    productHeadingLevel: "h5",
    reviewCountColor: "#123456",
    availabilityColor: "#456789",
  };
  root.children = [banner, blank, invalid, first, duplicate].map(({ id }) => ({
    id,
  }));
  let html = render(data);
  assert.ok(html.includes(identity(first)));
  assert.match(html, /font-heading text-heading-h5[^>]*>Studio Speaker<\/h5>/);
  assert.match(html, /href="\/products\/studio-speaker"/);
  assert.match(html, /<del[^>]*>\$119\.00<\/del>/);
  assert.match(html, /color:#123456[^>]*>\(12\)/);
  assert.match(html, /color:#456789[^>]*>Out of stock/);
  assert.deepEqual(
    [
      ...html.matchAll(/aria-label="Select ([^"]+)" aria-pressed="([^"]+)"/g),
    ].map(([, title, active]) => [title, active]),
    [
      ["Studio Speaker", "true"],
      ["Bookshelf Speaker", "false"],
    ],
  );
  assert.doesNotMatch(
    html,
    /Best Seller|invalid-slide|Portable Speaker|Add to cart/,
  );

  root.children = [duplicate, banner, invalid, first].map(({ id }) => ({ id }));
  html = render(data);
  assert.ok(html.includes(identity(duplicate)));
  assert.ok(html.indexOf(identity(banner)) < html.indexOf(identity(duplicate)));
  assert.match(
    html,
    /aria-label="Select Bookshelf Speaker" aria-pressed="true"/,
  );
  assert.match(html, /Best Seller/);
});

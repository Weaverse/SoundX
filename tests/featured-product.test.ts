import assert from "node:assert/strict";
import { test } from "node:test";
import { AppRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { getVariantGallery } from "../src/sections/featured-product/variant-gallery";

async function renderSpecifications(authoredImage?: string) {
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
        projectId: "featured-product-test",
        data: {
          page: {
            id: "page",
            rootId: "hero",
            items: [
              {
                id: "hero",
                type: "featured-product",
                data: { layout: "specifications", shopNowLabel: "Shop Now" },
                loaderData: {
                  layout: "specifications",
                  id: "p1",
                  handle: "speaker",
                  title: "Speaker",
                  formattedPrice: "$249.00",
                  href: "/products/speaker",
                  images: [{ url: "/shopify-speaker.jpg", altText: "Speaker" }],
                  rating: { value: 4.5, count: 12 },
                },
                children: [{ id: "group" }, { id: "photo" }],
              },
              {
                id: "group",
                type: "featured-product-spec-group",
                data: { heading: "Audio" },
                children: [{ id: "row" }],
              },
              {
                id: "row",
                type: "featured-product-spec-row",
                data: { label: "Driver", value: "40 mm" },
              },
              {
                id: "photo",
                type: "featured-product-image",
                data: { image: authoredImage ? { url: authoredImage } : null },
              },
            ],
          },
        },
      }),
    ),
  );
  return html;
}

test("Featured Product places authored images and nested specifications in their respective regions", async () => {
  let html = await renderSpecifications("/speaker.jpg");
  assert.match(html, /data-wv-id="photo"[^>]*data-gallery-image/);
  assert.match(html, /<h3>Speaker<\/h3>/);
  assert.match(html, /href="\/products\/speaker"/);
  assert.match(html, /data-wv-id="group".*<dt>Driver<\/dt><dd>40 mm<\/dd>/);
  assert.match(html, /4.5\/5/);
});

test("Featured Product renders Shopify gallery images when the Studio image is unset", async () => {
  let html = await renderSpecifications();
  assert.match(
    html,
    /data-gallery-fallback=""[^>]*>.*src="\/shopify-speaker.jpg"/,
  );
  assert.match(html, /data-wv-id="photo"[^>]*hidden/);
  assert.doesNotMatch(html, /soundx-featured-thumbnails/);
});

test("Featured Product keeps Pearl images even when its warranty variant points to Onyx", () => {
  let onyx = { url: "https://cdn.shopify.com/roam-onyx-angle-01.webp" };
  let pearl = { url: "https://cdn.shopify.com/roam-pearl-angle-01.webp" };
  let pearlSide = { url: "https://cdn.shopify.com/roam-pearl-angle-02.webp" };
  let entry = (value: string, image: { url: string }) => ({
    selectedOptions: [{ name: "Finish", value }],
    image,
  });
  let incorrect = entry("Pearl", onyx);
  let variants = [entry("Onyx", onyx), entry("Pearl", pearl), incorrect];
  assert.deepEqual(
    getVariantGallery([onyx, pearl, pearlSide], variants, incorrect),
    [pearl, pearlSide],
  );
});

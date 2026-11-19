import assert from "node:assert/strict";
import { test } from "node:test";
import { AppRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ImageHotspot from "../src/sections/image-hotspot";
import { IMAGE_HOTSPOT_CONTEXT } from "../src/sections/image-hotspot/context";
import ImageHotspotItem, {
  type HotspotProduct,
} from "../src/sections/image-hotspot/image-hotspot-item";
import { HotspotProductCard } from "../src/sections/image-hotspot/product";

const PRODUCT: HotspotProduct = {
  id: "product",
  title: "Speaker",
  vendor: "SOUNDX",
  onlineStoreUrl: "/products/speaker",
  availableForSale: true,
  quantityAvailable: 7,
  featuredImage: { url: "/speaker.png", altText: "Speaker" },
  images: [],
  formattedPrice: "$99.00",
  rating: undefined,
  sizes: undefined,
  colors: [],
};

test("Hotspot preserves Studio identity and independent coordinates without leaking loader settings", () => {
  let html = renderToStaticMarkup(
    createElement(
      IMAGE_HOTSPOT_CONTEXT.Provider,
      {
        value: { activeId: "point", select: () => {} },
      },
      createElement(ImageHotspotItem, {
        "data-wv-id": "point",
        positionX: 20,
        positionY: 80,
        mobilePositionX: 30,
        mobilePositionY: 60,
        loaderData: PRODUCT,
      }),
    ),
  );
  assert.match(html, /<button[^>]*data-wv-id="point"/);
  assert.match(html, /--hotspot-x:20%/);
  assert.match(html, /--hotspot-mobile-x:30%/);
  assert.match(html, /aria-pressed="true"/);
  assert.match(html, /aria-label="Select Speaker"/);
  assert.doesNotMatch(html, /loaderData=|positionX=/);
});

test("Hotspot disables an unconfigured item and bounds its coordinate values", () => {
  let html = renderToStaticMarkup(
    createElement(ImageHotspotItem, {
      "data-wv-id": "empty",
      positionX: 200,
      positionY: -20,
    }),
  );
  assert.match(html, /disabled=""/);
  assert.match(html, /--hotspot-x:100%/);
  assert.match(html, /--hotspot-y:0%/);
});

test("Hotspot layouts preserve the parent identity and use the mobile picture source", () => {
  for (let layout of ["image-only", "product-slider"] as const) {
    let image = {
      id: "image",
      url: "/desktop.png",
      previewSrc: "",
      altText: "Room",
      width: 1440,
      height: 900,
    };
    let html = renderToStaticMarkup(
      createElement(ImageHotspot, {
        "data-wv-id": "scene",
        layout,
        image,
        mobileImage: { ...image, url: "/mobile.png" },
      }),
    );
    assert.match(html, /<section[^>]*data-wv-id="scene"/);
    assert.match(html, /<source[^>]*srcSet="\/mobile.png"/);
    assert.match(
      html,
      /<picture style="position:absolute;inset:0;display:block"/,
    );
    assert.equal(
      html.includes("soundx-image-hotspot-panel"),
      layout === "product-slider",
    );
  }
});

test("Hotspot uses the shared product card and does not invent reviews or quick add", () => {
  let html = renderToStaticMarkup(
    createElement(HotspotProductCard, {
      product: PRODUCT,
      badgeLabel: "Featured",
    }),
  );
  assert.match(html, /href="\/products\/speaker"/);
  assert.match(html, /Featured/);
  assert.match(html, /In stock \(7 units\)/);
  assert.doesNotMatch(html, /\/5|Add to cart|Demo/);
});

test("Weaverse loaderData reaches the selected hotspot product panel during server rendering", async () => {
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
        projectId: "hotspot-test",
        data: {
          page: {
            id: "hotspot-page",
            rootId: "scene",
            items: [
              {
                id: "scene",
                type: "image-hotspot",
                children: [{ id: "point" }],
                data: {
                  layout: "product-slider",
                  showBadge: true,
                  badgeLabel: "Featured",
                },
              },
              {
                id: "point",
                type: "image-hotspot-item",
                data: {
                  positionX: 25,
                  positionY: 75,
                  mobilePositionX: 35,
                  mobilePositionY: 65,
                },
                loaderData: PRODUCT,
              },
            ],
          },
        },
      }),
    ),
  );
  assert.match(html, /data-wv-id="scene"/);
  assert.match(html, /data-wv-id="point"/);
  assert.match(html, /href="\/products\/speaker"/);
  assert.match(html, /Featured/);
  assert.match(html, /aria-pressed="true"/);
});

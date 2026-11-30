import assert from "node:assert/strict";
import { test } from "node:test";
import type { WeaverseNextLoaderData } from "@weaverse/hydrogen/next";
import { createWeaverseNextServerClient } from "@weaverse/hydrogen/next/server";
import { AppRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { WeaversePage } from "../src/lib/weaverse/page";
import { SECTION_SCHEMAS } from "../src/lib/weaverse/section-schemas";
import DiscoverBrands from "../src/sections/discover-brands";
import BrandLogo from "../src/sections/discover-brands/brand-logo";
import {
  DISCOVER_BRANDS_HEADING_TYPE,
  discoverBrandsHeadingSchema,
} from "../src/sections/discover-brands/schema";

async function preview() {
  let data = await createWeaverseNextServerClient({
    components: SECTION_SCHEMAS.map((schema) => ({
      schema,
      default: () => null,
    })),
    projectId: "discover-brands-test",
    requestContext: { isPreviewMode: true, sectionType: "discover-brands" },
    fetch: async () => {
      throw new Error("Section Preview should use the registered presets");
    },
  }).loadPage();
  assert.ok(data);
  let brands = data.page.items.find(({ type }) => type === "discover-brands");
  let heading = data.page.items.find(
    ({ type }) => type === DISCOVER_BRANDS_HEADING_TYPE,
  );
  let logos = data.page.items.filter(({ type }) => type === "brand-logo");
  assert.ok(brands);
  assert.ok(heading);
  return { data, brands, heading, logos };
}

function render(data: WeaverseNextLoaderData, sectionPreview = false) {
  let saved: WeaverseNextLoaderData = JSON.parse(JSON.stringify(data));
  saved.configs = {
    ...saved.configs,
    isDesignMode: true,
    isPreviewMode: sectionPreview,
  };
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
        data: saved,
        projectId: "discover-brands-test",
      }),
    ),
  );
}

function logoIds(html: string) {
  return Array.from(
    html.matchAll(/<li[^>]*data-wv-id="([^"]+)" data-wv-type="brand-logo"/g),
    ([, id]) => id,
  );
}

test("Discover the Brands preserves Studio identities and renders the selected logo", () => {
  let html = renderToStaticMarkup(
    createElement(
      DiscoverBrands,
      { heading: "Discover the Brands", "data-wv-id": "brands" },
      createElement(BrandLogo, {
        "data-wv-id": "logo-1",
        altText: "Nexus",
        logo: {
          id: "logo",
          url: "/brand/soundx-mark.svg",
          altText: "Original alt",
          width: 84,
          height: 40,
          previewSrc: "/brand/soundx-mark.svg",
        },
      }),
    ),
  );

  assert.match(html, /<section[^>]*data-wv-id="brands"/);
  assert.match(html, /<h2[^>]*text-\[#757575\][^>]*>Discover the Brands<\/h2>/);
  assert.match(html, /<ul[^>]*><li[^>]*data-wv-id="logo-1"/);
  assert.match(html, /<img[^>]*alt="Nexus"[^>]*src="\/brand\/soundx-mark.svg"/);
  assert.doesNotMatch(html, /Original alt|previewSrc/);
});

test("SDK Section Preview creates a singleton Heading followed by six original logo presets", async () => {
  let { data, brands, heading, logos } = await preview();
  assert.equal(discoverBrandsHeadingSchema.limit, 1);
  assert.equal(data.page.items.length, 9);
  assert.equal(brands.data?.useContentBlocks, true);
  assert.deepEqual(
    brands.children,
    [heading, ...logos].map(({ id }) => ({ id })),
  );
  assert.deepEqual(heading.data, {
    content: "Discover the Brands",
    textColor: "#757575",
  });
  assert.deepEqual(
    logos.map(({ data }) => data),
    [
      ["NORDEN", "norden", 144, 48],
      ["VECTRA", "vectra", 144, 64],
      ["MONOLITH", "monolith", 144, 64],
      ["QUANTA", "quanta", 126, 58],
      ["ARCLINE", "arcline", 144, 64],
      ["ELEMENT", "element", 144, 64],
    ].map(([altText, file, width, height]) => ({
      altText,
      logo: { url: `/sections/discover-brands/${file}.png`, width, height },
    })),
  );

  let html = render(data, true);
  assert.match(html, /<h2[^>]*text-center font-heading text-heading-h6[^>]*>/);
  assert.ok(html.includes(`data-wv-id="${heading.id}"`));
  assert.match(html, />Discover the Brands<\/h2><ul[^>]*><li\b/);
  let expectedIds = logos.map(({ id }) => id);
  assert.deepEqual(logoIds(html), expectedIds);
});

test("Serialized Discover Brands edits preserve block identity and never restore deleted content", async () => {
  let { data, brands, heading, logos } = await preview();
  let [norden] = logos;
  brands.data = { ...brands.data, heading: "Saved legacy heading" };
  heading.data = { content: "Our brands", textColor: "#123456" };
  norden.data = {
    ...norden.data,
    altText: "Edited Norden",
    hideOnMobile: true,
  };
  let reversed = logos.toReversed();
  let expectedIds = reversed.map(({ id }) => id);
  brands.children = [heading, ...reversed].map(({ id }) => ({ id }));

  let edited = render(data);
  assert.match(edited, /<h2[^>]*style="color:#123456">Our brands<\/h2>/);
  assert.ok(edited.includes(`data-wv-id="${heading.id}"`));
  assert.match(edited, /<li[^>]*max-md:hidden[^>]*>.*alt="Edited Norden"/);
  assert.deepEqual(logoIds(edited), expectedIds);

  heading.data = { ...heading.data, content: "" };
  assert.doesNotMatch(render(data), /<h2\b|Saved legacy heading/);

  brands.children = reversed.map(({ id }) => ({ id }));
  data.page.items = data.page.items.filter(({ id }) => id !== heading.id);
  let withoutHeading = render(data);
  assert.doesNotMatch(withoutHeading, /<h2\b|Saved legacy heading/);
  assert.deepEqual(logoIds(withoutHeading), expectedIds);

  heading.data = { ...heading.data, content: "Our brands" };
  data.page.items.push(heading);
  brands.childIds = [heading, ...reversed].map(({ id }) => id);
  brands.children = [];
  assert.doesNotMatch(render(data), /<h2\b|<ul\b|Saved legacy heading/);

  brands.children = [{ id: heading.id }];
  data.page.items = data.page.items.filter(({ type }) => type !== "brand-logo");
  let withoutLogos = render(data);
  assert.match(withoutLogos, /<h2[^>]*style="color:#123456">Our brands<\/h2>/);
  assert.doesNotMatch(withoutLogos, /<ul\b/);
});

test("Legacy Discover Brands sections retain custom and intentionally blank headings", async () => {
  let { data, brands, logos } = await preview();
  let expectedIds = logos.map(({ id }) => id);
  brands.children = logos.map(({ id }) => ({ id }));
  data.page.items = data.page.items.filter(
    ({ type }) => type !== DISCOVER_BRANDS_HEADING_TYPE,
  );
  for (let marker of [{}, { useContentBlocks: false }]) {
    brands.data = { ...marker, heading: "Legacy custom heading" };
    let custom = render(data);
    assert.match(
      custom,
      /<h2[^>]*text-\[#757575\][^>]*>Legacy custom heading<\/h2>/,
    );
    assert.deepEqual(logoIds(custom), expectedIds);

    brands.data = { ...marker, heading: "" };
    let blank = render(data);
    assert.doesNotMatch(blank, /<h2\b|Discover the Brands/);
    assert.deepEqual(logoIds(blank), expectedIds);
  }
});

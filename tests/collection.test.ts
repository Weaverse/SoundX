import assert from "node:assert/strict";
import { test } from "node:test";
import type { WeaverseNextLoaderData } from "@weaverse/hydrogen/next";
import { createWeaverseNextServerClient } from "@weaverse/hydrogen/next/server";
import { AppRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { WEAVERSE_COMPONENTS } from "../src/lib/weaverse/components";
import { WeaversePage } from "../src/lib/weaverse/page";
import Collection from "../src/sections/collection";

function renderCollectionPage(data: WeaverseNextLoaderData) {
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
      createElement(WeaversePage, { projectId: "collection-test", data }),
    ),
  );
}

function renderedTabs(html: string) {
  return Array.from(
    html.matchAll(/<button[^>]*\brole="tab"[^>]*>([^<]+)<\/button>/g),
    ([button, label]) => [label, button.includes('aria-selected="true"')],
  );
}

test("Collection preserves Studio identity and renders merchant-authored banner content", () => {
  let image = {
    id: "banner",
    altText: "",
    width: 698,
    height: 390,
    previewSrc: "",
  };

  let html = renderToStaticMarkup(
    createElement(Collection, {
      "data-wv-id": "collection-section",
      "data-wv-type": "collection",
      elementId: "featured",
      dataContext: { internal: true },
      bannerImage: { ...image, url: "https://example.com/desktop.jpg" },
      bannerMobileImage: { ...image, url: "https://example.com/mobile.jpg" },
      bannerHeading: "Featured audio",
      bannerButtonLabel: "Shop Collection",
      bannerButtonUrl: "/collections/audio",
    }),
  );

  assert.match(
    html,
    /<section[^>]*data-wv-id="collection-section"[^>]*id="featured"/,
  );
  assert.match(html, /<source[^>]*srcSet="https:\/\/example.com\/mobile.jpg"/);
  assert.match(html, /<img[^>]*src="https:\/\/example.com\/desktop.jpg"/);
  assert.match(html, /href="\/collections\/audio"[^>]*>Shop Collection/);
  assert.doesNotMatch(html, /dataContext|loaderData/);
});

test("Collection preview seeds four editable tabs without changing its initial banner layout", async () => {
  let client = createWeaverseNextServerClient({
    projectId: "collection-test",
    requestContext: { isPreviewMode: true, sectionType: "collection" },
    components: WEAVERSE_COMPONENTS,
  });
  let data = await client.loadPage();
  assert.ok(data);
  let section = data.page.items.find(({ type }) => type === "collection");
  assert.ok(section?.data);

  let banner = renderCollectionPage(data);
  assert.match(banner, /data-layout="banner-grid"/);
  assert.match(banner, /<h2[^>]*>Best sellers of the week<\/h2>/);
  assert.deepEqual(renderedTabs(banner), []);

  section.data.layout = "tabs";
  let tabs = renderCollectionPage(data);
  assert.match(tabs, /<h2[^>]*>New arrivals<\/h2>/);
  assert.deepEqual(renderedTabs(tabs), [
    ["Featured Products", true],
    ["Headphones", false],
    ["Cell Phones", false],
    ["Tablets", false],
  ]);
  let tabItems = data.page.items.filter(
    ({ type }) => type === "collection-tab",
  );
  assert.deepEqual(
    tabItems.map((item) => item.data?.collection),
    [null, null, null, null],
  );
  for (let { id } of tabItems) {
    assert.ok(tabs.includes(`data-wv-id="${id}"`));
  }
});

test("Switching Collection layouts keeps authored headings and reordered tabs", () => {
  let section = {
    id: "saved-section",
    type: "collection",
    data: {
      layout: "banner-grid",
      heading: "Handpicked sounds",
      collection: { handle: "speakers" },
    },
    children: [{ id: "saved-last" }, { id: "saved-first" }],
  };
  let data = {
    page: {
      id: "saved-collection",
      rootId: section.id,
      items: [
        section,
        {
          id: "saved-first",
          type: "collection-tab",
          data: { label: "Earbuds", collection: { handle: "earbuds" } },
        },
        {
          id: "saved-last",
          type: "collection-tab",
          data: { label: "On sale", collection: { handle: "clearance" } },
        },
      ],
    },
  };
  for (let layout of ["banner-grid", "tabs", "banner-grid", "tabs"]) {
    section.data.layout = layout;
    let html = renderCollectionPage(data);
    assert.match(html, /<h2[^>]*>Handpicked sounds<\/h2>/);
    assert.deepEqual(
      renderedTabs(html),
      layout === "tabs"
        ? [
            ["On sale", true],
            ["Earbuds", false],
          ]
        : [],
    );
  }

  section.data.heading = "";
  assert.doesNotMatch(renderCollectionPage(data), /<h2\b/);
});

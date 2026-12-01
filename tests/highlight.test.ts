import assert from "node:assert/strict";
import { test } from "node:test";
import type { WeaverseNextLoaderData } from "@weaverse/hydrogen/next";
import { createWeaverseNextServerClient } from "@weaverse/hydrogen/next/server";
import { AppRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { WeaversePage } from "../src/lib/weaverse/page";
import { SECTION_SCHEMAS } from "../src/lib/weaverse/section-schemas";

async function fixture() {
  let data = await createWeaverseNextServerClient({
    components: SECTION_SCHEMAS.map((schema) => ({
      schema,
      default: () => null,
    })),
    projectId: "highlight-test",
    requestContext: {
      searchParams: new URLSearchParams({
        isPreviewMode: "true",
        sectionType: "highlight",
      }),
    },
    fetch: async () => {
      throw new Error("Highlight preview should use local presets");
    },
  }).loadPage();
  assert.ok(data);
  let section = data.page.items.find(({ type }) => type === "highlight");
  assert.ok(section);
  let blocks = (section.children ?? []).map(({ id }) => {
    let block = data.page.items.find((item) => item.id === id);
    assert.ok(block);
    return block;
  });
  return { data, section, blocks };
}

function render(data: WeaverseNextLoaderData, preview = false) {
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
        projectId: "highlight-test",
        data: {
          ...data,
          page: {
            ...data.page,
            id: preview ? data.page.id : "saved-highlight-page",
          },
          configs: { ...data.configs, isPreviewMode: preview },
        },
      }),
    ),
  );
}

test("Highlight native preset renders independently authored blocks in order across layout changes", async () => {
  let { data, section, blocks } = await fixture();
  let [heading, label, ...cards] = blocks;
  let technology = cards.slice(0, 8);
  let benefits = cards.slice(8);
  assert.equal(section.data?.useContentBlocks, true);
  assert.equal(section.data?.layout, "technology-grid");
  assert.equal(heading.type, "highlight--heading");
  assert.equal(label.type, "highlight--label");
  assert.equal(heading.data?.headingLevel, "design-default");
  assert.ok(technology.every(({ type }) => type === "highlight-technology"));
  assert.ok(benefits.every(({ type }) => type === "highlight-benefit"));
  assert.deepEqual(
    technology.map(({ data }) => data?.logo),
    [
      "dolby-vision",
      "hdr10-plus",
      "heos",
      "8k",
      "8k",
      "heos",
      "hdr10-plus",
      "dolby-vision",
    ],
  );
  assert.deepEqual(
    benefits.map(({ data }) => data?.heading),
    ["Free Shipping", "1-Year Warranty", "Easy Returns", "24/7 Tech Support"],
  );
  assert.equal(new Set(blocks.map(({ id }) => id)).size, blocks.length);

  for (let layout of ["technology-grid", "benefit-cards"]) {
    section.data = { ...section.data, layout };
    let html = render(data, true);
    let layoutAttribute =
      layout === "benefit-cards" ? "benefits" : "technology";
    assert.ok(html.includes(`data-highlight-layout="${layoutAttribute}"`));
    assert.ok(html.includes(`<h2 data-wv-id="${heading.id}"`));
    assert.ok(html.includes(`<p data-wv-id="${label.id}"`));
    assert.match(
      html,
      /soundx-highlight-heading-default[^>]*>Our technologies<\/h2>/,
    );
    assert.match(html, /soundx-highlight-eyebrow[^>]*>Why Choose Us<\/p>/);
    let itemIds = [
      ...html.matchAll(/data-wv-id="([^"]+)"[^>]*data-highlight-item=/g),
    ];
    assert.deepEqual(
      itemIds.map(([, id]) => id),
      cards.map(({ id }) => id),
    );
  }
});

test("Highlight preserves legacy text and an explicit clear without restoring content or cards", async () => {
  let { data, section, blocks } = await fixture();
  let [heading, label, ...cards] = blocks;
  let benefits = cards.slice(8);
  section.children = benefits.map(({ id }) => ({ id }));
  section.data = {
    layout: "benefit-cards",
    heading: "Legacy title",
    eyebrow: "Legacy label",
  };
  let html = render(data);
  assert.match(html, />Legacy title<\/h2>/);
  assert.match(html, />Legacy label<\/p>/);
  assert.doesNotMatch(html, /data-highlight-item="technology"/);

  section.childIds = benefits.map(({ id }) => id);
  delete section.children;
  html = render(data);
  assert.match(html, /data-highlight-item="benefit"/);
  assert.doesNotMatch(html, /data-highlight-item="technology"/);

  section.data = { ...section.data, heading: "", eyebrow: "" };
  assert.doesNotMatch(
    render(data),
    /soundx-highlight-header|Our technologies|Why Choose Us/,
  );

  section.children = [
    { id: heading.id },
    { id: label.id },
    ...benefits.map(({ id }) => ({ id })),
  ];
  section.data = { ...section.data, useContentBlocks: true };
  heading.data = { ...heading.data, headingLevel: "h5" };
  html = render(data);
  assert.match(html, /<h5[^>]*text-heading-h5[^>]*>Our technologies<\/h5>/);
  assert.doesNotMatch(html, /soundx-highlight-heading-default/);
  assert.match(html, /Why Choose Us/);

  section.data = { ...section.data, useContentBlocks: false };
  assert.doesNotMatch(render(data), /Our technologies|Why Choose Us/);
  section.data = { ...section.data, useContentBlocks: true };
  section.childIds = section.children.map(({ id }) => id);
  section.children = [];
  assert.doesNotMatch(
    render(data),
    /Our technologies|Why Choose Us|data-highlight-item=/,
  );
});

function cardMarkup(html: string, id: string) {
  let start = html.indexOf(`<div data-wv-id="${id}"`);
  assert.ok(start >= 0);
  return html.slice(start, html.indexOf("</div>", start));
}

test("Highlight keeps legacy description edits and resolves two instances of the same logo independently", async () => {
  let { data, blocks } = await fixture();
  let first = blocks[2];
  let last = blocks[9];

  first.data = { ...first.data, description: "Legacy first tile" };
  last.data = {
    ...last.data,
    description: "Older last tile",
    dolbyVisionDescription: "Edited last tile",
  };
  let html = render(data);
  let firstCard = cardMarkup(html, first.id);
  let lastCard = cardMarkup(html, last.id);
  assert.match(firstCard, /Legacy first tile/);
  assert.match(lastCard, /Edited last tile/);
  assert.doesNotMatch(lastCard, /Older last tile/);
  let firstPanel = firstCard.match(/aria-controls="([^"]+)"/)?.[1];
  let lastPanel = lastCard.match(/aria-controls="([^"]+)"/)?.[1];
  assert.ok(firstPanel && lastPanel);
  assert.notEqual(firstPanel, lastPanel);

  first.data = { ...first.data, dolbyVisionDescription: "" };
  html = render(data);
  assert.doesNotMatch(
    cardMarkup(html, first.id),
    /<button|Legacy first tile|Enjoy Dolby/,
  );
  assert.match(cardMarkup(html, last.id), /Edited last tile/);

  first.data = { logo: "dolby-vision", description: "" };
  last.data = { logo: "dolby-vision" };
  html = render(data);
  assert.doesNotMatch(cardMarkup(html, first.id), /<button|Enjoy Dolby/);
  assert.match(
    cardMarkup(html, last.id),
    /Enjoy Dolby Vision content from a compatible source device and TV\./,
  );
});

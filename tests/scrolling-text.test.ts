import assert from "node:assert/strict";
import { test } from "node:test";
import type { WeaverseNextLoaderData } from "@weaverse/hydrogen/next";
import { createWeaverseNextServerClient } from "@weaverse/hydrogen/next/server";
import { AppRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { WeaversePage } from "../src/lib/weaverse/page";
import { SECTION_SCHEMAS } from "../src/lib/weaverse/section-schemas";

const PROJECT_ID = "scrolling-text-preview-test";

async function preview() {
  let data = await createWeaverseNextServerClient({
    components: SECTION_SCHEMAS.map((schema) => ({
      schema,
      default: () => null,
    })),
    projectId: PROJECT_ID,
    requestContext: { isPreviewMode: true, sectionType: "scrolling-text" },
    fetch: async () => {
      throw new Error("Scrolling Text section preview should use SDK presets");
    },
  }).loadPage();
  assert.ok(data);
  let section = data.page.items.find(({ type }) => type === "scrolling-text");
  assert.ok(section);
  let blocks = (section.children ?? []).map(({ id }) => {
    let block = data.page.items.find((item) => item.id === id);
    assert.ok(block);
    return block;
  });
  return { data, section, blocks };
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
      createElement(WeaversePage, { data, projectId: PROJECT_ID }),
    ),
  );
}

function renderedBlocks(html: string) {
  return Array.from(
    html.matchAll(
      /<(section|p|div)\b[^>]*\bdata-wv-id="([^"]+)"[^>]*\bdata-wv-type="scrolling-text(?:--[^"]+)?"/g,
    ),
    ([, tag, id]) => [tag, id],
  );
}

test("SDK Section Preview keeps the six flat Scrolling Text presets and their overrides", async () => {
  let { data, section, blocks } = await preview();
  let [phrase, ...items] = blocks;
  assert.equal(section.data?.layout, "m1");
  assert.equal(phrase.type, "scrolling-text--phrase");
  assert.equal(phrase.data?.content, "SOUND BEYOND SURROUND");
  assert.deepEqual(
    items.map(({ type }) => type),
    Array(5).fill("scrolling-text--icon-item"),
  );
  assert.ok(blocks.every((block) => block.children?.length === 0));
  assert.deepEqual(
    items.map(({ data }) => [
      data?.icon,
      data?.label,
      data?.shape,
      data?.iconBackground,
    ]),
    [
      ["volume", "SURROUND SOUND", "circle", "#D06F6F"],
      ["user-heart", "IMMERSIVE", "square", "#5D93DA"],
      ["dolby", "DOLBY ATMOS", "circle", "#E2C06B"],
      ["sitemap", "SURROUND SOUND", "square", "#6FD0A6"],
      ["search", "SURROUND SOUND", "circle", "#D06F6F"],
    ],
  );
  let html = render(data);
  assert.deepEqual(renderedBlocks(html), [
    ["section", section.id],
    ["p", phrase.id],
  ]);
  assert.match(html, /\/sections\/scrolling-text\/soundbar\.png/);
  assert.match(html, /\/sections\/scrolling-text\/portable-speaker\.png/);
  assert.match(html, />SOUND BEYOND SURROUND<\/p>/);

  section.data = { ...section.data, layout: "m3" };
  section.children = [items[4], phrase, items[1]].map(({ id }) => ({ id }));
  assert.deepEqual(renderedBlocks(render(data)), [
    ["section", section.id],
    ["div", items[4].id],
    ["div", items[1].id],
  ]);

  section.data = { ...section.data, layout: "m2" };
  assert.deepEqual(renderedBlocks(render(data)), [
    ["section", section.id],
    ["p", phrase.id],
  ]);
});

test("Cleared Scrolling Text content stays empty and remains selectable in the editor", async () => {
  let {
    data,
    section,
    blocks: [phrase],
  } = await preview();
  section.data = {
    ...section.data,
    backgroundImage: { url: "" },
    foregroundImage: { url: "" },
  };
  phrase.data = { ...phrase.data, content: "  " };
  let html = render(data);
  assert.deepEqual(renderedBlocks(html), [
    ["section", section.id],
    ["p", phrase.id],
  ]);
  assert.doesNotMatch(html, /SOUND BEYOND SURROUND|<img\b/);

  data.configs = { ...data.configs, isPreviewMode: false, isDesignMode: true };
  assert.deepEqual(renderedBlocks(render(data)), renderedBlocks(html));

  data.configs = { ...data.configs, isDesignMode: false };
  assert.deepEqual(renderedBlocks(render(data)), [["section", section.id]]);

  section.children = [];
  data.configs = { ...data.configs, isPreviewMode: true };
  assert.deepEqual(renderedBlocks(render(data)), [["section", section.id]]);
});

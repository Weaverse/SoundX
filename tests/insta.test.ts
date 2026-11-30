import assert from "node:assert/strict";
import { test } from "node:test";
import type { WeaverseNextLoaderData } from "@weaverse/hydrogen/next";
import { createWeaverseNextServerClient } from "@weaverse/hydrogen/next/server";
import { AppRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { WeaversePage } from "../src/lib/weaverse/page";
import { SECTION_SCHEMAS } from "../src/lib/weaverse/section-schemas";

const PROJECT_ID = "insta-preview-test";

async function preview() {
  let data = await createWeaverseNextServerClient({
    components: SECTION_SCHEMAS.map((schema) => ({
      schema,
      default: () => null,
    })),
    projectId: PROJECT_ID,
    requestContext: { isPreviewMode: true, sectionType: "insta" },
    fetch: async () => {
      throw new Error("Insta preview should use presets without fetching");
    },
  }).loadPage();
  assert.ok(data);
  let section = data.page.items.find(({ type }) => type === "insta");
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
      /<(\w+)\b[^>]*\bdata-wv-id="([^"]+)"[^>]*\bdata-wv-type="(insta(?:--[^"]+)?)"/g,
    ),
    ([, tag, id, type]) => ({ tag, id, type }),
  );
}

test("Insta preview preserves flat preset order, local assets and Studio identity", async () => {
  let { data, section, blocks } = await preview();
  assert.deepEqual(section.data, {
    verticalPadding: "design-default",
    instagramIconColor: "#6F4477",
  });
  assert.deepEqual(
    blocks.map(({ type }) => type),
    ["insta--heading", "insta--follow-link", ...Array(4).fill("insta--item")],
  );
  assert.deepEqual(
    blocks.slice(2).map(({ data }) => data?.image),
    [
      { url: "/sections/image-with-text/speaker.png" },
      { url: "/sections/articles/dolby-atmos.png" },
      { url: "/sections/content-grid/soundbar-light.png" },
      { url: "/sections/image-with-text/terrace-speaker.png" },
    ],
  );
  for (let { data } of blocks.slice(2)) {
    assert.ok(data?.alt);
    assert.equal(data?.url, "");
    assert.equal(data?.credit, "");
  }
  let html = render(data);
  assert.deepEqual(
    renderedBlocks(html),
    [section, ...blocks].map(({ id, type }, index) => ({
      id,
      type,
      tag: ["section", "h2", "span"][index] ?? "div",
    })),
  );
  assert.match(html, /text-heading-h4[^>]*>Customer experiences/);
  assert.doesNotMatch(html, /soundx-insta-credit/);
});

test("Insta hides cleared photos and blank links on storefront and keeps editor blocks selectable", async () => {
  let {
    data,
    section,
    blocks: [heading, follow, first, second, ...removed],
  } = await preview();
  section.children = [heading, follow, second, first].map(({ id }) => ({ id }));
  data.page.items = data.page.items.filter(
    ({ id }) => !removed.some((item) => item.id === id),
  );
  heading.data = { ...heading.data, headingLevel: "h5" };
  first.data = { ...first.data, image: { url: "" }, url: "/ignored" };
  second.data = {
    ...second.data,
    url: "/products/speaker",
    credit: " @listener ",
  };

  let html = render(data);
  assert.match(html, /Add a photo/);
  assert.match(html, /text-heading-h5[^>]*>Customer experiences/);
  assert.match(html, /@listener/);
  assert.doesNotMatch(html, /href="\/ignored"/);
  assert.deepEqual(
    renderedBlocks(html).map(({ tag, id }) => [tag, id]),
    [
      ["section", section.id],
      ["h5", heading.id],
      ["span", follow.id],
      ["a", second.id],
      ["div", first.id],
    ],
  );

  data.configs = { ...data.configs, isPreviewMode: false, isDesignMode: true };
  assert.deepEqual(renderedBlocks(render(data)), renderedBlocks(html));

  data.configs = { ...data.configs, isDesignMode: false };
  assert.deepEqual(
    renderedBlocks(render(data)).map(({ id }) => id),
    [section.id, heading.id, second.id],
  );
});

test("Insta names an otherwise unlabeled link while retaining decorative alt when unlinked", async () => {
  let { data, blocks } = await preview();
  let tile = blocks[2];
  tile.data = {
    image: { url: "/photo.jpg", altText: "Listener wearing headphones" },
    alt: " ",
    credit: " ",
    url: "https://www.instagram.com/p/example/",
  };
  assert.match(render(data), /alt="Listener wearing headphones"/);
  tile.data = { ...tile.data, image: { url: "/photo.jpg" } };
  assert.match(render(data), /aria-label="Open Instagram post"/);
  tile.data = { ...tile.data, url: "", alt: "" };
  let html = render(data);
  assert.doesNotMatch(html, /aria-label="Open Instagram post"/);
  assert.match(html, /alt=""[^>]*src="[^"]*%2Fphoto\.jpg/);
});

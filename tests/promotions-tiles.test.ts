import assert from "node:assert/strict";
import { test } from "node:test";
import type { WeaverseNextLoaderData } from "@weaverse/hydrogen/next";
import { createWeaverseNextServerClient } from "@weaverse/hydrogen/next/server";
import { AppRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { WEAVERSE_COMPONENTS } from "../src/lib/weaverse/components";
import { WeaversePage } from "../src/lib/weaverse/page";
import { SECTION_SCHEMAS } from "../src/lib/weaverse/section-schemas";
import PromotionsTiles from "../src/sections/promotions-tiles";

const TYPE = "promotions-tiles";
const PROJECT_ID = "promotions-tiles-test";
const DESCRIPTION =
  "Discover rich sound and easy connectivity for everyday listening.";

async function preview() {
  let data = await createWeaverseNextServerClient({
    components: SECTION_SCHEMAS.map((schema) => ({
      schema,
      default: () => null,
    })),
    projectId: PROJECT_ID,
    requestContext: { isPreviewMode: true, sectionType: TYPE },
    fetch: async () => {
      throw new Error("Tiles preview should use the SDK presets");
    },
  }).loadPage();
  assert.ok(data);
  let section = data.page.items.find(({ type }) => type === TYPE);
  assert.ok(section);
  let tiles = (section.children ?? []).map(({ id }) => {
    let tile = data.page.items.find((item) => item.id === id);
    assert.ok(tile);
    return tile;
  });
  return { data, section, tiles };
}

function render(
  data: WeaverseNextLoaderData,
  mode: "preview" | "studio" | "storefront",
) {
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
        data: {
          ...data,
          configs: {
            ...data.configs,
            isPreviewMode: mode === "preview",
            isDesignMode: mode === "studio",
          },
        },
        projectId: PROJECT_ID,
      }),
    ),
  );
}

function renderedIds(html: string) {
  return Array.from(
    html.matchAll(
      /\bdata-wv-id="([^"]+)"[^>]*\bdata-wv-type="promotions-tiles(?:--item)?"/g,
    ),
    ([, id]) => id,
  );
}

test("The hidden legacy Tiles type stays registered and previews its four tiles with inactive CTAs", async () => {
  let legacy = WEAVERSE_COMPONENTS.find(({ schema }) => schema.type === TYPE);
  assert.ok(legacy);
  assert.equal(legacy.default, PromotionsTiles);
  assert.equal(legacy.schema.enabled, false);
  assert.strictEqual(
    legacy.schema,
    SECTION_SCHEMAS.find(({ type }) => type === TYPE),
  );
  let { data, section, tiles } = await preview();
  assert.deepEqual(
    tiles.map(({ data }) => data?.heading),
    ["Speakers", "Soundbars", "TV Sets", "Accessories"],
  );
  assert.deepEqual(
    tiles.map(({ data }) => data?.image),
    [
      {
        url: "/sections/content-grid/speaker-light.png",
        width: 1672,
        height: 941,
      },
      { url: "/sections/accordion/headphones.png", width: 1254, height: 1254 },
      {
        url: "/sections/image-with-text/terrace-speaker.png",
        width: 1254,
        height: 1254,
      },
      {
        url: "/sections/image-with-text/speaker.png",
        width: 1254,
        height: 1254,
      },
    ],
  );
  for (let tile of tiles) {
    assert.equal(tile.children?.length ?? 0, 0);
    assert.equal(tile.data?.description, DESCRIPTION);
    assert.equal(tile.data?.imageAltText, "");
    assert.equal(tile.data?.imagePosition, "center center");
    assert.equal(tile.data?.headingColor, "#FFFFFF");
    assert.equal(tile.data?.descriptionColor, "#FFFFFF");
  }
  let html = render(data, "preview");
  assert.deepEqual(renderedIds(html), [
    section.id,
    ...tiles.map(({ id }) => id),
  ]);
  assert.match(html, /data-promotions-canvas="true"/);
  assert.equal(html.match(/<h2\b[^>]*text-heading-h4/g)?.length, 4);
  assert.equal(html.match(/<img\b[^>]*alt=""/g)?.length, 4);
  assert.equal(
    html.match(/<button\b[^>]*disabled=""[^>]*>View<\/button>/g)?.length,
    4,
  );
  assert.equal(
    render(data, "studio").match(
      /<button\b[^>]*aria-disabled="true"[^>]*>View<\/button>/g,
    )?.length,
    4,
  );
  assert.doesNotMatch(
    render(data, "storefront"),
    />View<\/|data-promotions-canvas/,
  );
});

test("saved tile ordering, cleared media and text, and usable CTA URLs survive SDK rendering", async () => {
  let {
    data,
    section,
    tiles: [speakers, soundbars, tv, accessories],
  } = await preview();
  section.children = [accessories, speakers, tv].map(({ id }) => ({ id }));
  accessories.data = {
    ...accessories.data,
    headingLevel: "h5",
    description: "",
    ctaUrl: "/collections/accessories",
  };
  delete accessories.data.image;
  speakers.data = {
    ...speakers.data,
    image: {
      ...(speakers.data?.image as object),
      altText: "Merchant library alt",
    },
    ctaUrl: "javascript:alert(1)",
  };
  tv.data = {
    heading: "",
    description: "",
    image: { url: "" },
    ctaLabel: "View",
    ctaUrl: "",
  };
  let html = render(data, "storefront");
  assert.deepEqual(renderedIds(html), [
    section.id,
    accessories.id,
    speakers.id,
  ]);
  assert.match(html, /<h5\b[^>]*text-heading-h5[^>]*>Accessories<\/h5>/);
  assert.equal(html.match(/<a\b/g)?.length, 1);
  assert.match(
    html,
    /<a\b[^>]*href="\/collections\/accessories"[^>]*>View<\/a>/,
  );
  assert.doesNotMatch(
    html,
    /javascript:|Merchant library alt|soundbars|Soundbars|terrace-speaker|image-with-text\/speaker\.png/,
  );
  assert.equal(html.match(/<img\b[^>]*alt=""/g)?.length, 1);
  assert.equal(html.split(DESCRIPTION).length, 2);
  assert.deepEqual(renderedIds(render(data, "studio")), [
    section.id,
    accessories.id,
    speakers.id,
    tv.id,
  ]);
  assert.ok(!renderedIds(html).includes(soundbars.id));

  section.childIds = [accessories.id, speakers.id, tv.id];
  delete section.children;
  assert.deepEqual(renderedIds(render(data, "studio")), [
    section.id,
    accessories.id,
    speakers.id,
    tv.id,
  ]);
  section.children = [];
  assert.deepEqual(renderedIds(render(data, "storefront")), []);
  assert.deepEqual(renderedIds(render(data, "preview")), [section.id]);
  assert.deepEqual(renderedIds(render(data, "studio")), [section.id]);
});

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
import { WEAVERSE_COMPONENTS } from "../src/lib/weaverse/components";
import { WeaversePage } from "../src/lib/weaverse/page";
import { SECTION_SCHEMAS } from "../src/lib/weaverse/section-schemas";
import ImageWithText, {
  ImageWithTextStory,
  schema,
} from "../src/sections/image-with-text";
import { applyImageWithTextPreviewPreset } from "../src/sections/image-with-text/preview";
import {
  IMAGE_WITH_TEXT_BLOCK_TYPES,
  imageWithTextStorySchema,
} from "../src/sections/image-with-text/schema";
import { PROMOTIONS_TILE_TYPE } from "../src/sections/promotions-tiles/schema";

test("Promotion exposes the layout selector and preserves Story setting conditions", () => {
  let inputs = schema.settings?.flatMap(({ inputs }) => inputs) ?? [];
  let layout = inputs.find(({ name }) => name === "layout");
  assert.equal(schema.title, "Promotion");
  assert.ok(layout?.type === "select");
  assert.equal(layout.defaultValue, "story");
  let configs = layout.configs;
  assert.ok(configs && "options" in configs);
  assert.deepEqual(configs.options, [
    { value: "tiles", label: "Tiles (Layout 1)" },
    { value: "story", label: "Story (Layout 2)" },
  ]);

  function visible(data: Record<string, unknown>) {
    return inputs
      .filter(({ condition }) => {
        if (!condition) return true;
        assert.equal(typeof condition, "function");
        return typeof condition === "function" && condition(data);
      })
      .map(({ name }) => name);
  }

  assert.deepEqual(visible({ layout: "tiles" }), ["layout"]);
  assert.deepEqual(visible({ layout: "tiles", useStoryBlocks: true }), [
    "layout",
  ]);
  assert.deepEqual(visible({ layout: "story" }), visible({}));
  assert.ok(visible({}).includes("heading"));
  assert.ok(!visible({ useStoryBlocks: true }).includes("heading"));
  assert.ok(visible({}).includes("width"));
  assert.ok(visible({}).includes("verticalPadding"));
  assert.ok(visible({}).includes("desktopRadius"));
  assert.ok(!visible({ enableDesktopRadius: false }).includes("desktopRadius"));
  assert.ok(visible({ enableMobileRadius: true }).includes("mobileRadius"));
  assert.ok(!visible({ enableMobileRadius: false }).includes("mobileRadius"));
});

test("Image with Text provides defaults for every Studio setting and renders the Figma preset", () => {
  for (let group of schema.settings ?? []) {
    for (let input of group.inputs) {
      assert.ok("defaultValue" in input);
    }
  }

  let html = renderToStaticMarkup(createElement(ImageWithText));
  assert.match(html, />FEATURED</);
  assert.match(
    html,
    />Transforms any room with the finely tuned stereo sound and rich bass\.</,
  );
  assert.match(html, /src="\/sections\/image-with-text\/terrace-speaker.png"/);
  assert.match(html, />Discover More</);
  assert.match(html, /href="\/collections\/new-arrivals"/);
  assert.match(html, /--image-with-text-desktop-radius:16px/);
  assert.match(html, /--image-with-text-mobile-radius:0px/);
});

test("Image with Text renders independently authored desktop story headings and Studio identities", () => {
  assert.deepEqual(schema.childTypes, [
    PROMOTIONS_TILE_TYPE,
    imageWithTextStorySchema.type,
  ]);
  let html = renderToStaticMarkup(
    createElement(
      ImageWithText,
      { heading: "Primary heading" },
      createElement(ImageWithTextStory, {
        key: "story-2",
        "data-wv-id": "story-2",
        heading: "Edited second heading",
      }),
      createElement(ImageWithTextStory, {
        key: "story-3",
        "data-wv-id": "story-3",
        heading: "Edited third heading",
      }),
    ),
  );

  assert.match(html, />Primary heading</);
  assert.match(html, /data-wv-id="story-2".*>Edited second heading</);
  assert.match(html, /data-wv-id="story-3".*>Edited third heading</);
});

async function preview() {
  let data = await createWeaverseNextServerClient({
    components: SECTION_SCHEMAS.map((schema) => ({
      schema,
      default: () => null,
    })),
    projectId: "image-with-text-test",
    requestContext: {
      searchParams: new URLSearchParams({
        isPreviewMode: "true",
        sectionType: schema.type,
      }),
    },
    fetch: async () => {
      throw new Error("Synthetic previews use the registered presets");
    },
  }).loadPage();
  assert.ok(data);
  let patched = applyImageWithTextPreviewPreset(data);
  assert.deepEqual(
    patched.page.items.map(({ id, type, children }) => ({
      id,
      type,
      children,
    })),
    data.page.items.map(({ id, type, children }) => ({ id, type, children })),
  );
  assert.strictEqual(
    applyImageWithTextPreviewPreset({
      ...data,
      page: { ...data.page, id: "real-studio-draft" },
    }).page.items,
    data.page.items,
  );
  return patched;
}

function childItems(
  data: WeaverseNextLoaderData,
  parent: WeaverseNextComponentData,
) {
  return (parent.children ?? []).map(({ id }) => {
    let item = data.page.items.find((candidate) => candidate.id === id);
    assert.ok(item, `Missing item ${id}`);
    return item;
  });
}

function renderSaved(data: WeaverseNextLoaderData, studio = false) {
  let saved: WeaverseNextLoaderData = JSON.parse(JSON.stringify(data));
  saved.page.id = "saved-image-with-text-page";
  saved.configs = {
    ...saved.configs,
    isPreviewMode: false,
    isDesignMode: studio,
    sectionType: "",
  };
  assert.strictEqual(applyImageWithTextPreviewPreset(saved), saved);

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
        projectId: "image-with-text-test",
      }),
    ),
  );
}

test("Image with Text materializes three distinct five-leaf Stories and reopens edited, reordered and deleted content", async () => {
  let data = await preview();
  let section = data.page.items.find(({ type }) => type === schema.type);
  assert.ok(section);
  let children = childItems(data, section);
  let [speakers, soundbars, tv, accessories, ...stories] = children;
  assert.deepEqual(
    children.map(({ type }) => type),
    [
      ...Array(4).fill(PROMOTIONS_TILE_TYPE),
      ...Array(3).fill(IMAGE_WITH_TEXT_BLOCK_TYPES.story),
    ],
  );
  assert.deepEqual(
    [speakers, soundbars, tv, accessories].map(({ data }) => data?.heading),
    ["Speakers", "Soundbars", "TV Sets", "Accessories"],
  );
  assert.equal(stories.length, 3);
  assert.equal(section.data?.layout, "tiles");
  assert.equal(section.data?.useStoryBlocks, true);

  let entry = WEAVERSE_COMPONENTS.find(
    (entry) => entry.schema.type === schema.type,
  );
  assert.equal(entry?.default, ImageWithText);
  let studioPresets = entry?.schema.presets?.children;
  assert.equal(studioPresets?.length, 7);
  assert.deepEqual(
    studioPresets?.slice(0, 4),
    children.slice(0, 4).map(({ data, type }) => ({ type, ...data })),
  );
  let html = renderSaved(data, true);
  assert.match(
    html,
    new RegExp(
      `<section data-wv-id="${section.id}" data-wv-type="image-with-text" class="soundx-promotions-tiles"`,
    ),
  );
  for (let tile of [speakers, soundbars, tv, accessories]) {
    assert.ok(html.includes(`data-wv-id="${tile.id}"`));
  }
  assert.doesNotMatch(html, /soundx-image-with-text-stor|Discover More/);

  section.data = { ...section.data, layout: "story" };
  let headings = [
    "Transforms any room with the finely tuned stereo sound and rich bass.",
    "Discover free music, original content, and thousands of live stations.",
    "With a tap in the app, tuning technology analyses the unique acoustics.",
  ];
  let images = [
    "/sections/image-with-text/terrace-speaker.png",
    "/sections/content-grid/soundbar-dark.png",
    "/sections/image-with-text/headphones-closeup.png",
  ];
  html = renderSaved(data, true);
  assert.doesNotMatch(html, /soundx-promotions-tiles|Soundbars|Accessories/);
  for (let [index, story] of stories.entries()) {
    assert.equal(story.type, IMAGE_WITH_TEXT_BLOCK_TYPES.story);
    let leaves = childItems(data, story);
    assert.deepEqual(
      leaves.map(({ type }) => type),
      [
        IMAGE_WITH_TEXT_BLOCK_TYPES.image,
        IMAGE_WITH_TEXT_BLOCK_TYPES.subheading,
        IMAGE_WITH_TEXT_BLOCK_TYPES.heading,
        IMAGE_WITH_TEXT_BLOCK_TYPES.paragraph,
        IMAGE_WITH_TEXT_BLOCK_TYPES.button,
      ],
    );
    let [image, subheading, heading, paragraph, button] = leaves;
    assert.equal(
      (image.data?.desktopImage as { url: string } | undefined)?.url,
      images[index],
    );
    assert.equal(subheading.data?.eyebrow, "FEATURED");
    assert.equal(heading.data?.heading, headings[index]);
    assert.equal(paragraph.data?.description, "");
    assert.deepEqual(button.data, {
      buttonLabel: "Discover More",
      buttonUrl: "/collections/new-arrivals",
    });
    assert.deepEqual(
      studioPresets?.[index + 4]?.children,
      leaves.map(({ data, type }) => ({ type, ...data })),
    );
    assert.ok(html.includes(`<p data-wv-id="${paragraph.id}"`));
    assert.ok(html.includes(`src="${images[index]}"`));
    assert.ok(html.includes(`>${headings[index]}</h2>`));
    for (let leaf of leaves) {
      assert.ok(
        html.includes(`data-wv-id="${leaf.id}" data-wv-type="${leaf.type}"`),
      );
    }

    image.data = {
      desktopImage: { url: `/edited-${index}.png` },
      mobileImage: { url: `/mobile-${index}.png` },
      imagePosition: "top right",
      imageAltText: `Edited alt ${index}`,
    };
    subheading.data = { eyebrow: `Edited caption ${index}` };
    heading.data = { heading: `Edited title ${index}` };
    paragraph.data = { description: `Edited paragraph ${index}` };
    button.data = {
      buttonLabel: `Edited CTA ${index}`,
      buttonUrl: `/collections/custom-${index}`,
    };
  }

  let [first, second, third] = stories;
  let deletedButton = childItems(data, second)[4];
  second.children = second.children?.filter(
    ({ id }) => id !== deletedButton.id,
  );
  section.children = [third, speakers, first, second].map(({ id }) => ({ id }));

  html = renderSaved(data);
  let rowOrder = [
    ...html.matchAll(
      /data-wv-id="([^"]+)" data-wv-type="image-with-text-story"/g,
    ),
  ].map(([, id]) => id);
  assert.deepEqual(rowOrder, [third.id, first.id, second.id]);
  for (let index of [0, 1, 2]) {
    assert.ok(html.includes(`src="/edited-${index}.png"`));
    assert.ok(html.toLowerCase().includes(`srcset="/mobile-${index}.png"`));
    assert.ok(html.includes(`alt="Edited alt ${index}"`));
    assert.ok(html.includes(`>Edited title ${index}</h2>`));
    assert.ok(html.includes(`>Edited caption ${index}</p>`));
    assert.ok(html.includes(`>Edited paragraph ${index}</p>`));
  }
  assert.match(html, /object-position:top right/);
  assert.match(html, /href="\/collections\/custom-0"/);
  assert.match(html, /href="\/collections\/custom-2"/);
  assert.doesNotMatch(
    html,
    /Edited CTA 1|Discover More|soundbar-dark|Speakers/,
  );

  section.data = { ...section.data, layout: "tiles" };
  section.children = [third, accessories, speakers, first, second].map(
    ({ id }) => ({ id }),
  );
  html = renderSaved(data);
  assert.deepEqual(
    [
      ...html.matchAll(
        /data-wv-id="([^"]+)" data-wv-type="promotions-tiles--item"/g,
      ),
    ].map(([, id]) => id),
    [accessories.id, speakers.id],
  );
  assert.doesNotMatch(html, /Edited|Discover More|soundx-image-with-text-stor/);

  section.data = { ...section.data, layout: "story" };
  third.childIds = third.children?.map(({ id }) => id);
  third.children = [];
  section.children = [{ id: third.id }];
  html = renderSaved(data, true);
  assert.ok(html.includes(`data-wv-id="${third.id}"`));
  assert.doesNotMatch(html, /Edited|FEATURED|Discover More|terrace-speaker/);

  section.childIds = [first.id, speakers.id];
  section.children = [];
  html = renderSaved(data, true);
  assert.ok(html.includes(`data-wv-id="${section.id}"`));
  assert.doesNotMatch(html, /soundx-image-with-text-row|terrace-speaker/);
  section.data = { ...section.data, layout: "tiles" };
  html = renderSaved(data, true);
  assert.ok(html.includes(`data-wv-id="${section.id}"`));
  assert.doesNotMatch(html, /soundx-promotions-tile\b|Speakers/);
});

test("Image with Text reopens legacy sections with flat settings, custom images and intentional blanks", async () => {
  let data = await preview();
  let section = data.page.items.find(({ type }) => type === schema.type);
  assert.ok(section);
  let [tile, , , , second, first] = childItems(data, section);
  section.data = {
    eyebrow: "",
    heading: "Legacy primary",
    description: "",
    desktopImage: { url: "/legacy-desktop.png" },
    mobileImage: { url: "/legacy-mobile.png" },
    buttonLabel: "Legacy CTA",
    buttonUrl: "/collections/legacy",
  };
  first.data = {
    eyebrow: "",
    heading: "",
    description: "",
    desktopImage: { url: "" },
    buttonLabel: "",
    buttonUrl: "",
  };
  second.data = {
    eyebrow: "",
    heading: "Legacy desktop story",
    description: "",
    desktopImage: { url: "/legacy-story.png" },
    buttonLabel: "Legacy story CTA",
    buttonUrl: "/collections/legacy-story",
  };
  first.children = [];
  second.children = [];
  section.childIds = [first.id, tile.id, second.id];
  delete section.children;

  let html = renderSaved(data);
  assert.ok(html.indexOf("Legacy primary") < html.indexOf(first.id));
  assert.ok(html.indexOf(first.id) < html.indexOf(second.id));
  assert.match(html, />Legacy desktop story</);
  assert.match(html, /src="\/legacy-desktop\.png"/);
  assert.match(html, /srcSet="\/legacy-mobile\.png"/i);
  assert.match(html, /src="\/legacy-story\.png"/);
  assert.match(html, /href="\/collections\/legacy"/);
  assert.match(html, /href="\/collections\/legacy-story"/);
  assert.doesNotMatch(
    html,
    /FEATURED|Discover More|terrace-speaker|soundbar-dark|Speakers/,
  );
});

test("Image with Text preserves Studio identity and applies independent responsive settings", () => {
  let html = renderToStaticMarkup(
    createElement(ImageWithText, {
      "data-wv-id": "speaker-story",
      "data-wv-type": "image-with-text",
      desktopImage: { url: "/desktop.png", altText: "Speaker" },
      mobileImage: { url: "/mobile.png" },
      enableDesktopRadius: false,
      desktopRadius: 32,
      enableMobileRadius: true,
      mobileRadius: 24,
      buttonUrl: "",
    }),
  );

  assert.match(html, /<section data-wv-id="speaker-story"/);
  assert.match(html, /--image-with-text-desktop-radius:0px/);
  assert.match(html, /--image-with-text-mobile-radius:24px/);
  assert.match(
    html,
    /<source media="\(width &lt; 768px\)" srcSet="\/mobile.png"/i,
  );
  assert.match(html, /<img[^>]*src="\/desktop.png"[^>]*alt="Speaker"/);
  assert.doesNotMatch(html, /<a\s/);
});

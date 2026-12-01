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
import { applyContentBlockPreviewPreset } from "../src/lib/weaverse/content-block-preview";
import { WeaversePage } from "../src/lib/weaverse/page";
import { SECTION_SCHEMAS } from "../src/lib/weaverse/section-schemas";

async function preview(sectionType: "accordion" | "slideshow") {
  let raw = await createWeaverseNextServerClient({
    components: SECTION_SCHEMAS.map((schema) => ({
      schema,
      default: () => null,
    })),
    projectId: "content-block-test",
    requestContext: {
      searchParams: new URLSearchParams({ isPreviewMode: "true", sectionType }),
    },
    fetch: async () => {
      throw new Error("Synthetic previews use registered presets");
    },
  }).loadPage();
  assert.ok(raw);
  let original = JSON.stringify(raw);
  let data = applyContentBlockPreviewPreset(raw);
  assert.equal(JSON.stringify(raw), original);
  let saved = { ...raw, page: { ...raw.page, id: "saved-page" } };
  assert.strictEqual(applyContentBlockPreviewPreset(saved), saved);
  let storefront = {
    ...raw,
    configs: { ...raw.configs, isPreviewMode: false },
  };
  assert.strictEqual(applyContentBlockPreviewPreset(storefront), storefront);
  assert.deepEqual(
    data.page.items.map(({ id, children }) => ({ id, children })),
    raw.page.items.map(({ id, children }) => ({ id, children })),
  );

  let section = data.page.items.find(({ type }) => type === sectionType);
  assert.ok(section);
  assert.equal(section.data?.useContentBlocks, true);
  return { data, section };
}

function childrenOf(
  data: WeaverseNextLoaderData,
  parent: WeaverseNextComponentData,
) {
  return (parent.children ?? []).map(({ id }) => {
    let item = data.page.items.find((candidate) => candidate.id === id);
    assert.ok(item, `Missing item ${id}`);
    return item;
  });
}

function reopen(source: WeaverseNextLoaderData, studio = false) {
  let data: WeaverseNextLoaderData = JSON.parse(JSON.stringify(source));
  data.page.id = "saved-content-block-page";
  data.configs = {
    ...data.configs,
    isPreviewMode: false,
    isDesignMode: studio,
  };
  assert.strictEqual(applyContentBlockPreviewPreset(data), data);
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
      createElement(WeaversePage, { data, projectId: "content-block-test" }),
    ),
  );
}

test("Accordion previews four distinct rows and reopens mixed legacy and block rows", async () => {
  let { data, section } = await preview("accordion");
  let rows = childrenOf(data, section);
  assert.deepEqual(
    rows.map((row) => row.data?.heading),
    [
      "Super Durable",
      "Keeps you in control",
      "Press to play",
      "Unlock all the power",
    ],
  );
  let leaves = rows.map((row) => {
    assert.equal(row.type, "accordion-item");
    assert.equal(row.data?.useContentBlocks, true);
    let blocks = childrenOf(data, row);
    assert.deepEqual(
      blocks.map(({ type }) => type),
      ["accordion-description", "accordion-button"],
    );
    assert.deepEqual(blocks[1].data, {
      buttonLabel: "Explore Now",
      buttonUrl: "/collections",
    });
    return blocks;
  });
  assert.deepEqual(
    leaves.map(([description]) => description.data?.description),
    [
      "Don't let its elegant looks fool you. Shock-absorbing materials and a hard-wearing finish provide serious protection from drops, tumbles, scratches, and scuffs.",
      "Adjust volume, switch tracks, and manage playback with easy-to-reach controls.",
      "Start playback with a press and get straight to the music you love.",
      "Explore the collection to find the sound and features that fit the way you listen.",
    ],
  );
  let html = reopen(data);
  for (let [description, button] of leaves) {
    assert.ok(html.includes(`<p data-wv-id="${description.id}"`));
    assert.ok(html.includes(`<a data-wv-id="${button.id}"`));
  }

  let [edited, emptied, legacy] = rows;
  let [description, button] = leaves[0];
  description.data = { description: "Edited row description" };
  button.data = { buttonLabel: "Unlinked CTA", buttonUrl: " " };
  emptied.childIds = leaves[1].map(({ id }) => id);
  emptied.children = [];
  emptied.data = { ...emptied.data, description: "Stale row copy" };
  legacy.data = {
    heading: "Legacy row",
    headingLevel: "h4",
    description: "",
    buttonLabel: "",
    buttonUrl: "/legacy",
  };
  legacy.children = [];
  section.children = [emptied, edited, legacy].map(({ id }) => ({ id }));

  html = reopen(data);
  assert.match(html, /Edited row description/);
  assert.match(html, /<h4><button[^>]*><span>Legacy row<\/span>/);
  assert.ok(html.indexOf(emptied.id) < html.indexOf(edited.id));
  assert.doesNotMatch(
    html,
    /Unlinked CTA|Explore Now|Stale row copy|Adjust volume|Start playback/,
  );
});

test("Slideshow previews the saved direct leaves and reopens dot labels after heading edits and removals", async () => {
  let { data, section } = await preview("slideshow");
  let slides = childrenOf(data, section);
  let headings = [
    "Your music, your rules",
    "Hear it all without pause",
    "Your music tuned your way",
  ];
  let descriptions = [
    "Effortless curation and control, together with unmatched audio, makes your home a holistic sonic sanctuary.",
    "Get more for less on selected brands",
    "Enjoy truly personalized audio with your own unique sound profile. Experience it now for 25% off.",
  ];
  let images = ["soundbar.png", "headphones.png", "speaker.png"];
  assert.equal(slides.length, 3);
  let html = reopen(data, true);
  for (let [index, slide] of slides.entries()) {
    assert.equal(slide.type, "slideshow-slide");
    assert.equal(slide.data?.useContentBlocks, true);
    assert.equal(
      (slide.data?.desktopImage as { url: string } | undefined)?.url,
      `/sections/image-banner/${images[index]}`,
    );
    assert.equal(slide.data?.mobileImage, undefined);
    let leaves = childrenOf(data, slide);
    assert.deepEqual(
      leaves.map(({ type, data: values }) => ({ type, ...values })),
      [
        { type: "slideshow-eyebrow", eyebrow: "New in" },
        { type: "slideshow-heading", heading: headings[index] },
        { type: "slideshow-description", description: descriptions[index] },
        {
          type: "slideshow-button",
          buttonLabel: "Shop New Arrivals",
          buttonUrl: "",
        },
      ],
    );
    let [eyebrow, heading, description, button] = leaves;
    assert.ok(
      html.includes(
        `<div class="soundx-slideshow-copy"><p data-wv-id="${eyebrow.id}"`,
      ),
    );
    assert.ok(html.includes(`<h2 data-wv-id="${heading.id}"`));
    assert.ok(html.includes(`<p data-wv-id="${description.id}"`));
    assert.match(
      html,
      new RegExp(`<button data-wv-id="${button.id}"[^>]*disabled=""`),
    );
    assert.ok(
      html.includes(`aria-label="Slide ${index + 1}: ${headings[index]}"`),
    );
  }
  assert.doesNotMatch(reopen(data), /Shop New Arrivals/);

  let [first, second, third] = slides;
  let [, firstHeading] = childrenOf(data, first);
  let [, secondHeading] = childrenOf(data, second);
  firstHeading.data = { heading: "Edited heading" };
  secondHeading.data = { heading: "Hidden heading", __hidden: true };
  third.childIds = childrenOf(data, third).map(({ id }) => id);
  third.children = [];
  html = reopen(data);
  assert.match(html, /aria-label="Slide 1: Edited heading"/);
  assert.match(html, /aria-label="Slide 2"/);
  assert.match(html, /aria-label="Slide 3"/);
  assert.doesNotMatch(html, /Hidden heading|Your music tuned your way/);

  firstHeading.data = { heading: " " };
  second.children = [{ id: "missing-slideshow-heading" }];
  third.data = {
    desktopImage: { url: "/legacy.png" },
    heading: "Legacy slide",
  };
  html = reopen(data);
  assert.match(html, /aria-label="Slide 1"/);
  assert.match(html, /aria-label="Slide 2"/);
  assert.match(html, /aria-label="Slide 3: Legacy slide"/);

  firstHeading.data = {};
  assert.match(reopen(data), /aria-label="Slide 1"/);

  first.children = undefined;
  first.childIds = [firstHeading.id];
  firstHeading.data = { heading: "Child IDs heading" };
  html = reopen(data);
  assert.match(html, /aria-label="Slide 1: Child IDs heading"/);

  section.childIds = slides.map(({ id }) => id);
  section.children = [];
  html = reopen(data);
  assert.doesNotMatch(html, /slideshow-slide|aria-label="Slide/);
});

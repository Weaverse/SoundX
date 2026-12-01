import assert from "node:assert/strict";
import { test } from "node:test";
import type { WeaverseNextLoaderData } from "@weaverse/hydrogen/next";
import { createWeaverseNextServerClient } from "@weaverse/hydrogen/next/server";
import { AppRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { WeaversePage } from "../src/lib/weaverse/page";
import { SECTION_SCHEMAS } from "../src/lib/weaverse/section-schemas";
import {
  richTextHeadingSchema,
  richTextParagraphSchema,
  schema,
} from "../src/sections/rich-text/schema";

const PROJECT_ID = "rich-text-preview-test";
const BLOCK_TYPES = ["rich-text--heading", "rich-text--paragraph"];

async function preview() {
  let data = await createWeaverseNextServerClient({
    components: SECTION_SCHEMAS.map((schema) => ({
      schema,
      default: () => null,
    })),
    projectId: PROJECT_ID,
    requestContext: { isPreviewMode: true, sectionType: "rich-text" },
    fetch: async () => {
      throw new Error("Section Preview should use the registered presets");
    },
  }).loadPage();
  assert.ok(data);
  let section = item(data, "rich-text");
  let heading = item(data, BLOCK_TYPES[0]);
  let paragraph = item(data, BLOCK_TYPES[1]);
  return { data, section, heading, paragraph };
}

function item(data: WeaverseNextLoaderData, type: string) {
  let match = data.page.items.find((entry) => entry.type === type);
  assert.ok(match, `Missing ${type}`);
  return match;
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

function richTextNodes(html: string) {
  return Array.from(
    html.matchAll(/<(section|h[1-6]|p)\b([^>]*)>/g),
    ([, tag, attributes]) => ({
      tag,
      id: attributes.match(/\bdata-wv-id="([^"]+)"/)?.[1],
      type: attributes.match(/\bdata-wv-type="([^"]+)"/)?.[1],
    }),
  ).filter(
    ({ type }) => type === "rich-text" || type?.startsWith("rich-text--"),
  );
}

test("SDK Section Preview creates exactly two direct Rich Text blocks in preset order", async () => {
  let { data, section, heading, paragraph } = await preview();
  assert.equal(schema.title, "Rich Text");
  assert.deepEqual(schema.childTypes, BLOCK_TYPES);
  assert.equal(richTextHeadingSchema.title, "Heading");
  assert.equal(richTextHeadingSchema.limit, 1);
  assert.equal(richTextParagraphSchema.title, "Paragraph");
  assert.equal(richTextParagraphSchema.limit, 1);
  assert.deepEqual(section.data, { backgroundColor: "" });
  assert.deepEqual(section.children, [
    { id: heading.id },
    { id: paragraph.id },
  ]);
  assert.equal(heading.data?.content, "MODERN LOOKS. GREAT SOUNDS.");
  assert.equal(
    paragraph.data?.content,
    "Discover great sound at prices you’ll love. Explore headphones, speakers, and everyday audio essentials to bring your favorite music, podcasts, and moments to life.",
  );

  let html = render(data);
  assert.deepEqual(richTextNodes(html), [
    { tag: "section", id: section.id, type: section.type },
    { tag: "h2", id: heading.id, type: heading.type },
    { tag: "p", id: paragraph.id, type: paragraph.type },
  ]);
  assert.match(
    html,
    /<h2[^>]*\btext-heading-h4 md:text-heading-h3\b[^>]*>MODERN LOOKS\. GREAT SOUNDS\.<\/h2>/,
  );
  assert.match(
    html,
    /<p[^>]*\bfont-sans text-ui-base\b[^>]*>Discover great sound at prices you’ll love\./,
  );
});

test("Rich Text preserves authored order, escaped paragraph text, and selected heading levels", async () => {
  let { data, section, heading, paragraph } = await preview();
  section.children = [{ id: paragraph.id }, { id: heading.id }];
  paragraph.data = { content: "<strong>Plain & simple</strong>" };

  for (let level of [1, 2, 3, 4, 5, 6]) {
    heading.data = { ...heading.data, headingLevel: `h${level}` };
    let html = render(data);
    assert.deepEqual(richTextNodes(html), [
      { tag: "section", id: section.id, type: section.type },
      { tag: "p", id: paragraph.id, type: paragraph.type },
      { tag: `h${level}`, id: heading.id, type: heading.type },
    ]);
    let headingClasses = html.match(/<h[1-6]\b[^>]* class="([^"]*)"/)?.[1];
    assert.deepEqual(
      headingClasses
        ?.split(" ")
        .filter((name) => name.includes("text-heading-")),
      [`text-heading-h${level}`],
    );
    assert.ok(
      html.includes("&lt;strong&gt;Plain &amp; simple&lt;/strong&gt;</p>"),
    );
    assert.ok(!html.includes("<strong>"));
  }
});

test("Blank Rich Text blocks retain their identity and deleted blocks stay deleted", async () => {
  let { data, section, heading, paragraph } = await preview();
  data.configs = { ...data.configs, isPreviewMode: false, isDesignMode: true };
  heading.data = { content: "" };
  paragraph.data = { content: "" };

  let blank = render(data);
  assert.deepEqual(richTextNodes(blank), [
    { tag: "section", id: section.id, type: section.type },
    { tag: "h2", id: heading.id, type: heading.type },
    { tag: "p", id: paragraph.id, type: paragraph.type },
  ]);
  assert.match(blank, /<h2[^>]*><\/h2><p[^>]*><\/p>/);

  section.children = [{ id: paragraph.id }];
  data.page.items = data.page.items.filter(({ id }) => id !== heading.id);
  assert.deepEqual(richTextNodes(render(data)), [
    { tag: "section", id: section.id, type: section.type },
    { tag: "p", id: paragraph.id, type: paragraph.type },
  ]);

  section.children = [];
  data.page.items = data.page.items.filter(({ id }) => id !== paragraph.id);
  let empty = render(data);
  assert.deepEqual(richTextNodes(empty), [
    { tag: "section", id: section.id, type: section.type },
  ]);
  assert.match(empty, /<section[^>]*><\/section>/);
});

test("Rich Text background color replaces the gradient and clears back to it", async () => {
  let { data, section } = await preview();
  let original = render(data);
  assert.ok(
    original.includes(
      "background:url(&quot;/sections/rich-text/diamond.svg&quot;) center / 100% 100% no-repeat #fff",
    ),
  );

  section.data = { backgroundColor: "#123456" };
  let custom = render(data);
  assert.match(custom, /<section[^>]*style="background:#123456"/);
  assert.doesNotMatch(custom, /diamond\.svg/);

  section.data = { backgroundColor: "" };
  assert.equal(render(data), original);
});

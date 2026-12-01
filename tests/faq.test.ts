import assert from "node:assert/strict";
import { test } from "node:test";
import type { WeaverseNextLoaderData } from "@weaverse/hydrogen/next";
import { createWeaverseNextServerClient } from "@weaverse/hydrogen/next/server";
import { AppRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { WeaversePage } from "../src/lib/weaverse/page";
import { SECTION_SCHEMAS } from "../src/lib/weaverse/section-schemas";
import { FAQ_TYPES } from "../src/sections/faq/schema";

async function fixture() {
  let data = await createWeaverseNextServerClient({
    components: SECTION_SCHEMAS.map((schema) => ({
      schema,
      default: () => null,
    })),
    projectId: "faq-test",
    requestContext: {
      searchParams: new URLSearchParams({
        isPreviewMode: "true",
        sectionType: "faq",
      }),
    },
    fetch: async () => {
      throw new Error("FAQ preview should use local presets");
    },
  }).loadPage();
  assert.ok(data);
  let section = data.page.items.find(({ type }) => type === "faq");
  assert.ok(section);
  let blocks = (section.children ?? []).map(({ id }) => {
    let block = data.page.items.find((item) => item.id === id);
    assert.ok(block);
    return block;
  });
  return { data, section, blocks };
}

function render(
  data: WeaverseNextLoaderData,
  mode: "storefront" | "studio" | "preview",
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
        projectId: "faq-test",
        data: {
          ...data,
          page: {
            ...data.page,
            id: mode === "preview" ? data.page.id : "saved-faq-page",
          },
          configs: {
            ...data.configs,
            isDesignMode: mode === "studio",
            isPreviewMode: mode === "preview",
          },
        },
      }),
    ),
  );
}

function row(html: string, id: string) {
  let start = html.indexOf(`data-wv-id="${id}"`);
  assert.ok(start >= 0, `Row ${id} is missing`);
  let beginning = html.lastIndexOf("<div", start);
  let end = html.indexOf("</button>", start);
  assert.ok(end > start);
  return html.slice(beginning, end);
}

test("FAQ preview and Studio show the flat preset, including draft rows and support", async () => {
  let { data, section, blocks } = await fixture();
  let [heading, description, support, ...items] = blocks;
  assert.deepEqual(
    blocks.map(({ type }) => type),
    [
      FAQ_TYPES.heading,
      FAQ_TYPES.description,
      FAQ_TYPES.support,
      ...Array(6).fill(FAQ_TYPES.item),
    ],
  );
  assert.deepEqual(
    items.map(({ data }) => data?.question),
    [
      "Do you ship overseas?",
      "Do I need to setup an account to place an order?",
      "Do you offer gift wrapping?",
      "How long will it take to get my orders?",
      "What is your return policy?",
      "Any question?",
    ],
  );
  for (let mode of ["preview", "studio"] as const) {
    let html = render(data, mode);
    assert.ok(
      html.includes(`<section data-wv-id="${section.id}" data-wv-type="faq"`),
    );
    assert.ok(html.includes(`<h2 data-wv-id="${heading.id}"`));
    assert.ok(html.includes(`<p data-wv-id="${description.id}"`));
    assert.ok(html.includes(`<div data-wv-id="${support.id}"`));
    assert.match(html, /Average answer time: 24h/);
    assert.equal((html.match(/aria-expanded="true"/g) ?? []).length, 1);
    for (let [index, item] of items.entries()) {
      assert.match(
        row(html, item.id),
        new RegExp(`<h3><button[^>]*aria-expanded="${index === 3}"`),
      );
    }
    assert.match(html, /Overseas deliveries can take anywhere from 7-16 days/);
  }

  let html = render(data, "storefront");
  assert.match(html, /Contact our customer support\./);
  assert.doesNotMatch(
    html,
    /<a |soundx-faq-questions|soundx-faq-support|Average answer time|Overseas deliveries/,
  );
  assert.match(html, /data-two-columns="false"/);
});

test("FAQ storefront renders eligible saved content in authored order and opens the first eligible default", async () => {
  let { data, section, blocks } = await fixture();
  let [
    heading,
    description,
    support,
    first,
    second,
    third,
    fourth,
    fifth,
    sixth,
  ] = blocks;
  heading.data = { heading: "" };
  description.data = { description: " " };
  support.data = { ...support.data, showOnStorefront: true };
  first.data = { ...first.data, answer: "First answer", openByDefault: true };
  second.data = {
    ...second.data,
    answer: "Flag missing",
    showOnStorefront: undefined,
    openByDefault: true,
  };
  third.data = {
    ...third.data,
    answer: "Disabled answer",
    showOnStorefront: false,
    openByDefault: true,
  };
  fourth.data = {
    ...fourth.data,
    headingLevel: "h5",
    answer: "Line one\n<b>Line two</b>",
    showOnStorefront: true,
  };
  fifth.data = {
    ...fifth.data,
    answer: "Deleted answer",
    openByDefault: true,
    __hidden: true,
  };
  sixth.data = { ...sixth.data, answer: " ", openByDefault: true };
  section.children = [
    second,
    third,
    fifth,
    sixth,
    fourth,
    support,
    first,
    fourth,
    description,
    heading,
  ].map(({ id }) => ({ id }));

  let html = render(data, "storefront");
  assert.match(html, /Average answer time: 24h/);
  assert.doesNotMatch(
    html,
    /Have a question|Contact our customer support|Flag missing|Disabled answer|Deleted answer/,
  );
  assert.ok(html.indexOf(support.id) < html.indexOf(fourth.id));
  assert.ok(html.indexOf(fourth.id) < html.indexOf(first.id));
  assert.equal((html.match(/class="soundx-faq-item"/g) ?? []).length, 2);
  assert.match(
    row(html, fourth.id),
    /<h5><button[^>]*text-heading-h5[^>]*aria-expanded="true"/,
  );
  assert.match(
    row(html, first.id),
    /<h3><button[^>]*text-ui-base-medium[^>]*aria-expanded="false"/,
  );
  assert.ok(html.includes("Line one\n&lt;b&gt;Line two&lt;/b&gt;"));

  let [openPanelId, closedPanelId] = [
    ...html.matchAll(/aria-controls="([^"]+)"/g),
  ].map((match) => match[1]);
  assert.ok(openPanelId && closedPanelId);
  assert.notEqual(openPanelId, closedPanelId);
  assert.ok(
    html.includes(
      `id="${openPanelId}" class="soundx-faq-answer" aria-hidden="false"`,
    ),
  );
  assert.ok(
    html.includes(
      `id="${closedPanelId}" class="soundx-faq-answer" aria-hidden="true" inert=""`,
    ),
  );

  section.children = [{ id: first.id }];
  html = render(data, "storefront");
  assert.doesNotMatch(html, /Line one|Average answer time/);
  assert.match(row(html, first.id), /aria-expanded="true"/);

  section.childIds = blocks.map(({ id }) => id);
  section.children = [];
  assert.doesNotMatch(render(data, "storefront"), /data-wv-type="faq"/);
  html = render(data, "studio");
  assert.match(html, /data-wv-type="faq"/);
  assert.doesNotMatch(html, /data-wv-type="faq--/);
});

test("FAQ preserves cleared content and keeps incomplete Studio blocks selectable", async () => {
  let { data, blocks } = await fixture();
  let [heading, description, support, ...items] = blocks;
  heading.data = { heading: "" };
  description.data = { description: "" };
  support.data = { hours: "", responseTime: "", showOnStorefront: true };
  let fourth = items[3];
  fourth.data = {
    ...fourth.data,
    question: "",
    answer: "",
    showOnStorefront: true,
  };
  assert.doesNotMatch(render(data, "storefront"), /soundx-faq/);
  let html = render(data, "studio");
  for (let block of blocks) {
    assert.ok(html.includes(`data-wv-id="${block.id}"`));
  }
  assert.match(
    row(html, fourth.id),
    /aria-expanded="false"[^>]*aria-disabled="true"[^>]*><span>FAQ item<\/span>/,
  );
  assert.doesNotMatch(
    html,
    /Have a question|Contact our customer support|Average answer time|Overseas deliveries/,
  );
});

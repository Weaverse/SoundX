import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import type { WeaverseNextLoaderData } from "@weaverse/hydrogen/next";
import { createWeaverseNextServerClient } from "@weaverse/hydrogen/next/server";
import { AppRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { type ComponentProps, createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { WEAVERSE_COMPONENTS } from "../src/lib/weaverse/components";
import { WeaversePage } from "../src/lib/weaverse/page";
import { SECTION_SCHEMAS } from "../src/lib/weaverse/section-schemas";
import Comparison from "../src/sections/comparison";
import ComparisonProduct from "../src/sections/comparison/comparison-product";
import ComparisonRow from "../src/sections/comparison/comparison-row";
import { COMPARISON_CONTEXT } from "../src/sections/comparison/context";

test("Comparison keeps Studio block identities and aligns missing specification cells", () => {
  let html = renderToStaticMarkup(
    createElement(COMPARISON_CONTEXT.Provider, {
      value: {
        rows: [
          {
            id: "driver",
            label: "Driver",
            source: "metafield",
            namespace: "info",
            key: "driver",
          },
          {
            id: "weight",
            label: "Weight",
            source: "metafield",
            namespace: "info",
            key: "weight",
          },
        ],
        productIds: ["product"],
        cards: false,
      },
      // biome-ignore lint/correctness/noChildrenProp: Provider children are supplied through createElement in this non-JSX test.
      children: [
        createElement(ComparisonRow, {
          key: "row",
          "data-wv-id": "driver",
          label: "Driver",
        }),
        createElement(ComparisonProduct, {
          key: "product",
          "data-wv-id": "product",
          loaderData: null,
        }),
      ],
    }),
  );
  assert.match(html, /data-wv-id="driver"[^>]*grid-column:1;grid-row:3/);
  assert.match(
    html,
    /data-wv-id="product"[^>]*grid-column:1;grid-row:1 \/ span 4/,
  );
  assert.match(html, /<dt class="sr-only">Driver<\/dt><dd[^>]*>—<\/dd>/);
  assert.match(html, /<dt class="sr-only">Weight<\/dt><dd[^>]*>—<\/dd>/);
  assert.doesNotMatch(html, /loaderData=/);
});

test("Comparison renders the resolved collection affordance for each layout", () => {
  for (let layout of ["spec-table", "product-cards"] as const) {
    let html = renderToStaticMarkup(
      createElement(Comparison, {
        layout,
        buttonLabel: "Compare all audio",
        loaderData: { collectionHref: "/collections/audio" },
      }),
    );
    assert.match(
      html,
      /<a[^>]*href="\/collections\/audio"[^>]*>Compare all audio/,
    );
    if (layout === "product-cards") {
      assert.match(html, /rounded-button/);
    } else {
      assert.match(
        html,
        /soundx-comparison-text-action[^>]*>Compare all audio<svg/,
      );
    }
    let unselected = renderToStaticMarkup(
      createElement(Comparison, {
        layout,
        buttonLabel: "Compare all audio",
      }),
    );
    assert.match(unselected, /<button[^>]*disabled=""[^>]*>Compare all audio/);
    assert.doesNotMatch(unselected, /href=/);
  }
});

function renderPreview(data: WeaverseNextLoaderData) {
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
      createElement(WeaversePage, { projectId: "comparison-test", data }),
    ),
  );
}

async function comparisonPreview() {
  let data = await createWeaverseNextServerClient({
    components: SECTION_SCHEMAS.map((schema) => ({
      schema,
      default: () => null,
    })),
    projectId: "comparison-test",
    requestContext: { isPreviewMode: true, sectionType: "comparison" },
    fetch: async () => {
      throw new Error("Comparison Section Preview uses local schema presets");
    },
  }).loadPage();
  assert.ok(data);
  let section = data.page.items.find(({ type }) => type === "comparison");
  assert.ok(section);
  let blocks = (section.children ?? []).map(({ id }) => {
    let block = data.page.items.find((candidate) => candidate.id === id);
    assert.ok(block);
    return block;
  });
  return { data, section, blocks };
}

test("SDK Comparison Section Preview builds the flat authored roster", async () => {
  let { data, section, blocks } = await comparisonPreview();
  assert.equal(section.data?.layout, "spec-table");
  assert.equal(section.data?.useContentBlocks, true);
  assert.equal(section.data?.collection, null);
  assert.deepEqual(
    blocks.map(({ type }) => type),
    [
      "comparison--section-heading",
      "comparison--intro",
      ...Array(3).fill("comparison--product"),
      ...Array(4).fill("comparison--row"),
    ],
  );
  assert.ok(blocks.every(({ children }) => children?.length === 0));
  assert.deepEqual(blocks[0].data, {
    sectionHeading: "Comparison",
    sectionLinkLabel: "View all articles",
    sectionLinkUrl: "",
    headingLevel: "design-default",
  });
  assert.deepEqual(blocks[1].data, {
    eyebrow: null,
    heading: null,
    description: null,
    buttonLabel: null,
    headingLevel: "design-default",
  });
  assert.ok(blocks.slice(2, 5).every(({ data }) => data?.product === null));
  assert.deepEqual(
    blocks.slice(5).map(({ data }) => [data?.label, data?.source]),
    [
      ["Battery", "metafield"],
      ["Weight", "metafield"],
      ["Colors", "colors"],
      ["Price", "price"],
    ],
  );
  assert.equal(blocks[5].data?.key, "battery");
  assert.equal(blocks[6].data?.key, "weight");

  for (let isDesignMode of [true, false]) {
    data.configs = {
      ...data.configs,
      isDesignMode,
      isPreviewMode: !isDesignMode,
    };
    let html = renderPreview(data);
    assert.match(html, /<h2[^>]*text-heading-h4[^>]*>Comparison<\/h2>/);
    assert.match(
      html,
      /<h2[^>]*font-bold[^>]*>Ways to hear everything\.<\/h2>/,
    );
    assert.match(html, /View all articles/);
    assert.match(html, /headphones\.png/);
    assert.match(
      html,
      new RegExp(
        `data-wv-id="${blocks[1].id}"[^>]*soundx-comparison-intro.*soundx-comparison-scroll`,
      ),
    );
    section.data = { ...section.data, layout: "product-cards" };
    html = renderPreview(data);
    assert.match(
      html,
      /<h2[^>]*text-heading-h4[^>]*>Which wireless headphones are made for you \?<\/h2>/,
    );
    assert.match(html, /mw65\.png.*mw50\.png/);
    assert.doesNotMatch(html, /soundx-comparison-heading/);
    section.data = { ...section.data, layout: "spec-table" };
  }
  data.configs = { ...data.configs, isDesignMode: false, isPreviewMode: false };
  assert.doesNotMatch(renderPreview(data), /headphones\.png|mw65\.png/);
});

test("Comparison headings and slots follow layout and only fill unset intro fields", async () => {
  let { data, section, blocks } = await comparisonPreview();
  let [heading, intro] = blocks;
  section.data = {
    ...section.data,
    heading: "Legacy intro",
    sectionHeading: "Legacy outer",
  };
  intro.data = {
    ...intro.data,
    eyebrow: "",
    heading: null,
    description: "Authored description",
  };
  let original = structuredClone(intro.data);

  for (let layout of ["spec-table", "product-cards"]) {
    let cards = layout === "product-cards";
    section.data = { ...section.data, layout };
    for (let level of [1, 2, 3, 4, 5, 6]) {
      heading.data = { ...heading.data, headingLevel: `h${level}` };
      intro.data = { ...intro.data, headingLevel: `h${level}` };
      let html = renderPreview(data);
      let outer = new RegExp(
        `data-wv-id="${heading.id}"[^>]*>.*<h${level}[^>]*text-heading-h${level}[^>]*>Comparison</h${level}>`,
      );
      if (cards) assert.ok(!html.includes(`data-wv-id="${heading.id}"`));
      else assert.match(html, outer);
      let title = cards
        ? "Which wireless headphones are made for you \\?"
        : "Ways to hear everything\\.";
      assert.match(
        html,
        new RegExp(
          `data-wv-id="${intro.id}"[^>]*>.*<h${level}[^>]*text-heading-h${level}[^>]*>${title}</h${level}>`,
        ),
      );
      assert.match(html, cards ? /Learn More/ : /Compare all audio/);
      assert.match(html, /Authored description/);
      assert.doesNotMatch(
        html,
        /Legacy intro|Legacy outer|DECISION TOOL \/ AUDIO|soundx-comparison-eyebrow/,
      );
    }
  }
  assert.deepEqual(
    { ...intro.data, headingLevel: original.headingLevel },
    original,
  );
  intro.data = { ...intro.data, heading: "", buttonLabel: "" };
  assert.doesNotMatch(
    renderPreview(data),
    /Which wireless headphones|Learn More/,
  );
  section.data = { ...section.data, layout: "spec-table" };
  section.children = section.children?.filter(
    ({ id }) => id !== intro.id && id !== heading.id,
  );
  assert.doesNotMatch(
    renderPreview(data),
    /Legacy intro|Legacy outer|Authored description|Ways to hear everything/,
  );
  section.data = { ...section.data, childIds: blocks.map(({ id }) => id) };
  section.children = [];
  assert.doesNotMatch(
    renderPreview(data),
    /soundx-comparison-intro|data-wv-type="comparison--product"/,
  );
});

test("Comparison Intro colors reset by layout and the CTA override only styles the table link", async () => {
  let { data, section, blocks } = await comparisonPreview();
  let [, intro] = blocks;
  section.loaderData = { collectionHref: "/collections/audio" };
  section.data = {
    ...section.data,
    specificationLabelColor: "#445566",
    specificationValueColor: "#778899",
  };
  intro.data = {
    ...intro.data,
    eyebrow: "Intro subheading",
    heading: "Intro heading",
    description: "Intro description",
    buttonLabel: "Browse audio",
  };

  let tableDefaults = renderPreview(data);
  assert.match(tableDefaults, /color:#18181B">Intro subheading<\/p>/);
  assert.match(tableDefaults, /color:#18181B">Intro heading<\/h2>/);
  assert.match(
    tableDefaults,
    /color:#18181B;opacity:0\.8">Intro description<\/p>/,
  );
  assert.match(tableDefaults, /color:#18181B"[^>]*>Browse audio<svg/);

  intro.data = {
    ...intro.data,
    subheadingColor: "#112233",
    headingColor: "#223344",
    descriptionColor: "#334455",
    ctaTextColor: "#556677",
  };
  for (let layout of ["spec-table", "product-cards", "spec-table"]) {
    section.data = { ...section.data, layout };
    let html = renderPreview(data);
    assert.match(html, /color:#112233">Intro subheading<\/p>/);
    assert.match(html, /color:#223344">Intro heading<\/h2>/);
    if (layout === "spec-table") {
      assert.match(html, /color:#334455;opacity:0\.8">Intro description<\/p>/);
      assert.match(
        html,
        /<a[^>]*soundx-comparison-text-action[^>]*style="color:#556677"[^>]*>Browse audio<svg/,
      );
      assert.match(
        html,
        /<a[^>]*href="\/collections\/audio"[^>]*>Browse audio/,
      );
    } else {
      assert.match(html, /color:#334455">Intro description<\/p>/);
      assert.match(html, /<a[^>]*text-primary-text[^>]*>Browse audio<\/a>/);
      assert.doesNotMatch(html, /#556677/);
    }
  }

  intro.data = {
    ...intro.data,
    subheadingColor: "",
    headingColor: "",
    descriptionColor: "",
    ctaTextColor: "",
  };
  assert.equal(renderPreview(data), tableDefaults);
  section.data = { ...section.data, layout: "product-cards" };
  let cards = renderPreview(data);
  assert.match(cards, /color:#1A1A1A">Intro subheading<\/p>/);
  assert.match(cards, /color:#1A1A1A">Intro heading<\/h2>/);
  assert.match(cards, /color:#656565">Intro description<\/p>/);
  assert.match(cards, /<a[^>]*text-primary-text[^>]*>Browse audio<\/a>/);
});

test("Saved Comparison headings have independent levels and preserve authored blanks", () => {
  let props = { sectionHeading: "Outer title", heading: "Intro title" };
  let defaults = renderToStaticMarkup(createElement(Comparison, props));
  assert.match(defaults, /<h2[^>]*text-heading-h4[^>]*>Outer title<\/h2>/);
  assert.match(defaults, /<h2[^>]*font-bold[^>]*>Intro title<\/h2>/);

  for (let layout of ["spec-table", "product-cards"] as const) {
    for (let outerLevel of [1, 2, 3, 4, 5, 6]) {
      let introLevel = 7 - outerLevel;
      let html = renderToStaticMarkup(
        createElement(Comparison, {
          ...props,
          layout,
          sectionHeadingLevel: `h${outerLevel}`,
          introHeadingLevel: `h${introLevel}`,
        }),
      );
      if (layout === "spec-table") {
        assert.match(
          html,
          new RegExp(
            `<h${outerLevel}[^>]*text-heading-h${outerLevel}[^>]*>Outer title</h${outerLevel}>`,
          ),
        );
      } else {
        assert.doesNotMatch(html, /Outer title/);
      }
      assert.match(
        html,
        new RegExp(
          `<h${introLevel}[^>]*text-heading-h${introLevel}[^>]*>Intro title</h${introLevel}>`,
        ),
      );
    }

    let blank = renderToStaticMarkup(
      createElement(Comparison, {
        layout,
        sectionHeading: "",
        sectionHeadingLevel: "h3",
        eyebrow: "",
        heading: "",
        introHeadingLevel: "h5",
        description: "",
        buttonLabel: "",
      }),
    );
    assert.match(blank, /class="soundx-comparison-intro"><\/div>/);
    assert.doesNotMatch(blank, /<h[1-6][\s>]/);
  }
});

test("Saved Comparison aliases render in order with scoped colors and legacy content", async () => {
  let { data, section, blocks } = await comparisonPreview();
  let [, , product, hiddenProduct, , battery, weight, colors, price] = blocks;
  product.type = "comparison-product";
  product.data = { ...product.data, label: "Saved tag" };
  product.loaderData = {
    id: "saved",
    title: "Saved headphones",
    href: "/products/saved",
    price: "$299.00",
    metafields: [
      { namespace: "info", key: "battery", value: "12 hours" },
      { namespace: "info", key: "weight", value: "200g" },
    ],
    colors: [{ label: "Black", color: "#000" }],
  };
  for (let row of [battery, weight, colors, price]) row.type = "comparison-row";
  hiddenProduct.data = { ...hiddenProduct.data, __hidden: true };
  let hiddenRow = {
    ...weight,
    id: "hidden-comparison-row",
    data: { ...weight.data, label: "Hidden specification", __hidden: true },
  };
  data.page.items.push(hiddenRow);
  section.children = [
    weight,
    hiddenProduct,
    product,
    battery,
    hiddenRow,
    colors,
    price,
  ].map(({ id }) => ({ id }));
  section.data = {
    heading: "Saved intro",
    eyebrow: "",
    buttonLabel: "",
    sectionHeading: "Saved outer",
    compareLabel: "Saved image label",
    specsLabel: "Saved table label",
  };
  for (let layout of ["spec-table", "product-cards"]) {
    section.data = {
      ...section.data,
      layout,
      specificationLabelColor: "#123456",
      specificationValueColor: "#654321",
    };
    let html = renderPreview(data);
    assert.match(html, /Saved intro/);
    assert.doesNotMatch(html, /Hidden specification/);
    assert.ok(!html.includes(`data-wv-id="${hiddenProduct.id}"`));
    assert.doesNotMatch(html, /DECISION TOOL|Compare all audio|Learn More/);
    assert.match(
      html,
      /data-wv-type="comparison-product"[^>]*>.*href="\/products\/saved"/,
    );
    assert.match(
      html,
      /data-wv-type="comparison-row"[^>]*soundx-comparison-row-label[^>]*>Weight<\/div>.*soundx-comparison-row-label[^>]*>Battery<\/div>/,
    );
    assert.match(
      html,
      /--soundx-comparison-label-color:#123456;--soundx-comparison-value-color:#654321/,
    );
    assert.match(
      html,
      /<dd class="soundx-comparison-value">200g<\/dd>.*<dd class="soundx-comparison-value">12 hours<\/dd>/,
    );
    assert.match(html, /<dd><ul[^>]*>.*aria-pressed="true"/);
    assert.match(
      html,
      /<dt class="sr-only">Price<\/dt><dd class="soundx-comparison-value">\$299\.00<\/dd>/,
    );
    if (layout === "product-cards") {
      assert.match(html, /soundx-comparison-header-price[^>]*>\$299\.00/);
      assert.doesNotMatch(
        html,
        /Saved outer|Saved image label|Saved table label/,
      );
    } else {
      assert.match(html, /Saved outer.*Saved image label.*Saved table label/);
      assert.doesNotMatch(html, /soundx-comparison-header-price/);
    }
    section.data = {
      ...section.data,
      specificationLabelColor: "",
      specificationValueColor: null,
    };
    html = renderPreview(data);
    assert.doesNotMatch(html, /--soundx-comparison-(?:label|value)-color/);
    assert.match(html, /soundx-comparison-row-label[^>]*>Weight<\/div>/);
    assert.match(html, /<dd class="soundx-comparison-value">12 hours<\/dd>/);
  }
});

test("Comparison preserves client and server bindings for saved block types", () => {
  let root = SECTION_SCHEMAS.find(({ type }) => type === "comparison");
  assert.deepEqual(root?.childTypes, [
    "comparison--section-heading",
    "comparison--intro",
    "comparison--product",
    "comparison--row",
  ]);
  for (let name of ["product", "row"]) {
    let canonical = WEAVERSE_COMPONENTS.find(
      ({ schema }) => schema.type === `comparison--${name}`,
    );
    let legacy = WEAVERSE_COMPONENTS.find(
      ({ schema }) => schema.type === `comparison-${name}`,
    );
    assert.ok(canonical);
    assert.ok(legacy);
    assert.equal(legacy.default, canonical.default);
    assert.deepEqual(legacy.schema, {
      ...canonical.schema,
      type: `comparison-${name}`,
      enabled: false,
    });
  }
  execFileSync(
    process.execPath,
    [
      fileURLToPath(
        new URL("./fixtures/comparison-registry.mjs", import.meta.url),
      ),
    ],
    { stdio: "pipe" },
  );
});

test("Comparison titles link to products in both layouts without View buttons", () => {
  let product = {
    id: "product",
    handle: "audio",
    title: "Audio",
    href: "/products/audio",
    image: { url: "/default.png", altText: "Audio", width: 160, height: 160 },
    price: "$10.00",
    metafields: [],
    colors: [
      {
        label: "Black",
        color: "#000000",
        image: undefined,
        variantImage: { url: "/black.png", altText: "Black" },
      },
    ],
  };
  for (let cards of [true, false]) {
    let html = renderToStaticMarkup(
      createElement(
        COMPARISON_CONTEXT.Provider,
        {
          value: {
            rows: [{ id: "colors", label: "Colors", source: "colors" }],
            productIds: ["product"],
            cards,
          },
        },
        createElement(ComparisonProduct, {
          "data-wv-id": "product",
          loaderData: product,
        }),
      ),
    );
    assert.match(html, /href="\/products\/audio"[^>]*>Audio<\/a>/);
    assert.doesNotMatch(html, />View<\/a>/);
    assert.match(html, /aria-label="Black" aria-pressed="true"/);
    assert.match(html, /src="\/black.png"/);
  }
});

test("Comparison preserves an unsupported saved namespace and key during exact lookup", () => {
  let rows: ComponentProps<typeof COMPARISON_CONTEXT.Provider>["value"] = {
    cards: true,
    productIds: ["legacy-product"],
    rows: [
      {
        id: "legacy-namespace",
        label: "Old namespace",
        source: "metafield",
        namespace: "custom",
        key: "driver",
      },
      {
        id: "legacy-key",
        label: "Old key",
        source: "metafield",
        namespace: "info",
        key: "unsupported",
      },
    ],
  };
  let html = renderToStaticMarkup(
    createElement(COMPARISON_CONTEXT.Provider, {
      value: rows,
      // biome-ignore lint/correctness/noChildrenProp: Provider children are supplied through createElement in this non-JSX test.
      children: createElement(ComparisonProduct, {
        "data-wv-id": "legacy-product",
        loaderData: {
          id: "legacy",
          handle: "legacy",
          title: "Saved product",
          href: "/products/legacy",
          image: null,
          price: "$100",
          colors: [],
          metafields: [
            {
              namespace: "info",
              key: "driver",
              type: "single_line_text_field",
              value: "Wrong namespace",
            },
          ],
        },
      }),
    }),
  );
  assert.doesNotMatch(html, /Wrong namespace/);
  assert.match(html, /Old namespace<\/dt><dd[^>]*>—<\/dd>/);
  assert.match(html, /Old key<\/dt><dd[^>]*>—<\/dd>/);
});

import { createSchema } from "@weaverse/hydrogen/next";
import { headingLevelInput } from "@/sections/heading-level";

export type ComparisonLayout = "spec-table" | "product-cards";

export const COMPARISON_BLOCK_TYPES = {
  heading: "comparison--section-heading",
  intro: "comparison--intro",
  product: "comparison--product",
  row: "comparison--row",
} as const;

export const COMPARISON_INTRO_DEFAULTS = {
  "spec-table": {
    eyebrow: "DECISION TOOL / AUDIO",
    heading: "Ways to hear everything.",
    description:
      "Compare fit, battery, cancellation, and sound profile before you choose.",
    buttonLabel: "Compare all audio",
  },
  "product-cards": {
    eyebrow: "Compare",
    heading: "Which wireless headphones are made for you ?",
    description:
      "Not sure which one to choose? We selected our most popular wireless headphones. Compare them and choose the best version for your needs.",
    buttonLabel: "Learn More",
  },
};

const SECTION_HEADING_DEFAULTS = {
  sectionHeading: "Comparison",
  sectionLinkLabel: "View all articles",
  sectionLinkUrl: "",
};

const SECTION_HEADING_INPUTS = [
  { type: "text", name: "sectionHeading", label: "Section heading" },
  { type: "text", name: "sectionLinkLabel", label: "Section link label" },
  { type: "url", name: "sectionLinkUrl", label: "Section link URL" },
] as const;

const INTRO_INPUTS = [
  { type: "text", name: "eyebrow", label: "Label above heading" },
  { type: "text", name: "heading", label: "Heading" },
  { type: "textarea", name: "description", label: "Description" },
  { type: "text", name: "buttonLabel", label: "Collection button label" },
] as const;

type ComparisonSettings = {
  layout?: ComparisonLayout;
  useContentBlocks?: boolean;
};

function isSpecTable(data: ComparisonSettings) {
  return data.layout !== "product-cards";
}

export const comparisonHeadingSchema = createSchema({
  type: COMPARISON_BLOCK_TYPES.heading,
  title: "Section Heading",
  limit: 1,
  settings: [
    {
      group: "Section heading",
      inputs: [
        ...SECTION_HEADING_INPUTS.map((input) => ({
          ...input,
          defaultValue: SECTION_HEADING_DEFAULTS[input.name],
        })),
        headingLevelInput(),
      ],
    },
  ],
  presets: { ...SECTION_HEADING_DEFAULTS, headingLevel: "design-default" },
});

export const comparisonIntroSchema = createSchema({
  type: COMPARISON_BLOCK_TYPES.intro,
  title: "Intro",
  limit: 1,
  settings: [
    {
      group: "Introduction",
      inputs: [
        ...INTRO_INPUTS.map((input) => ({
          ...input,
          defaultValue: null,
          placeholder: COMPARISON_INTRO_DEFAULTS["spec-table"][input.name],
          helpText: "Uses the selected layout’s design copy until edited.",
        })),
        headingLevelInput(),
        {
          type: "color",
          name: "subheadingColor",
          label: "Subheading color",
          defaultValue: "",
        },
        {
          type: "color",
          name: "headingColor",
          label: "Heading color",
          defaultValue: "",
        },
        {
          type: "color",
          name: "descriptionColor",
          label: "Description color",
          defaultValue: "",
        },
        {
          type: "color",
          name: "ctaTextColor",
          label: "CTA text color",
          defaultValue: "",
          helpText: "Applies to the Specification table layout.",
          // The Studio bridge passes the current item snapshot and page runtime.
          // This condition is serialized, so it must not close over imports.
          condition: (
            data: { id?: string },
            runtime?: {
              itemInstances?: ReadonlyMap<
                string,
                {
                  data: {
                    type?: string;
                    layout?: string;
                    children?: { id: string }[];
                  };
                }
              >;
            },
          ) => {
            if (!data.id || !runtime?.itemInstances) return true;
            for (let item of runtime.itemInstances.values()) {
              let parent = item.data;
              if (
                parent.type === "comparison" &&
                parent.children?.some((child) => child.id === data.id)
              ) {
                return parent.layout !== "product-cards";
              }
            }
            return true;
          },
        },
      ],
    },
  ],
  presets: {
    eyebrow: null,
    heading: null,
    description: null,
    buttonLabel: null,
    headingLevel: "design-default",
  },
});

export const schema = createSchema({
  type: "comparison",
  title: "Comparison",
  childTypes: Object.values(COMPARISON_BLOCK_TYPES),
  settings: [
    {
      group: "Layout",
      inputs: [
        {
          type: "select",
          name: "layout",
          label: "Layout",
          defaultValue: "spec-table",
          configs: {
            options: [
              { label: "Specification table", value: "spec-table" },
              { label: "Products with images", value: "product-cards" },
            ],
          },
        },
        {
          type: "switch",
          name: "useContentBlocks",
          label: "Use content blocks",
          defaultValue: false,
        },
      ],
    },
    {
      group: "Section heading",
      inputs: [
        ...SECTION_HEADING_INPUTS.map((input) => ({
          ...input,
          defaultValue: SECTION_HEADING_DEFAULTS[input.name],
          condition: (data: ComparisonSettings) =>
            data.layout !== "product-cards" && data.useContentBlocks !== true,
        })),
        {
          ...headingLevelInput("sectionHeadingLevel"),
          condition: (data: ComparisonSettings) =>
            data.layout !== "product-cards" && data.useContentBlocks !== true,
        },
      ],
    },
    {
      group: "Introduction",
      inputs: [
        ...INTRO_INPUTS.map((input) => ({
          ...input,
          defaultValue: COMPARISON_INTRO_DEFAULTS["spec-table"][input.name],
          condition: (data: ComparisonSettings) =>
            data.useContentBlocks !== true,
        })),
        {
          ...headingLevelInput("introHeadingLevel"),
          condition: (data: ComparisonSettings) =>
            data.useContentBlocks !== true,
        },
        {
          type: "collection",
          name: "collection",
          label: "Button collection",
          defaultValue: null,
          shouldRevalidate: true,
        },
      ],
    },
    {
      group: "Table labels",
      inputs: [
        {
          type: "text",
          name: "compareLabel",
          label: "Image row heading",
          defaultValue: "COMPARE",
          condition: isSpecTable,
        },
        {
          type: "text",
          name: "specsLabel",
          label: "Specifications column heading",
          defaultValue: "MODEL / SPECS",
          condition: isSpecTable,
        },
      ],
    },
    {
      group: "Table styles",
      inputs: [
        {
          type: "color",
          name: "specificationLabelColor",
          label: "Specification label color",
          defaultValue: "",
        },
        {
          type: "color",
          name: "specificationValueColor",
          label: "Specification value color",
          defaultValue: "",
        },
      ],
    },
  ],
  presets: {
    layout: "spec-table",
    useContentBlocks: true,
    collection: null,
    children: [
      { type: COMPARISON_BLOCK_TYPES.heading },
      { type: COMPARISON_BLOCK_TYPES.intro },
      { type: COMPARISON_BLOCK_TYPES.product, product: null },
      { type: COMPARISON_BLOCK_TYPES.product, product: null },
      { type: COMPARISON_BLOCK_TYPES.product, product: null },
      {
        type: COMPARISON_BLOCK_TYPES.row,
        label: "Battery",
        source: "metafield",
        namespace: "info",
        key: "battery",
      },
      {
        type: COMPARISON_BLOCK_TYPES.row,
        label: "Weight",
        source: "metafield",
        namespace: "info",
        key: "weight",
      },
      { type: COMPARISON_BLOCK_TYPES.row, label: "Colors", source: "colors" },
      { type: COMPARISON_BLOCK_TYPES.row, label: "Price", source: "price" },
    ],
    specsLabel: "MODEL / SPECS",
    compareLabel: "COMPARE",
  },
});

export const comparisonProductSchema = createSchema({
  type: COMPARISON_BLOCK_TYPES.product,
  title: "Comparison product",
  settings: [
    {
      group: "Product",
      inputs: [
        {
          type: "product",
          name: "product",
          label: "Product",
          defaultValue: null,
          shouldRevalidate: true,
        },
        {
          type: "text",
          name: "label",
          label: "Text below product name",
          defaultValue: "",
        },
      ],
    },
  ],
});

export const comparisonRowSchema = createSchema({
  type: COMPARISON_BLOCK_TYPES.row,
  title: "Specification row",
  settings: [
    {
      group: "Specification",
      inputs: [
        {
          type: "text",
          name: "label",
          label: "Row label",
          defaultValue: "Driver",
        },
        {
          type: "select",
          name: "source",
          label: "Value source",
          defaultValue: "metafield",
          configs: {
            options: [
              { label: "Product metafield", value: "metafield" },
              { label: "Product price", value: "price" },
              { label: "Product colors / Finish", value: "colors" },
            ],
          },
        },
        {
          type: "select",
          name: "namespace",
          label: "Metafield namespace",
          defaultValue: "info",
          helpText:
            "Only info is supported. If this row has a different saved namespace, select info and a supported key to use a product metafield.",
          configs: { options: [{ label: "info", value: "info" }] },
          condition: (data: { source?: string }) =>
            data.source === undefined || data.source === "metafield",
        },
        {
          type: "select",
          name: "key",
          label: "Metafield key",
          defaultValue: "driver",
          helpText:
            "If the saved key is not listed, select a supported key to show a product value.",
          configs: {
            options: [
              { label: "Driver", value: "driver" },
              { label: "Weight", value: "weight" },
              { label: "Dimensions", value: "dimensions" },
              { label: "Battery", value: "battery" },
            ],
          },
          condition: (data: { source?: string }) =>
            data.source === undefined || data.source === "metafield",
        },
      ],
    },
  ],
  presets: {
    label: "Driver",
    source: "metafield",
    namespace: "info",
    key: "driver",
  },
});

export const legacyComparisonProductSchema = createSchema({
  ...comparisonProductSchema,
  type: "comparison-product",
  enabled: false,
});

export const legacyComparisonRowSchema = createSchema({
  ...comparisonRowSchema,
  type: "comparison-row",
  enabled: false,
});

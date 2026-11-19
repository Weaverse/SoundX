import { createSchema } from "@weaverse/hydrogen/next";

type ComparisonSettings = { layout?: "spec-table" | "product-cards" };

export const schema = createSchema({
  type: "comparison",
  title: "Comparison",
  childTypes: ["comparison-product", "comparison-row"],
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
      ],
    },
    {
      group: "Section heading",
      inputs: [
        {
          type: "text",
          name: "sectionHeading",
          label: "Section heading",
          defaultValue: "Comparison",
          condition: (data: ComparisonSettings) =>
            data.layout !== "product-cards",
        },
        {
          type: "text",
          name: "sectionLinkLabel",
          label: "Section link label",
          defaultValue: "View all articles",
          condition: (data: ComparisonSettings) =>
            data.layout !== "product-cards",
        },
        {
          type: "url",
          name: "sectionLinkUrl",
          label: "Section link URL",
          condition: (data: ComparisonSettings) =>
            data.layout !== "product-cards",
        },
      ],
    },
    {
      group: "Introduction",
      inputs: [
        {
          type: "text",
          name: "eyebrow",
          label: "Label above heading",
          defaultValue: "DECISION TOOL / AUDIO",
        },
        {
          type: "text",
          name: "heading",
          label: "Heading",
          defaultValue: "Ways to hear everything.",
        },
        {
          type: "textarea",
          name: "description",
          label: "Description",
          defaultValue:
            "Compare fit, battery, cancellation, and sound profile before you choose.",
        },
        {
          type: "text",
          name: "buttonLabel",
          label: "Collection button label",
          defaultValue: "Compare all audio",
        },
        {
          type: "collection",
          name: "collection",
          label: "Button collection",
          shouldRevalidate: true,
        },
      ],
    },
    {
      group: "Table",
      inputs: [
        {
          type: "text",
          name: "compareLabel",
          label: "Image row heading",
          defaultValue: "COMPARE",
          condition: (data: ComparisonSettings) =>
            data.layout !== "product-cards",
        },
        {
          type: "text",
          name: "specsLabel",
          label: "Specifications column heading",
          defaultValue: "MODEL / SPECS",
        },
      ],
    },
  ],
  presets: {
    layout: "spec-table",
    sectionHeading: "Comparison",
    sectionLinkLabel: "View all articles",
    eyebrow: "DECISION TOOL / AUDIO",
    heading: "Ways to hear everything.",
    description:
      "Compare fit, battery, cancellation, and sound profile before you choose.",
    buttonLabel: "Compare all audio",
    specsLabel: "MODEL / SPECS",
    compareLabel: "COMPARE",
  },
});

export const comparisonProductSchema = createSchema({
  type: "comparison-product",
  title: "Comparison product",
  settings: [
    {
      group: "Product",
      inputs: [
        {
          type: "product",
          name: "product",
          label: "Product",
          shouldRevalidate: true,
        },
        { type: "text", name: "label", label: "Text below product name" },
      ],
    },
  ],
});

export const comparisonRowSchema = createSchema({
  type: "comparison-row",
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
          type: "text",
          name: "namespace",
          label: "Metafield namespace",
          defaultValue: "info",
          condition: (data: { source?: string }) =>
            data.source === undefined || data.source === "metafield",
        },
        {
          type: "select",
          name: "key",
          label: "Metafield key",
          defaultValue: "driver",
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

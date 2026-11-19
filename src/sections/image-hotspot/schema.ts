import { createSchema } from "@weaverse/hydrogen/next";

type ImageHotspotSettings = {
  layout?: "image-only" | "product-slider";
  showBadge?: boolean;
};

export const schema = createSchema({
  type: "image-hotspot",
  title: "Image Hotspot",
  childTypes: ["image-hotspot-item"],
  settings: [
    {
      group: "Layout",
      inputs: [
        {
          type: "select",
          name: "layout",
          label: "Layout",
          defaultValue: "image-only",
          configs: {
            options: [
              { label: "Image only (Scenario 1)", value: "image-only" },
              {
                label: "Image with product slider (Scenario 2)",
                value: "product-slider",
              },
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
          name: "heading",
          label: "Heading",
          defaultValue: "Shop the looks",
        },
      ],
    },
    {
      group: "Corners",
      inputs: [
        {
          type: "switch",
          name: "enableRadius",
          label: "Round section corners",
          defaultValue: true,
        },
      ],
    },
    {
      group: "Image",
      inputs: [
        { type: "image", name: "image", label: "Desktop image" },
        {
          type: "image",
          name: "mobileImage",
          label: "Mobile image (optional)",
        },
        { type: "text", name: "altText", label: "Image alternative text" },
      ],
    },
    {
      group: "Product card",
      inputs: [
        {
          type: "switch",
          name: "showBadge",
          label: "Show product badge",
          defaultValue: true,
          condition: (data: ImageHotspotSettings) =>
            data.layout === "product-slider",
        },
        {
          type: "text",
          name: "badgeLabel",
          label: "Badge label",
          defaultValue: "Best Seller",
          condition: (data: ImageHotspotSettings) =>
            data.layout === "product-slider" && data.showBadge !== false,
        },
      ],
    },
  ],
  presets: {
    layout: "image-only",
    heading: "Shop the looks",
    enableRadius: true,
    showBadge: true,
    badgeLabel: "Best Seller",
  },
});

export const imageHotspotItemSchema = createSchema({
  type: "image-hotspot-item",
  title: "Hotspot item",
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
      ],
    },
    {
      group: "Desktop position",
      inputs: [
        {
          type: "range",
          name: "positionX",
          label: "Horizontal position",
          defaultValue: 50,
          configs: { min: 0, max: 100, step: 1, unit: "%" },
        },
        {
          type: "range",
          name: "positionY",
          label: "Vertical position",
          defaultValue: 50,
          configs: { min: 0, max: 100, step: 1, unit: "%" },
        },
      ],
    },
    {
      group: "Mobile position",
      inputs: [
        {
          type: "range",
          name: "mobilePositionX",
          label: "Horizontal position",
          defaultValue: 50,
          configs: { min: 0, max: 100, step: 1, unit: "%" },
        },
        {
          type: "range",
          name: "mobilePositionY",
          label: "Vertical position",
          defaultValue: 50,
          configs: { min: 0, max: 100, step: 1, unit: "%" },
        },
      ],
    },
  ],
  presets: {
    positionX: 50,
    positionY: 50,
    mobilePositionX: 50,
    mobilePositionY: 50,
  },
});

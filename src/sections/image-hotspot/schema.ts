import { createSchema } from "@weaverse/hydrogen/next";
import { headingLevelInput } from "@/sections/heading-level";
import { SECTION_LAYOUT_INPUTS } from "@/sections/section-layout";

export const HOTSPOT_IMAGE = {
  url: "/sections/image-with-text/speaker.png",
  width: 1254,
  height: 1254,
  altText: "Two speakers in a living room",
};

export const HOTSPOT_ITEM_TYPE = "image-hotspot-item";
export const HOTSPOT_HEADING_TYPE = "image-hotspot-heading";

type ImageHotspotSettings = {
  layout?: "image-only" | "product-slider";
  useContentBlocks?: boolean;
  showBadge?: boolean;
};

function showLegacyHeading(data: ImageHotspotSettings) {
  return data.layout !== "product-slider" && data.useContentBlocks !== true;
}

function presetPin(anchorRole: number) {
  return {
    type: HOTSPOT_ITEM_TYPE,
    product: null,
    anchorRole,
    positionX: null,
    positionY: null,
    tabletPositionX: null,
    tabletPositionY: null,
    mobilePositionX: null,
    mobilePositionY: null,
  };
}

export const schema = createSchema({
  type: "image-hotspot",
  title: "Image Hotspot",
  childTypes: [HOTSPOT_HEADING_TYPE, HOTSPOT_ITEM_TYPE],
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
        ...SECTION_LAYOUT_INPUTS,
      ],
    },
    {
      group: "Section heading",
      inputs: [
        {
          type: "switch",
          name: "useContentBlocks",
          label: "Use Heading block",
          defaultValue: false,
          condition: (data: ImageHotspotSettings) =>
            data.layout !== "product-slider",
        },
        {
          type: "text",
          name: "heading",
          label: "Heading",
          defaultValue: "Shop the looks",
          condition: showLegacyHeading,
        },
        { ...headingLevelInput(), condition: showLegacyHeading },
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
        {
          type: "image",
          name: "image",
          label: "Desktop image",
          defaultValue: HOTSPOT_IMAGE,
        },
        {
          type: "image",
          name: "mobileImage",
          label: "Mobile image (optional)",
          defaultValue: { url: "" },
        },
        {
          type: "text",
          name: "altText",
          label: "Image alternative text",
          defaultValue: "",
        },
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
    useContentBlocks: true,
    enableRadius: true,
    image: { url: "" },
    children: [
      { type: HOTSPOT_HEADING_TYPE, heading: "Shop the looks" },
      presetPin(0),
      presetPin(1),
    ],
    showBadge: true,
    badgeLabel: "Best Seller",
  },
});

export const imageHotspotHeadingSchema = createSchema({
  type: HOTSPOT_HEADING_TYPE,
  title: "Heading",
  limit: 1,
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "heading",
          label: "Heading",
          defaultValue: "Shop the looks",
        },
        headingLevelInput(),
      ],
    },
  ],
  presets: { heading: "Shop the looks" },
});

function positionInput(name: string, label: string) {
  return {
    type: "range" as const,
    name,
    label,
    defaultValue: null,
    helpText: "An unset position follows the scene's default for this device.",
    configs: { min: 0, max: 100, step: 0.01, unit: "%" },
  };
}

export const imageHotspotItemSchema = createSchema({
  type: HOTSPOT_ITEM_TYPE,
  title: "Hotspot item",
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
      ],
    },
    {
      group: "Desktop position",
      inputs: [
        positionInput("positionX", "Horizontal position"),
        positionInput("positionY", "Vertical position"),
      ],
    },
    {
      group: "Tablet position",
      inputs: [
        positionInput("tabletPositionX", "Horizontal position"),
        positionInput("tabletPositionY", "Vertical position"),
      ],
    },
    {
      group: "Mobile position",
      inputs: [
        positionInput("mobilePositionX", "Horizontal position"),
        positionInput("mobilePositionY", "Vertical position"),
      ],
    },
  ],
  presets: {
    anchorRole: null,
    positionX: 50,
    positionY: 50,
    mobilePositionX: 50,
    mobilePositionY: 50,
  },
});

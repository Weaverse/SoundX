import { createSchema } from "@weaverse/hydrogen/next";

import { headingLevelInput } from "@/sections/heading-level";

export const COLLECTION_HERO_TYPE = "collection-hero";
export type ContentPosition = "left" | "center" | "right";
export type ContentWidth = "design-default" | "fixed" | "full-width";

export const COLLECTION_HERO_DEFAULTS = {
  label: "New in",
  catalogHeading: "All products",
  catalogDescription: "",
  headingLevel: "design-default",
  image: null,
  imagePosition: "center center" as const,
  contentWidth: "design-default",
  contentPosition: "left",
  roundedCorners: true,
  cornerRadius: 8,
};

export const schema = createSchema({
  type: COLLECTION_HERO_TYPE,
  title: "Collection Hero",
  limit: 1,
  enabled: ({ group, page }) =>
    group === "body" &&
    (page.type === "COLLECTION" || page.type === "ALL_PRODUCTS"),
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "label",
          label: "Label",
          defaultValue: COLLECTION_HERO_DEFAULTS.label,
          helpText:
            "Shown on All Products or on every collection using this template.",
        },
        {
          type: "text",
          name: "catalogHeading",
          label: "Catalog heading",
          defaultValue: COLLECTION_HERO_DEFAULTS.catalogHeading,
          helpText:
            "Used on All Products. Leave blank to hide the heading. Collection pages use the Shopify collection title.",
        },
        {
          type: "textarea",
          name: "catalogDescription",
          label: "Catalog description",
          defaultValue: COLLECTION_HERO_DEFAULTS.catalogDescription,
          helpText:
            "Used on All Products. Collection pages use the Shopify collection description.",
        },
        headingLevelInput(),
        {
          type: "image",
          name: "image",
          label: "Hero image",
          defaultValue: COLLECTION_HERO_DEFAULTS.image,
          helpText:
            "Sets the All Products image and overrides the Shopify image for every collection using this template. Clear it to use each collection’s own image.",
        },
        {
          type: "position",
          name: "imagePosition",
          label: "Image position",
          defaultValue: COLLECTION_HERO_DEFAULTS.imagePosition,
        },
      ],
    },
    {
      group: "Layout",
      inputs: [
        {
          type: "select",
          name: "contentWidth",
          label: "Content width",
          defaultValue: COLLECTION_HERO_DEFAULTS.contentWidth,
          configs: {
            options: [
              { label: "Design default", value: "design-default" },
              { label: "Fixed", value: "fixed" },
              { label: "Full width", value: "full-width" },
            ],
          },
        },
        {
          type: "select",
          name: "contentPosition",
          label: "Content position",
          defaultValue: COLLECTION_HERO_DEFAULTS.contentPosition,
          configs: {
            options: [
              { label: "Left", value: "left" },
              { label: "Center", value: "center" },
              { label: "Right", value: "right" },
            ],
          },
        },
        {
          type: "switch",
          name: "roundedCorners",
          label: "Rounded corners",
          defaultValue: COLLECTION_HERO_DEFAULTS.roundedCorners,
        },
        {
          type: "range",
          name: "cornerRadius",
          label: "Corner radius",
          defaultValue: COLLECTION_HERO_DEFAULTS.cornerRadius,
          configs: { min: 0, max: 40, step: 1, unit: "px" },
          condition: (data: { roundedCorners?: boolean }) =>
            data.roundedCorners !== false,
        },
      ],
    },
  ],
  presets: COLLECTION_HERO_DEFAULTS,
});

import { createSchema } from "@weaverse/hydrogen/next";

export const COLLECTION_NAVIGATION_TYPE = "collection-navigation";

export type ContentWidth = "fixed" | "full-width";
export type VerticalPadding = "design-default" | "small" | "large";

export const COLLECTION_NAVIGATION_DEFAULTS = {
  contentWidth: "fixed",
  verticalPadding: "design-default",
  visibleDesktop: 6,
  visibleTablet: 4,
  visibleMobile: 2,
} satisfies {
  contentWidth: ContentWidth;
  verticalPadding: VerticalPadding;
  visibleDesktop: number;
  visibleTablet: number;
  visibleMobile: number;
};

export const schema = createSchema({
  type: COLLECTION_NAVIGATION_TYPE,
  title: "Collection Navigation",
  limit: 1,
  enabled: ({ group, page }) =>
    group === "body" &&
    (page.type === "COLLECTION" || page.type === "ALL_PRODUCTS"),
  settings: [
    {
      group: "Layout",
      inputs: [
        {
          type: "select",
          name: "contentWidth",
          label: "Content width",
          defaultValue: COLLECTION_NAVIGATION_DEFAULTS.contentWidth,
          configs: {
            options: [
              { value: "fixed", label: "Fixed" },
              { value: "full-width", label: "Full width" },
            ],
          },
        },
        {
          type: "select",
          name: "verticalPadding",
          label: "Vertical padding",
          defaultValue: COLLECTION_NAVIGATION_DEFAULTS.verticalPadding,
          configs: {
            options: [
              { value: "design-default", label: "Design default" },
              { value: "small", label: "Small" },
              { value: "large", label: "Large" },
            ],
          },
        },
        {
          type: "range",
          name: "visibleDesktop",
          label: "Visible collections · Desktop",
          defaultValue: COLLECTION_NAVIGATION_DEFAULTS.visibleDesktop,
          configs: { min: 4, max: 8, step: 1 },
        },
        {
          type: "range",
          name: "visibleTablet",
          label: "Visible collections · Tablet",
          defaultValue: COLLECTION_NAVIGATION_DEFAULTS.visibleTablet,
          configs: { min: 3, max: 5, step: 1 },
        },
        {
          type: "range",
          name: "visibleMobile",
          label: "Visible collections · Mobile",
          defaultValue: COLLECTION_NAVIGATION_DEFAULTS.visibleMobile,
          configs: { min: 1, max: 3, step: 1 },
        },
      ],
    },
  ],
  presets: COLLECTION_NAVIGATION_DEFAULTS,
});

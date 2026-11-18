import { createSchema } from "@weaverse/hydrogen/next";

type CollectionSettings = {
  layout?: "banner-grid" | "tabs" | "split-banner";
  showProductBadge?: boolean;
};

const DEFAULT_LAYOUT = "banner-grid";
const DEFAULT_HEADING = "Best sellers of the week";
const DEFAULT_VIEW_ALL_LABEL = "View all products";
const DEFAULT_BANNER_HEADING = "Autumn season sale upto 50%";
const DEFAULT_BANNER_DESCRIPTION = "The latest styles at the best prices.";
const DEFAULT_BANNER_BUTTON_LABEL = "Shop Collection";
const DEFAULT_PRODUCT_BADGE_LABEL = "Best Seller";

export const schema = createSchema({
  type: "collection",
  title: "Collection",
  childTypes: ["collection-tab"],
  settings: [
    {
      group: "Layout",
      inputs: [
        {
          type: "select",
          name: "layout",
          label: "Layout",
          defaultValue: DEFAULT_LAYOUT,
          configs: {
            options: [
              { label: "Banner in grid", value: "banner-grid" },
              { label: "Collection tabs", value: "tabs" },
              { label: "Banner beside products", value: "split-banner" },
            ],
          },
        },
      ],
    },
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "heading",
          label: "Heading",
          defaultValue: DEFAULT_HEADING,
        },
        {
          type: "text",
          name: "viewAllLabel",
          label: "View all link label",
          defaultValue: DEFAULT_VIEW_ALL_LABEL,
        },
        {
          type: "url",
          name: "viewAllUrl",
          label: "View all link URL",
        },
        {
          type: "collection",
          name: "collection",
          label: "Collection",
          shouldRevalidate: true,
          condition: (data: CollectionSettings) => data.layout !== "tabs",
        },
      ],
    },
    {
      group: "Product cards",
      inputs: [
        {
          type: "switch",
          name: "showProductBadge",
          label: "Show product badge",
          defaultValue: false,
        },
        {
          type: "text",
          name: "productBadgeLabel",
          label: "Badge label",
          defaultValue: DEFAULT_PRODUCT_BADGE_LABEL,
          condition: (data: CollectionSettings) =>
            data.showProductBadge === true,
        },
      ],
    },
    {
      group: "Banner",
      inputs: [
        {
          type: "image",
          name: "bannerImage",
          label: "Desktop image",
          condition: (data: CollectionSettings) => data.layout !== "tabs",
        },
        {
          type: "image",
          name: "bannerMobileImage",
          label: "Mobile image",
          condition: (data: CollectionSettings) => data.layout !== "tabs",
        },
        {
          type: "text",
          name: "bannerHeading",
          label: "Heading",
          defaultValue: DEFAULT_BANNER_HEADING,
          condition: (data: CollectionSettings) => data.layout !== "tabs",
        },
        {
          type: "textarea",
          name: "bannerDescription",
          label: "Description",
          defaultValue: DEFAULT_BANNER_DESCRIPTION,
          condition: (data: CollectionSettings) => data.layout !== "tabs",
        },
        {
          type: "text",
          name: "bannerButtonLabel",
          label: "Button label",
          defaultValue: DEFAULT_BANNER_BUTTON_LABEL,
          condition: (data: CollectionSettings) => data.layout !== "tabs",
        },
        {
          type: "url",
          name: "bannerButtonUrl",
          label: "Button URL",
          condition: (data: CollectionSettings) => data.layout !== "tabs",
        },
      ],
    },
  ],
  presets: {
    layout: DEFAULT_LAYOUT,
    heading: DEFAULT_HEADING,
    viewAllLabel: DEFAULT_VIEW_ALL_LABEL,
    showProductBadge: false,
    productBadgeLabel: DEFAULT_PRODUCT_BADGE_LABEL,
    bannerHeading: DEFAULT_BANNER_HEADING,
    bannerDescription: DEFAULT_BANNER_DESCRIPTION,
    bannerButtonLabel: DEFAULT_BANNER_BUTTON_LABEL,
  },
});

export const collectionTabSchema = createSchema({
  type: "collection-tab",
  title: "Collection tab",
  settings: [
    {
      group: "Collection",
      inputs: [
        {
          type: "collection",
          name: "collection",
          label: "Collection",
          shouldRevalidate: true,
        },
        {
          type: "text",
          name: "label",
          label: "Custom tab label",
        },
      ],
    },
  ],
});

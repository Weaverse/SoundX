import { createSchema } from "@weaverse/hydrogen/next";
import { headingLevelInput } from "@/sections/heading-level";
import { SECTION_LAYOUT_INPUTS } from "@/sections/section-layout";

export const COLLECTION_BANNER_IMAGE = {
  url: "/sections/content-grid/promotion.png",
  width: 1254,
  height: 1254,
};

export type CollectionLayout = "banner-grid" | "tabs" | "split-banner";

type CollectionSettings = {
  layout?: CollectionLayout;
  showProductBadge?: boolean;
  useContentBlocks?: boolean;
};

const DEFAULT_LAYOUT = "banner-grid";
export const COLLECTION_DEFAULT_HEADINGS = {
  banner: "Best sellers of the week",
  tabs: "New arrivals",
};
const DEFAULT_VIEW_ALL_LABEL = "View all products";
const DEFAULT_BANNER_HEADING = "Autumn season sale upto 50%";
const DEFAULT_BANNER_DESCRIPTION = "The latest styles at the best prices.";
const DEFAULT_BANNER_BUTTON_LABEL = "Shop Collection";
const DEFAULT_PRODUCT_BADGE_LABEL = "Best Seller";
const EMPTY_MOBILE_IMAGE = { url: "" };
const HEADING_PRESET = {
  content: null,
  headingLevel: "design-default",
};
const VIEW_ALL_PRESET = { label: DEFAULT_VIEW_ALL_LABEL, url: "" };
const BANNER_PRESET = {
  image: COLLECTION_BANNER_IMAGE,
  mobileImage: EMPTY_MOBILE_IMAGE,
  heading: DEFAULT_BANNER_HEADING,
  description: DEFAULT_BANNER_DESCRIPTION,
  buttonLabel: DEFAULT_BANNER_BUTTON_LABEL,
  buttonUrl: "",
  headingLevel: "design-default",
};

function legacyContent(data: CollectionSettings) {
  return data.useContentBlocks !== true;
}

function legacyBanner(data: CollectionSettings) {
  return legacyContent(data) && data.layout !== "tabs";
}

const BANNER_FIELDS = [
  {
    type: "image",
    name: "image",
    label: "Desktop image",
    defaultValue: COLLECTION_BANNER_IMAGE,
  },
  {
    type: "image",
    name: "mobileImage",
    label: "Mobile image",
    defaultValue: EMPTY_MOBILE_IMAGE,
  },
  {
    type: "text",
    name: "heading",
    label: "Heading",
    defaultValue: DEFAULT_BANNER_HEADING,
  },
  {
    type: "textarea",
    name: "description",
    label: "Description",
    defaultValue: DEFAULT_BANNER_DESCRIPTION,
  },
  {
    type: "text",
    name: "buttonLabel",
    label: "Button label",
    defaultValue: DEFAULT_BANNER_BUTTON_LABEL,
  },
  { type: "url", name: "buttonUrl", label: "Button URL", defaultValue: "" },
] as const;

export const schema = createSchema({
  type: "collection",
  title: "Collection",
  childTypes: [
    "collection-heading",
    "collection-view-all",
    "collection-banner",
    "collection-tab",
  ],
  settings: [
    {
      group: "Layout",
      inputs: [
        {
          type: "select",
          name: "layout",
          label: "Layout",
          defaultValue: DEFAULT_LAYOUT,
          shouldRevalidate: true,
          configs: {
            options: [
              { label: "Banner in grid", value: "banner-grid" },
              { label: "Collection tabs", value: "tabs" },
              { label: "Banner beside products", value: "split-banner" },
            ],
          },
        },
        ...SECTION_LAYOUT_INPUTS,
      ],
    },
    {
      group: "Content",
      inputs: [
        {
          type: "switch",
          name: "useContentBlocks",
          label: "Use content blocks",
          defaultValue: false,
          helpText:
            "Existing sections use the fields below. To switch to blocks, add them and copy your content before turning this on.",
        },
        {
          type: "text",
          name: "heading",
          label: "Heading",
          defaultValue: COLLECTION_DEFAULT_HEADINGS.banner,
          helpText: "The preset uses the layout’s heading until you edit it.",
          condition: legacyContent,
        },
        { ...headingLevelInput(), condition: legacyContent },
        {
          type: "text",
          name: "viewAllLabel",
          label: "View all link label",
          defaultValue: DEFAULT_VIEW_ALL_LABEL,
          condition: legacyContent,
        },
        {
          type: "url",
          name: "viewAllUrl",
          label: "View all link URL",
          defaultValue: "",
          condition: legacyContent,
        },
        {
          type: "collection",
          name: "collection",
          label: "Collection",
          defaultValue: null,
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
        ...BANNER_FIELDS.map((input) => ({
          ...input,
          name: `banner${input.name[0].toUpperCase()}${input.name.slice(1)}`,
          condition: legacyBanner,
        })),
        {
          ...headingLevelInput("bannerHeadingLevel"),
          condition: legacyBanner,
        },
      ],
    },
  ],
  presets: {
    layout: DEFAULT_LAYOUT,
    useContentBlocks: true,
    showProductBadge: false,
    children: [
      { type: "collection-heading", ...HEADING_PRESET },
      { type: "collection-view-all", ...VIEW_ALL_PRESET },
      { type: "collection-banner", ...BANNER_PRESET },
      { type: "collection-tab", label: "Featured Products", collection: null },
      { type: "collection-tab", label: "Headphones", collection: null },
      { type: "collection-tab", label: "Cell Phones", collection: null },
      { type: "collection-tab", label: "Tablets", collection: null },
    ],
    productBadgeLabel: DEFAULT_PRODUCT_BADGE_LABEL,
  },
});

export const collectionHeadingSchema = createSchema({
  type: "collection-heading",
  title: "Heading",
  limit: 1,
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "content",
          label: "Heading",
          defaultValue: null,
          helpText: "Uses the layout’s heading until you edit it.",
        },
        headingLevelInput(),
      ],
    },
  ],
  presets: HEADING_PRESET,
});

export const collectionViewAllSchema = createSchema({
  type: "collection-view-all",
  title: "View all link",
  limit: 1,
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "label",
          label: "Label",
          defaultValue: DEFAULT_VIEW_ALL_LABEL,
        },
        { type: "url", name: "url", label: "URL", defaultValue: "" },
      ],
    },
  ],
  presets: VIEW_ALL_PRESET,
});

export const collectionBannerSchema = createSchema({
  type: "collection-banner",
  title: "Banner",
  limit: 1,
  settings: [
    {
      group: "Content",
      inputs: [...BANNER_FIELDS, headingLevelInput()],
    },
  ],
  presets: BANNER_PRESET,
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
          defaultValue: null,
          shouldRevalidate: true,
        },
        {
          type: "text",
          name: "label",
          label: "Custom tab label",
          defaultValue: "",
        },
      ],
    },
  ],
});

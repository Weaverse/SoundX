import { createSchema } from "@weaverse/hydrogen/next";
import { headingLevelInput } from "@/sections/heading-level";

export const DEFAULT_COLLECTION_OVERLAY_OPACITY = 60;

type CollectionListSettings = {
  useContentBlocks?: boolean;
  layout?:
    | "hover-preview"
    | "image-cards"
    | "background-switch"
    | "scrolling-collections";
};

export type CollectionImagePosition =
  `${"top" | "center" | "bottom"} ${"left" | "center" | "right"}`;

const DEFAULT_LAYOUT = "hover-preview";
const DEFAULT_HEADING = "Collections";
const DEFAULT_LINK_LABEL = "View all collections";
const DEFAULT_EYEBROW = "MUSIC ON YOUR WAY";

export const COLLECTION_LIST_BLOCK_TYPES = {
  heading: "collection-list-heading",
  link: "collection-list-view-all",
  eyebrow: "collection-list-eyebrow",
} as const;

export const collectionListHeadingSchema = createSchema({
  type: COLLECTION_LIST_BLOCK_TYPES.heading,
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
          defaultValue: DEFAULT_HEADING,
        },
        headingLevelInput(),
      ],
    },
  ],
});

export const collectionListLinkSchema = createSchema({
  type: COLLECTION_LIST_BLOCK_TYPES.link,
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
          defaultValue: DEFAULT_LINK_LABEL,
        },
        { type: "url", name: "url", label: "URL", defaultValue: "" },
      ],
    },
  ],
});

export const collectionListEyebrowSchema = createSchema({
  type: COLLECTION_LIST_BLOCK_TYPES.eyebrow,
  title: "Text above collection names",
  limit: 1,
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "content",
          label: "Text above collection names",
          defaultValue: DEFAULT_EYEBROW,
        },
      ],
    },
  ],
});

export const COLLECTION_LIST_EXAMPLES = [
  {
    title: "Speakers",
    imageUrl: "/sections/image-with-text/speaker.png",
    productCount: 24,
  },
  {
    title: "Headphones",
    imageUrl: "/sections/collection-list/headphones.png",
    productCount: 29,
  },
  {
    title: "Home Theater",
    imageUrl: "/sections/content-grid/soundbar-light.png",
    productCount: 12,
  },
];

export const schema = createSchema({
  type: "collection-list",
  title: "Collection List",
  childTypes: [
    ...Object.values(COLLECTION_LIST_BLOCK_TYPES),
    "collection-list-item",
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
          configs: {
            options: [
              { label: "Hover preview", value: "hover-preview" },
              { label: "Two image cards", value: "image-cards" },
              { label: "Background switch", value: "background-switch" },
              {
                label: "Scrolling collections (Scenario 4)",
                value: "scrolling-collections",
              },
            ],
          },
        },
        {
          type: "select",
          name: "contentWidth",
          label: "Content width",
          defaultValue: "design-default",
          configs: {
            options: [
              { value: "design-default", label: "Design default" },
              { value: "full", label: "Full page" },
              { value: "stretch", label: "Stretch" },
              { value: "fixed", label: "Fixed" },
            ],
          },
        },
        {
          type: "select",
          name: "verticalPadding",
          label: "Vertical padding",
          defaultValue: "design-default",
          configs: {
            options: [
              { value: "design-default", label: "Design default" },
              { value: "none", label: "None" },
              { value: "small", label: "Small" },
              { value: "medium", label: "Medium" },
              { value: "large", label: "Large" },
            ],
          },
        },
        {
          type: "switch",
          name: "enableDesktopZoom",
          label: "Enable image zoom on tablet and desktop",
          defaultValue: true,
          condition: (data: CollectionListSettings) =>
            data.layout === "image-cards",
        },
      ],
    },
    {
      group: "Overlay",
      inputs: [
        {
          type: "range",
          name: "overlayOpacity",
          label: "Overlay opacity",
          defaultValue: DEFAULT_COLLECTION_OVERLAY_OPACITY,
          configs: { min: 0, max: 100, step: 1, unit: "%" },
          condition: (data: CollectionListSettings) =>
            data.layout === "background-switch",
        },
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
            "Existing sections use the fields below. To switch to blocks, add them under Collection List and copy your content before turning this on.",
        },
        {
          type: "text",
          name: "heading",
          label: "Heading",
          defaultValue: DEFAULT_HEADING,
          condition: (data: CollectionListSettings) =>
            data.useContentBlocks !== true &&
            data.layout !== "background-switch" &&
            data.layout !== "scrolling-collections",
        },
        {
          type: "text",
          name: "linkLabel",
          label: "View all link label",
          defaultValue: DEFAULT_LINK_LABEL,
          condition: (data: CollectionListSettings) =>
            data.useContentBlocks !== true &&
            data.layout !== "background-switch" &&
            data.layout !== "scrolling-collections",
        },
        {
          type: "url",
          name: "linkUrl",
          label: "View all link URL",
          defaultValue: "",
          condition: (data: CollectionListSettings) =>
            data.useContentBlocks !== true &&
            data.layout !== "background-switch" &&
            data.layout !== "scrolling-collections",
        },
        {
          type: "text",
          name: "eyebrow",
          label: "Text above collection names",
          defaultValue: DEFAULT_EYEBROW,
          condition: (data: CollectionListSettings) =>
            data.useContentBlocks !== true &&
            data.layout === "background-switch",
        },
        {
          ...headingLevelInput(),
          condition: (data: CollectionListSettings) =>
            data.useContentBlocks !== true &&
            data.layout !== "background-switch" &&
            data.layout !== "scrolling-collections",
        },
      ],
    },
  ],
  presets: {
    layout: DEFAULT_LAYOUT,
    useContentBlocks: true,
    enableDesktopZoom: true,
    children: [
      { type: COLLECTION_LIST_BLOCK_TYPES.heading, content: DEFAULT_HEADING },
      {
        type: COLLECTION_LIST_BLOCK_TYPES.link,
        label: DEFAULT_LINK_LABEL,
        url: "",
      },
      { type: COLLECTION_LIST_BLOCK_TYPES.eyebrow, content: DEFAULT_EYEBROW },
      ...COLLECTION_LIST_EXAMPLES.map((_, previewIndex) => ({
        type: "collection-list-item",
        previewIndex,
      })),
    ],
  },
});

export const collectionItemSchema = createSchema({
  type: "collection-list-item",
  title: "Collection item",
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
          type: "image",
          name: "image",
          label: "Custom image",
          defaultValue: { url: "" },
        },
        {
          type: "text",
          name: "eyebrow",
          label: "Custom text above collection name (Background switch)",
          defaultValue: "",
        },
      ],
    },
    {
      group: "Layout",
      inputs: [
        {
          type: "position",
          name: "imagePosition",
          label: "Image position",
          defaultValue: "center center",
        },
        {
          type: "switch",
          name: "showProductCount",
          label: "Show product count",
          defaultValue: true,
        },
        {
          type: "select",
          name: "titlePlacement",
          label: "Title placement",
          defaultValue: "on-image",
          configs: {
            options: [
              { value: "on-image", label: "On image" },
              { value: "below-image", label: "Below image" },
            ],
          },
        },
        {
          type: "color",
          name: "titleColor",
          label: "Collection title color",
          defaultValue: "",
          helpText:
            "Two image cards only. Leave blank to restore the design color.",
        },
      ],
    },
  ],
});

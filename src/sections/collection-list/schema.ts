import { createSchema } from "@weaverse/hydrogen/next";

export const DEFAULT_COLLECTION_OVERLAY_OPACITY = 60;

type CollectionListSettings = {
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
  childTypes: ["collection-list-item"],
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
          type: "text",
          name: "heading",
          label: "Heading",
          defaultValue: DEFAULT_HEADING,
          condition: (data: CollectionListSettings) =>
            data.layout !== "background-switch" &&
            data.layout !== "scrolling-collections",
        },
        {
          type: "text",
          name: "linkLabel",
          label: "View all link label",
          defaultValue: DEFAULT_LINK_LABEL,
          condition: (data: CollectionListSettings) =>
            data.layout !== "background-switch" &&
            data.layout !== "scrolling-collections",
        },
        {
          type: "url",
          name: "linkUrl",
          label: "View all link URL",
          defaultValue: "",
          condition: (data: CollectionListSettings) =>
            data.layout !== "background-switch" &&
            data.layout !== "scrolling-collections",
        },
        {
          type: "text",
          name: "eyebrow",
          label: "Text above collection names",
          defaultValue: DEFAULT_EYEBROW,
          condition: (data: CollectionListSettings) =>
            data.layout === "background-switch",
        },
      ],
    },
  ],
  presets: {
    layout: DEFAULT_LAYOUT,
    heading: DEFAULT_HEADING,
    linkLabel: DEFAULT_LINK_LABEL,
    eyebrow: DEFAULT_EYEBROW,
    enableDesktopZoom: true,
    children: COLLECTION_LIST_EXAMPLES.map((_, previewIndex) => ({
      type: "collection-list-item",
      previewIndex,
    })),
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
      ],
    },
  ],
});

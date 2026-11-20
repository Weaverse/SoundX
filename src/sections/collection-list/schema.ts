import { createSchema } from "@weaverse/hydrogen/next";

type CollectionListSettings = {
  layout?:
    | "hover-preview"
    | "image-cards"
    | "background-switch"
    | "scrolling-collections";
};

const DEFAULT_LAYOUT = "hover-preview";
const DEFAULT_HEADING = "Collections";
const DEFAULT_LINK_LABEL = "View all collections";
const DEFAULT_EYEBROW = "MUSIC ON YOUR WAY";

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
          type: "switch",
          name: "enableDesktopZoom",
          label: "Enable background zoom on desktop",
          defaultValue: true,
          condition: (data: CollectionListSettings) =>
            data.layout === "image-cards",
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
          shouldRevalidate: true,
        },
        {
          type: "image",
          name: "image",
          label: "Custom image",
        },
        {
          type: "text",
          name: "eyebrow",
          label: "Custom text above collection name (Background switch)",
        },
      ],
    },
  ],
});

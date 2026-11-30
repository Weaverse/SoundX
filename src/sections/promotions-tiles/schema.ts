import { createSchema } from "@weaverse/hydrogen/next";
import { headingLevelInput } from "@/sections/heading-level";

export const PROMOTIONS_TILE_TYPE = "promotions-tiles--item";
const HEADING_LEVEL = headingLevelInput();
const DEFAULT_TILE = {
  image: {
    url: "/sections/content-grid/speaker-light.png",
    width: 1672,
    height: 941,
  },
  imagePosition: "center center",
  imageAltText: "",
  heading: "Speakers",
  headingLevel: HEADING_LEVEL.defaultValue,
  headingColor: "#FFFFFF",
  description:
    "Discover rich sound and easy connectivity for everyday listening.",
  descriptionColor: "#FFFFFF",
  ctaLabel: "View",
  ctaUrl: "",
};

const TILE_PRESETS = [
  DEFAULT_TILE,
  {
    ...DEFAULT_TILE,
    heading: "Soundbars",
    image: {
      url: "/sections/accordion/headphones.png",
      width: 1254,
      height: 1254,
    },
  },
  {
    ...DEFAULT_TILE,
    heading: "TV Sets",
    image: {
      url: "/sections/image-with-text/terrace-speaker.png",
      width: 1254,
      height: 1254,
    },
  },
  {
    ...DEFAULT_TILE,
    heading: "Accessories",
    image: {
      url: "/sections/image-with-text/speaker.png",
      width: 1254,
      height: 1254,
    },
  },
];

export const PROMOTIONS_TILE_PRESETS = TILE_PRESETS.map((tile) => ({
  type: PROMOTIONS_TILE_TYPE,
  ...tile,
}));

export const promotionsTileSchema = createSchema({
  type: PROMOTIONS_TILE_TYPE,
  title: "Promotion tile",
  settings: [
    {
      group: "Image",
      inputs: [
        {
          type: "image",
          name: "image",
          label: "Image",
          // Defaults also apply to saved items. Only a creation preset supplies an image.
          defaultValue: { url: "" },
        },
        {
          type: "position",
          name: "imagePosition",
          label: "Focal position",
          defaultValue: DEFAULT_TILE.imagePosition,
        },
        {
          type: "text",
          name: "imageAltText",
          label: "Alt",
          defaultValue: DEFAULT_TILE.imageAltText,
          helpText: "Leave blank for decorative images.",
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
          defaultValue: DEFAULT_TILE.heading,
        },
        HEADING_LEVEL,
        {
          type: "color",
          name: "headingColor",
          label: "Heading color",
          defaultValue: DEFAULT_TILE.headingColor,
        },
        {
          type: "textarea",
          name: "description",
          label: "Description",
          defaultValue: DEFAULT_TILE.description,
        },
        {
          type: "color",
          name: "descriptionColor",
          label: "Description color",
          defaultValue: DEFAULT_TILE.descriptionColor,
        },
        {
          type: "text",
          name: "ctaLabel",
          label: "CTA label",
          defaultValue: DEFAULT_TILE.ctaLabel,
        },
        {
          type: "url",
          name: "ctaUrl",
          label: "URL",
          defaultValue: DEFAULT_TILE.ctaUrl,
        },
      ],
    },
  ],
  presets: DEFAULT_TILE,
});

export const schema = createSchema({
  type: "promotions-tiles",
  title: "Promotions · Tiles",
  enabled: false,
  childTypes: [PROMOTIONS_TILE_TYPE],
  presets: {
    children: PROMOTIONS_TILE_PRESETS,
  },
});

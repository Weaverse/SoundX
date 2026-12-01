import { createSchema } from "@weaverse/hydrogen/next";
import { SECTION_LAYOUT_INPUTS } from "@/sections/section-layout";

export const SCROLLING_TEXT_TYPES = {
  phrase: "scrolling-text--phrase",
  iconItem: "scrolling-text--icon-item",
} as const;

export const SCROLLING_TEXT_ICONS = {
  volume: "Volume",
  "user-heart": "User Heart",
  dolby: "Dolby",
  sitemap: "Sitemap",
  search: "Search",
} as const;

export const SCROLLING_TEXT_COLORS = {
  background: "#E2D6E3",
  text: "#A98F9B",
  icon: "#D06F6F",
  overlay: "#000000",
};

export type ScrollingTextLayout = "m1" | "m2" | "m3";

const PHRASE = "SOUND BEYOND SURROUND";
const ICON_LABEL = "SURROUND SOUND";
const BACKGROUND = { url: "/sections/scrolling-text/soundbar.png" };
const FOREGROUND = { url: "/sections/scrolling-text/portable-speaker.png" };
const BACKGROUND_ALT = "Soundbar beneath a television";
const FOREGROUND_ALT = "Person holding a portable speaker";

function isImageLayout(data: { layout?: ScrollingTextLayout }) {
  return !data.layout || data.layout === "m1";
}

export const scrollingTextPhraseSchema = createSchema({
  type: SCROLLING_TEXT_TYPES.phrase,
  title: "Phrase",
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "content",
          label: "Phrase",
          defaultValue: PHRASE,
        },
      ],
    },
  ],
  presets: { content: PHRASE },
});

export const scrollingTextIconItemSchema = createSchema({
  type: SCROLLING_TEXT_TYPES.iconItem,
  title: "Icon item",
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "label",
          label: "Label",
          defaultValue: ICON_LABEL,
        },
        {
          type: "select",
          name: "icon",
          label: "Icon",
          defaultValue: "volume",
          configs: {
            options: Object.entries(SCROLLING_TEXT_ICONS).map(
              ([value, label]) => ({
                value,
                label,
              }),
            ),
          },
        },
        {
          type: "select",
          name: "shape",
          label: "Icon shape",
          defaultValue: "circle",
          configs: {
            options: [
              { value: "circle", label: "Circle" },
              { value: "square", label: "Square" },
            ],
          },
        },
        {
          type: "color",
          name: "iconBackground",
          label: "Icon background",
          defaultValue: SCROLLING_TEXT_COLORS.icon,
        },
      ],
    },
  ],
  presets: {
    label: ICON_LABEL,
    icon: "volume",
    shape: "circle",
    iconBackground: SCROLLING_TEXT_COLORS.icon,
  },
});

export const schema = createSchema({
  type: "scrolling-text",
  title: "Scrolling Text",
  childTypes: Object.values(SCROLLING_TEXT_TYPES),
  settings: [
    {
      group: "Layout",
      inputs: [
        {
          type: "select",
          name: "layout",
          label: "Layout",
          defaultValue: "m1",
          configs: {
            options: [
              { value: "m1", label: "M1 · Text over images" },
              { value: "m2", label: "M2 · Text only" },
              { value: "m3", label: "M3 · Icon items" },
            ],
          },
        },
        ...SECTION_LAYOUT_INPUTS.filter(
          (input) => input.name === "verticalPadding",
        ).map((input) => ({
          ...input,
          condition: (data: { layout?: ScrollingTextLayout }) =>
            data.layout === "m2" || data.layout === "m3",
        })),
      ],
    },
    {
      group: "Images",
      inputs: [
        {
          type: "image",
          name: "backgroundImage",
          label: "Background image",
          defaultValue: BACKGROUND,
          condition: isImageLayout,
        },
        {
          type: "text",
          name: "backgroundAlt",
          label: "Background alt text",
          defaultValue: BACKGROUND_ALT,
          condition: isImageLayout,
        },
        {
          type: "position",
          name: "backgroundPosition",
          label: "Background image position",
          defaultValue: "center center",
          condition: isImageLayout,
        },
        {
          type: "image",
          name: "foregroundImage",
          label: "Foreground image",
          defaultValue: FOREGROUND,
          condition: isImageLayout,
        },
        {
          type: "text",
          name: "foregroundAlt",
          label: "Foreground alt text",
          defaultValue: FOREGROUND_ALT,
          condition: isImageLayout,
        },
        {
          type: "position",
          name: "foregroundPosition",
          label: "Foreground image position",
          defaultValue: "center center",
          condition: isImageLayout,
        },
      ],
    },
    {
      group: "Colors",
      inputs: [
        {
          type: "color",
          name: "backgroundColor",
          label: "Background color",
          defaultValue: SCROLLING_TEXT_COLORS.background,
          condition: (data: { layout?: ScrollingTextLayout }) =>
            data.layout === "m2" || data.layout === "m3",
        },
        {
          type: "color",
          name: "textColor",
          label: "Text color",
          defaultValue: SCROLLING_TEXT_COLORS.text,
          condition: (data: { layout?: ScrollingTextLayout }) =>
            data.layout === "m3",
        },
        {
          type: "color",
          name: "overlayColor",
          label: "Overlay color",
          defaultValue: SCROLLING_TEXT_COLORS.overlay,
          condition: isImageLayout,
        },
      ],
    },
  ],
  presets: {
    layout: "m1",
    verticalPadding: "design-default",
    backgroundImage: BACKGROUND,
    backgroundAlt: BACKGROUND_ALT,
    backgroundPosition: "center center",
    foregroundImage: FOREGROUND,
    foregroundAlt: FOREGROUND_ALT,
    foregroundPosition: "center center",
    backgroundColor: SCROLLING_TEXT_COLORS.background,
    textColor: SCROLLING_TEXT_COLORS.text,
    overlayColor: SCROLLING_TEXT_COLORS.overlay,
    children: [
      { type: SCROLLING_TEXT_TYPES.phrase, content: PHRASE },
      {
        type: SCROLLING_TEXT_TYPES.iconItem,
        icon: "volume",
        label: ICON_LABEL,
        shape: "circle",
        iconBackground: SCROLLING_TEXT_COLORS.icon,
      },
      {
        type: SCROLLING_TEXT_TYPES.iconItem,
        icon: "user-heart",
        label: "IMMERSIVE",
        shape: "square",
        iconBackground: "#5D93DA",
      },
      {
        type: SCROLLING_TEXT_TYPES.iconItem,
        icon: "dolby",
        label: "DOLBY ATMOS",
        shape: "circle",
        iconBackground: "#E2C06B",
      },
      {
        type: SCROLLING_TEXT_TYPES.iconItem,
        icon: "sitemap",
        label: ICON_LABEL,
        shape: "square",
        iconBackground: "#6FD0A6",
      },
      {
        type: SCROLLING_TEXT_TYPES.iconItem,
        icon: "search",
        label: ICON_LABEL,
        shape: "circle",
        iconBackground: SCROLLING_TEXT_COLORS.icon,
      },
    ],
  },
});

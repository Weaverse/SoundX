import { createSchema } from "@weaverse/hydrogen/next";
import { headingLevelInput } from "@/sections/heading-level";
import {
  PROMOTIONS_TILE_PRESETS,
  PROMOTIONS_TILE_TYPE,
} from "@/sections/promotions-tiles/schema";

type LayoutSettings = { layout?: ImageWithTextLayout };

type RadiusSettings = LayoutSettings & {
  enableDesktopRadius?: boolean;
  enableMobileRadius?: boolean;
};

export type ImageWithTextLayout = "tiles" | "story";
export const DEFAULT_IMAGE_WITH_TEXT_LAYOUT = "story";

function showsStorySettings(data: LayoutSettings) {
  return data.layout !== "tiles";
}

export type ImageWithTextWidth =
  | "design-default"
  | "full"
  | "stretch"
  | "fixed";

export type ImageWithTextVerticalPadding =
  | "design-default"
  | "none"
  | "small"
  | "medium"
  | "large";

export const IMAGE_WITH_TEXT_DEFAULTS = {
  width: "design-default" as const,
  verticalPadding: "design-default" as const,
  eyebrow: "FEATURED",
  heading:
    "Transforms any room with the finely tuned stereo sound and rich bass.",
  description: "",
  desktopImage: {
    url: "/sections/image-with-text/terrace-speaker.png",
    width: 1254,
    height: 1254,
    altText: "Black speaker on a stone terrace overlooking water",
  },
  mobileImage: { url: "" },
  imageAltText: "",
  buttonLabel: "Discover More",
  buttonUrl: "/collections/new-arrivals",
  enableDesktopRadius: true,
  desktopRadius: 16,
  enableMobileRadius: false,
  mobileRadius: 16,
};

const RADIUS_RANGE = { min: 0, max: 40, step: 1, unit: "px" };

export const DEFAULT_IMAGE_WITH_TEXT_POSITION = "center center";

const IMAGE_POSITION_SETTING = {
  type: "position" as const,
  name: "imagePosition",
  label: "Image position",
  defaultValue: DEFAULT_IMAGE_WITH_TEXT_POSITION,
};

export const IMAGE_WITH_TEXT_STORY_DEFAULTS = {
  eyebrow: IMAGE_WITH_TEXT_DEFAULTS.eyebrow,
  heading:
    "Discover free music, original content, and thousands of live stations.",
  description: "",
  desktopImage: {
    url: "/sections/content-grid/soundbar-dark.png",
    width: 1254,
    height: 1254,
    altText: "Black soundbar below a television",
  },
  buttonLabel: IMAGE_WITH_TEXT_DEFAULTS.buttonLabel,
  buttonUrl: IMAGE_WITH_TEXT_DEFAULTS.buttonUrl,
};

export const IMAGE_WITH_TEXT_TYPE = "image-with-text";
export const IMAGE_WITH_TEXT_BLOCK_TYPES = {
  story: "image-with-text-story",
  image: "image-with-text-image",
  subheading: "image-with-text-subheading",
  heading: "image-with-text-heading",
  paragraph: "image-with-text-paragraph",
  button: "image-with-text-button",
};

const STORY_MODE_SETTING = {
  type: "switch" as const,
  name: "useStoryBlocks",
  defaultValue: false,
  // Persist the tree version without exposing a merchant control.
  condition: () => false,
};

const IMAGE_SETTINGS = {
  group: "Image",
  inputs: [
    {
      type: "image" as const,
      name: "desktopImage",
      label: "Desktop and tablet image",
      defaultValue: IMAGE_WITH_TEXT_DEFAULTS.desktopImage,
    },
    {
      type: "image" as const,
      name: "mobileImage",
      label: "Mobile image",
      helpText: "Uses the desktop image when left empty.",
      defaultValue: IMAGE_WITH_TEXT_DEFAULTS.mobileImage,
    },
    IMAGE_POSITION_SETTING,
    {
      type: "text" as const,
      name: "imageAltText",
      label: "Image alternative text",
      helpText: "Uses the main image's alternative text when left empty.",
      defaultValue: IMAGE_WITH_TEXT_DEFAULTS.imageAltText,
    },
  ],
};

const SUBHEADING_INPUT = {
  type: "text" as const,
  name: "eyebrow",
  label: "Label above heading",
  defaultValue: IMAGE_WITH_TEXT_DEFAULTS.eyebrow,
};

const HEADING_INPUT = {
  type: "text" as const,
  name: "heading",
  label: "Heading",
  defaultValue: IMAGE_WITH_TEXT_DEFAULTS.heading,
};

const PARAGRAPH_INPUT = {
  type: "textarea" as const,
  name: "description",
  label: "Description",
  defaultValue: IMAGE_WITH_TEXT_DEFAULTS.description,
};

const BUTTON_SETTINGS = {
  group: "Button",
  inputs: [
    {
      type: "text" as const,
      name: "buttonLabel",
      label: "Button label",
      defaultValue: IMAGE_WITH_TEXT_DEFAULTS.buttonLabel,
    },
    {
      type: "url" as const,
      name: "buttonUrl",
      label: "Button URL",
      defaultValue: IMAGE_WITH_TEXT_DEFAULTS.buttonUrl,
    },
  ],
};

function legacyRowSettings(primary: boolean) {
  let defaults = primary
    ? IMAGE_WITH_TEXT_DEFAULTS
    : IMAGE_WITH_TEXT_STORY_DEFAULTS;
  return [
    {
      group: "Content",
      inputs: [
        SUBHEADING_INPUT,
        { ...HEADING_INPUT, defaultValue: defaults.heading },
        PARAGRAPH_INPUT,
        headingLevelInput(),
      ],
    },
    {
      group: "Image",
      inputs: primary
        ? IMAGE_SETTINGS.inputs
        : IMAGE_SETTINGS.inputs.flatMap((input) => {
            if (input.name === "mobileImage") return [];
            if (input.type === "image" && input.name === "desktopImage") {
              return [
                {
                  ...input,
                  label: "Desktop image",
                  defaultValue: defaults.desktopImage,
                },
              ];
            }
            return [input];
          }),
    },
    BUTTON_SETTINGS,
  ].map(({ group, inputs }) => ({
    group,
    inputs: inputs.map((input) => ({
      ...input,
      condition: primary
        ? (data: LayoutSettings & { useStoryBlocks?: boolean }) =>
            data.layout !== "tiles" && data.useStoryBlocks !== true
        : (data: { useStoryBlocks?: boolean }) => data.useStoryBlocks !== true,
    })),
  }));
}

function storyPreset(row: typeof IMAGE_WITH_TEXT_STORY_DEFAULTS) {
  return {
    type: IMAGE_WITH_TEXT_BLOCK_TYPES.story,
    useStoryBlocks: true,
    children: [
      {
        type: IMAGE_WITH_TEXT_BLOCK_TYPES.image,
        desktopImage: row.desktopImage,
        mobileImage: IMAGE_WITH_TEXT_DEFAULTS.mobileImage,
        imagePosition: DEFAULT_IMAGE_WITH_TEXT_POSITION,
        imageAltText: IMAGE_WITH_TEXT_DEFAULTS.imageAltText,
      },
      { type: IMAGE_WITH_TEXT_BLOCK_TYPES.subheading, eyebrow: row.eyebrow },
      { type: IMAGE_WITH_TEXT_BLOCK_TYPES.heading, heading: row.heading },
      {
        type: IMAGE_WITH_TEXT_BLOCK_TYPES.paragraph,
        description: row.description,
      },
      {
        type: IMAGE_WITH_TEXT_BLOCK_TYPES.button,
        buttonLabel: row.buttonLabel,
        buttonUrl: row.buttonUrl,
      },
    ],
  };
}

export const IMAGE_WITH_TEXT_STORY_PRESETS = [
  storyPreset(IMAGE_WITH_TEXT_DEFAULTS),
  storyPreset(IMAGE_WITH_TEXT_STORY_DEFAULTS),
  storyPreset({
    ...IMAGE_WITH_TEXT_STORY_DEFAULTS,
    heading:
      "With a tap in the app, tuning technology analyses the unique acoustics.",
    desktopImage: {
      ...IMAGE_WITH_TEXT_STORY_DEFAULTS.desktopImage,
      url: "/sections/image-with-text/headphones-closeup.png",
      altText: "Close-up of black over-ear headphones",
    },
  }),
];

export const schema = createSchema({
  type: IMAGE_WITH_TEXT_TYPE,
  title: "Promotion",
  childTypes: [PROMOTIONS_TILE_TYPE, IMAGE_WITH_TEXT_BLOCK_TYPES.story],
  settings: [
    {
      group: "Layout",
      inputs: [
        {
          type: "select",
          name: "layout",
          label: "Layout",
          defaultValue: DEFAULT_IMAGE_WITH_TEXT_LAYOUT,
          configs: {
            options: [
              { value: "tiles", label: "Tiles (Layout 1)" },
              { value: "story", label: "Story (Layout 2)" },
            ],
          },
        },
        {
          type: "select",
          name: "width",
          label: "Content width",
          defaultValue: IMAGE_WITH_TEXT_DEFAULTS.width,
          condition: showsStorySettings,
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
          defaultValue: IMAGE_WITH_TEXT_DEFAULTS.verticalPadding,
          condition: showsStorySettings,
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
        STORY_MODE_SETTING,
      ],
    },
    ...legacyRowSettings(true),
    {
      group: "Corners",
      inputs: [
        {
          type: "switch",
          name: "enableDesktopRadius",
          label: "Round corners on desktop and tablet",
          defaultValue: IMAGE_WITH_TEXT_DEFAULTS.enableDesktopRadius,
          condition: showsStorySettings,
        },
        {
          type: "range",
          name: "desktopRadius",
          label: "Desktop and tablet corner radius",
          defaultValue: IMAGE_WITH_TEXT_DEFAULTS.desktopRadius,
          configs: RADIUS_RANGE,
          condition: (data: RadiusSettings) =>
            data.layout !== "tiles" && data.enableDesktopRadius !== false,
        },
        {
          type: "switch",
          name: "enableMobileRadius",
          label: "Round corners on mobile",
          defaultValue: IMAGE_WITH_TEXT_DEFAULTS.enableMobileRadius,
          condition: showsStorySettings,
        },
        {
          type: "range",
          name: "mobileRadius",
          label: "Mobile corner radius",
          defaultValue: IMAGE_WITH_TEXT_DEFAULTS.mobileRadius,
          configs: RADIUS_RANGE,
          condition: (data: RadiusSettings) =>
            data.layout !== "tiles" && data.enableMobileRadius !== false,
        },
      ],
    },
  ],
  presets: {
    layout: "tiles",
    width: IMAGE_WITH_TEXT_DEFAULTS.width,
    verticalPadding: IMAGE_WITH_TEXT_DEFAULTS.verticalPadding,
    enableDesktopRadius: IMAGE_WITH_TEXT_DEFAULTS.enableDesktopRadius,
    desktopRadius: IMAGE_WITH_TEXT_DEFAULTS.desktopRadius,
    enableMobileRadius: IMAGE_WITH_TEXT_DEFAULTS.enableMobileRadius,
    mobileRadius: IMAGE_WITH_TEXT_DEFAULTS.mobileRadius,
    useStoryBlocks: true,
    children: [...PROMOTIONS_TILE_PRESETS, ...IMAGE_WITH_TEXT_STORY_PRESETS],
  },
});

export const imageWithTextStorySchema = createSchema({
  type: IMAGE_WITH_TEXT_BLOCK_TYPES.story,
  title: "Story",
  limit: 3,
  childTypes: IMAGE_WITH_TEXT_STORY_PRESETS[0].children.map(({ type }) => type),
  settings: [
    { group: "Content", inputs: [STORY_MODE_SETTING] },
    ...legacyRowSettings(false),
  ],
  presets: {
    useStoryBlocks: true,
    children: IMAGE_WITH_TEXT_STORY_PRESETS[0].children,
  },
});

export const imageWithTextImageSchema = createSchema({
  type: IMAGE_WITH_TEXT_BLOCK_TYPES.image,
  title: "Image",
  limit: 1,
  settings: [IMAGE_SETTINGS],
});

export const imageWithTextSubheadingSchema = createSchema({
  type: IMAGE_WITH_TEXT_BLOCK_TYPES.subheading,
  title: "Subheading",
  limit: 1,
  settings: [{ group: "Content", inputs: [SUBHEADING_INPUT] }],
});

export const imageWithTextHeadingSchema = createSchema({
  type: IMAGE_WITH_TEXT_BLOCK_TYPES.heading,
  title: "Heading",
  limit: 1,
  settings: [
    { group: "Content", inputs: [HEADING_INPUT, headingLevelInput()] },
  ],
});

export const imageWithTextParagraphSchema = createSchema({
  type: IMAGE_WITH_TEXT_BLOCK_TYPES.paragraph,
  title: "Paragraph",
  limit: 1,
  settings: [{ group: "Content", inputs: [PARAGRAPH_INPUT] }],
});

export const imageWithTextButtonSchema = createSchema({
  type: IMAGE_WITH_TEXT_BLOCK_TYPES.button,
  title: "Button",
  limit: 1,
  settings: [BUTTON_SETTINGS],
});

import { createSchema } from "@weaverse/hydrogen/next";

type RadiusSettings = {
  enableDesktopRadius?: boolean;
  enableMobileRadius?: boolean;
};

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

function contentSettings(heading: string) {
  return {
    group: "Content",
    inputs: [
      {
        type: "text" as const,
        name: "eyebrow",
        label: "Label above heading",
        defaultValue: IMAGE_WITH_TEXT_DEFAULTS.eyebrow,
      },
      {
        type: "text" as const,
        name: "heading",
        label: "Heading",
        defaultValue: heading,
      },
      {
        type: "textarea" as const,
        name: "description",
        label: "Description",
        defaultValue: "",
      },
    ],
  };
}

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

export const schema = createSchema({
  type: "image-with-text",
  title: "Image with Text",
  childTypes: ["image-with-text-story"],
  settings: [
    {
      group: "Layout",
      inputs: [
        {
          type: "select",
          name: "width",
          label: "Content width",
          defaultValue: IMAGE_WITH_TEXT_DEFAULTS.width,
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
      ],
    },
    contentSettings(IMAGE_WITH_TEXT_DEFAULTS.heading),
    {
      group: "Image",
      inputs: [
        {
          type: "image",
          name: "desktopImage",
          label: "Desktop and tablet image",
          defaultValue: IMAGE_WITH_TEXT_DEFAULTS.desktopImage,
        },
        {
          type: "image",
          name: "mobileImage",
          label: "Mobile image",
          helpText: "Uses the desktop image when left empty.",
          defaultValue: IMAGE_WITH_TEXT_DEFAULTS.mobileImage,
        },
        IMAGE_POSITION_SETTING,
        {
          type: "text",
          name: "imageAltText",
          label: "Image alternative text",
          helpText: "Uses the main image's alternative text when left empty.",
          defaultValue: IMAGE_WITH_TEXT_DEFAULTS.imageAltText,
        },
      ],
    },
    BUTTON_SETTINGS,
    {
      group: "Corners",
      inputs: [
        {
          type: "switch",
          name: "enableDesktopRadius",
          label: "Round corners on desktop and tablet",
          defaultValue: IMAGE_WITH_TEXT_DEFAULTS.enableDesktopRadius,
        },
        {
          type: "range",
          name: "desktopRadius",
          label: "Desktop and tablet corner radius",
          defaultValue: IMAGE_WITH_TEXT_DEFAULTS.desktopRadius,
          configs: RADIUS_RANGE,
          condition: (data: RadiusSettings) =>
            data.enableDesktopRadius !== false,
        },
        {
          type: "switch",
          name: "enableMobileRadius",
          label: "Round corners on mobile",
          defaultValue: IMAGE_WITH_TEXT_DEFAULTS.enableMobileRadius,
        },
        {
          type: "range",
          name: "mobileRadius",
          label: "Mobile corner radius",
          defaultValue: IMAGE_WITH_TEXT_DEFAULTS.mobileRadius,
          configs: RADIUS_RANGE,
          condition: (data: RadiusSettings) =>
            data.enableMobileRadius !== false,
        },
      ],
    },
  ],
  presets: {
    ...IMAGE_WITH_TEXT_DEFAULTS,
    children: [
      { type: "image-with-text-story", ...IMAGE_WITH_TEXT_STORY_DEFAULTS },
      {
        type: "image-with-text-story",
        ...IMAGE_WITH_TEXT_STORY_DEFAULTS,
        heading:
          "With a tap in the app, tuning technology analyses the unique acoustics.",
        desktopImage: {
          ...IMAGE_WITH_TEXT_STORY_DEFAULTS.desktopImage,
          url: "/sections/image-with-text/headphones-closeup.png",
          altText: "Close-up of black over-ear headphones",
        },
      },
    ],
  },
});

export const imageWithTextStorySchema = createSchema({
  type: "image-with-text-story",
  title: "Desktop story",
  limit: 2,
  settings: [
    contentSettings(IMAGE_WITH_TEXT_STORY_DEFAULTS.heading),
    {
      group: "Image",
      inputs: [
        {
          type: "image",
          name: "desktopImage",
          label: "Desktop image",
          defaultValue: IMAGE_WITH_TEXT_STORY_DEFAULTS.desktopImage,
        },
        IMAGE_POSITION_SETTING,
        {
          type: "text",
          name: "imageAltText",
          label: "Image alternative text",
          defaultValue: IMAGE_WITH_TEXT_DEFAULTS.imageAltText,
        },
      ],
    },
    BUTTON_SETTINGS,
  ],
  presets: IMAGE_WITH_TEXT_STORY_DEFAULTS,
});

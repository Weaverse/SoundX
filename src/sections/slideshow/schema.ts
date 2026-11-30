import { createSchema } from "@weaverse/hydrogen/next";

export type SlidePosition =
  `${"top" | "center" | "bottom"} ${"left" | "center" | "right"}`;

export const SLIDE_DEFAULTS = {
  imagePosition: "center center",
  useDesignOverlay: true,
  overlayOpacity: 24,
} as const;

const DESIGN_DEFAULT = { label: "Design default", value: "design-default" };

export const SLIDE_IMAGE = {
  url: "/sections/image-banner/soundbar.png",
  width: 1672,
  height: 941,
  altText: "",
};

const SLIDE_COPY = {
  desktopImage: SLIDE_IMAGE,
  eyebrow: "New in",
  heading: "Your music, your rules",
  description:
    "Effortless curation and control, together with unmatched audio, makes your home a holistic sonic sanctuary.",
  buttonLabel: "Shop New Arrivals",
  buttonUrl: "",
};

export const SLIDESHOW_HEADING_TYPE = "slideshow-heading";

const CONTENT_MODE = {
  type: "switch" as const,
  name: "useContentBlocks",
  defaultValue: false,
  condition: () => false,
};

function legacyContent(data: { useContentBlocks?: boolean }) {
  return data.useContentBlocks !== true;
}

function slidePreset(copy: typeof SLIDE_COPY) {
  let { eyebrow, heading, description, buttonLabel, buttonUrl } = copy;
  return {
    ...copy,
    useContentBlocks: true,
    children: [
      { type: "slideshow-eyebrow", eyebrow },
      { type: SLIDESHOW_HEADING_TYPE, heading },
      { type: "slideshow-description", description },
      { type: "slideshow-button", buttonLabel, buttonUrl },
    ],
  };
}

export const SLIDESHOW_SLIDE_PRESETS = [
  SLIDE_COPY,
  {
    ...SLIDE_COPY,
    desktopImage: {
      ...SLIDE_IMAGE,
      url: "/sections/image-banner/headphones.png",
    },
    heading: "Hear it all without pause",
    description: "Get more for less on selected brands",
  },
  {
    ...SLIDE_COPY,
    desktopImage: {
      ...SLIDE_IMAGE,
      url: "/sections/image-banner/speaker.png",
    },
    heading: "Your music tuned your way",
    description:
      "Enjoy truly personalized audio with your own unique sound profile. Experience it now for 25% off.",
  },
].map((copy) => ({ type: "slideshow-slide", ...slidePreset(copy) }));

export const schema = createSchema({
  type: "slideshow",
  title: "Slideshow",
  childTypes: ["slideshow-slide"],
  settings: [
    {
      group: "Layout",
      inputs: [
        CONTENT_MODE,
        {
          type: "select",
          name: "layout",
          label: "Layout",
          defaultValue: "side-dots",
          configs: {
            options: [
              { label: "Side dots (Scenario 1)", value: "side-dots" },
              { label: "Centered dots (Scenario 2)", value: "centered-dots" },
            ],
          },
        },
        {
          type: "select",
          name: "height",
          label: "Height",
          defaultValue: DESIGN_DEFAULT.value,
          configs: {
            options: [
              DESIGN_DEFAULT,
              { label: "Small", value: "small" },
              { label: "Medium", value: "medium" },
              { label: "Large", value: "large" },
            ],
          },
        },
      ],
    },
  ],
  presets: {
    layout: "side-dots",
    useContentBlocks: true,
    children: SLIDESHOW_SLIDE_PRESETS,
  },
});

export const slideshowSlideSchema = createSchema({
  type: "slideshow-slide",
  title: "Slide",
  childTypes: [
    "slideshow-eyebrow",
    SLIDESHOW_HEADING_TYPE,
    "slideshow-description",
    "slideshow-button",
  ],
  settings: [
    {
      group: "Layout",
      inputs: [
        {
          type: "select",
          name: "contentWidth",
          label: "Content width",
          defaultValue: DESIGN_DEFAULT.value,
          configs: {
            options: [
              DESIGN_DEFAULT,
              { label: "Full page", value: "full" },
              { label: "Stretch", value: "stretch" },
              { label: "Fixed", value: "fixed" },
            ],
          },
        },
        {
          type: "select",
          name: "verticalPadding",
          label: "Vertical padding",
          defaultValue: DESIGN_DEFAULT.value,
          configs: {
            options: [
              DESIGN_DEFAULT,
              { label: "None", value: "none" },
              { label: "Small", value: "small" },
              { label: "Medium", value: "medium" },
              { label: "Large", value: "large" },
            ],
          },
        },
        {
          type: "select",
          name: "contentPosition",
          label: "Content position",
          defaultValue: DESIGN_DEFAULT.value,
          configs: {
            options: [
              DESIGN_DEFAULT,
              { label: "Top / Left", value: "top left" },
              { label: "Top / Center", value: "top center" },
              { label: "Top / Right", value: "top right" },
              { label: "Center / Left", value: "center left" },
              { label: "Center / Center", value: "center center" },
              { label: "Center / Right", value: "center right" },
              { label: "Bottom / Left", value: "bottom left" },
              { label: "Bottom / Center", value: "bottom center" },
              { label: "Bottom / Right", value: "bottom right" },
            ],
          },
        },
      ],
    },
    {
      group: "Background",
      inputs: [
        {
          type: "image",
          name: "desktopImage",
          label: "Desktop image",
          defaultValue: { url: "" },
        },
        {
          type: "image",
          name: "mobileImage",
          label: "Mobile image",
          defaultValue: { url: "" },
          helpText: "Uses the desktop image if no mobile image is selected.",
        },
        {
          type: "position",
          name: "imagePosition",
          label: "Image position",
          defaultValue: SLIDE_DEFAULTS.imagePosition,
        },
      ],
    },
    {
      group: "Overlay",
      inputs: [
        {
          type: "switch",
          name: "useDesignOverlay",
          label: "Use design overlay",
          defaultValue: SLIDE_DEFAULTS.useDesignOverlay,
        },
        {
          type: "range",
          name: "overlayOpacity",
          label: "Overlay opacity",
          defaultValue: SLIDE_DEFAULTS.overlayOpacity,
          configs: { min: 0, max: 100, step: 1, unit: "%" },
          condition: (data: { useDesignOverlay?: boolean }) =>
            data.useDesignOverlay === false,
        },
      ],
    },
    {
      group: "Content",
      inputs: [
        CONTENT_MODE,
        {
          type: "text",
          name: "eyebrow",
          label: "Label above heading",
          defaultValue: SLIDE_COPY.eyebrow,
          condition: legacyContent,
        },
        {
          type: "text",
          name: "heading",
          label: "Heading",
          defaultValue: SLIDE_COPY.heading,
          condition: legacyContent,
        },
        {
          type: "textarea",
          name: "description",
          label: "Description",
          defaultValue: SLIDE_COPY.description,
          condition: legacyContent,
        },
      ],
    },
    {
      group: "Button",
      inputs: [
        {
          type: "text",
          name: "buttonLabel",
          label: "Button label",
          defaultValue: SLIDE_COPY.buttonLabel,
          condition: legacyContent,
        },
        {
          type: "url",
          name: "buttonUrl",
          label: "Button URL",
          defaultValue: "",
          condition: legacyContent,
        },
      ],
    },
  ],
  presets: slidePreset(SLIDE_COPY),
});

export const slideshowEyebrowSchema = createSchema({
  type: "slideshow-eyebrow",
  title: "Eyebrow",
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "eyebrow",
          label: "Label above heading",
          defaultValue: SLIDE_COPY.eyebrow,
        },
      ],
    },
  ],
  presets: { eyebrow: SLIDE_COPY.eyebrow },
});

export const slideshowHeadingSchema = createSchema({
  type: SLIDESHOW_HEADING_TYPE,
  title: "Heading",
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "heading",
          label: "Heading",
          defaultValue: "",
        },
      ],
    },
  ],
  presets: { heading: SLIDE_COPY.heading },
});

export const slideshowDescriptionSchema = createSchema({
  type: "slideshow-description",
  title: "Description",
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "textarea",
          name: "description",
          label: "Description",
          defaultValue: SLIDE_COPY.description,
        },
      ],
    },
  ],
  presets: { description: SLIDE_COPY.description },
});

export const slideshowButtonSchema = createSchema({
  type: "slideshow-button",
  title: "Button",
  settings: [
    {
      group: "Button",
      inputs: [
        {
          type: "text",
          name: "buttonLabel",
          label: "Button label",
          defaultValue: SLIDE_COPY.buttonLabel,
        },
        {
          type: "url",
          name: "buttonUrl",
          label: "Button URL",
          defaultValue: SLIDE_COPY.buttonUrl,
        },
      ],
    },
  ],
  presets: {
    buttonLabel: SLIDE_COPY.buttonLabel,
    buttonUrl: SLIDE_COPY.buttonUrl,
  },
});

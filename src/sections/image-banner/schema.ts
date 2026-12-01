import { type BasicInput, createSchema } from "@weaverse/hydrogen/next";
import { headingLevelInput } from "@/sections/heading-level";

const DEFAULT_SCROLLING_TEXT = "SOUND BEYOND SURROUND";
export const IMAGE_BANNER_DEFAULTS = {
  imagePosition: "center center",
  useDesignOverlay: true,
  overlayOpacity: 20,
} as const;

const DEFAULT_DESCRIPTION =
  "The everyday, made epic. New Bose QuietComfort Earbuds offer iconic audio, renowned noise cancellation, and a relentless, long-lasting battery — all in a compact, durable package that’s powerful, not precious.";
const DEFAULT_EYEBROW = "FEATURED";
const DEFAULT_HEADING = "New arrivals";
const DEFAULT_PRIMARY_LABEL = "Shop Now";
const DEFAULT_SECONDARY_LABEL = "Shop Headphones";

export const IMAGE_BANNER_BLOCK_TYPES = {
  eyebrow: "image-banner-eyebrow",
  heading: "image-banner-heading",
  description: "image-banner-description",
  primary: "image-banner-primary-cta",
  secondary: "image-banner-secondary-cta",
} as const;

function blockSchema(type: string, title: string, inputs: BasicInput[]) {
  return createSchema({
    type,
    title,
    limit: 1,
    settings: [{ group: "Content", inputs }],
  });
}

function textInput(
  label: string,
  defaultValue: string,
  type: "text" | "textarea" = "text",
): BasicInput {
  return { type, name: "content", label, defaultValue };
}

function actionInputs(defaultValue: string): BasicInput[] {
  return [
    { type: "text", name: "label", label: "Label", defaultValue },
    { type: "url", name: "url", label: "URL", defaultValue: "" },
  ];
}

export const imageBannerEyebrowSchema = blockSchema(
  IMAGE_BANNER_BLOCK_TYPES.eyebrow,
  "Eyebrow",
  [textInput("Eyebrow", DEFAULT_EYEBROW)],
);
export const imageBannerHeadingSchema = blockSchema(
  IMAGE_BANNER_BLOCK_TYPES.heading,
  "Heading",
  [textInput("Heading", DEFAULT_HEADING), headingLevelInput()],
);
export const imageBannerDescriptionSchema = blockSchema(
  IMAGE_BANNER_BLOCK_TYPES.description,
  "Description",
  [textInput("Description", DEFAULT_DESCRIPTION, "textarea")],
);
export const imageBannerPrimarySchema = blockSchema(
  IMAGE_BANNER_BLOCK_TYPES.primary,
  "Primary CTA",
  actionInputs(DEFAULT_PRIMARY_LABEL),
);
export const imageBannerSecondarySchema = blockSchema(
  IMAGE_BANNER_BLOCK_TYPES.secondary,
  "Secondary CTA",
  actionInputs(DEFAULT_SECONDARY_LABEL),
);

export const IMAGE_BANNER_MEDIA = {
  "bottom-split": {
    desktop: {
      url: "/sections/content-grid/speaker-light.png",
      width: 1672,
      height: 941,
    },
    mobile: undefined,
  },
  centered: {
    desktop: {
      url: "/sections/image-banner/speaker.png",
      width: 1672,
      height: 941,
    },
    mobile: {
      url: "/sections/image-banner/soundbar.png",
      width: 1672,
      height: 941,
    },
  },
};

type LayoutSettings = {
  layout?: "bottom-split" | "centered";
  useContentBlocks?: boolean;
};

type OverlaySettings = {
  useDesignOverlay?: boolean;
};

export const schema = createSchema({
  type: "image-banner",
  title: "Image banner",
  childTypes: Object.values(IMAGE_BANNER_BLOCK_TYPES),
  settings: [
    {
      group: "Layout",
      inputs: [
        {
          type: "select",
          name: "layout",
          label: "Layout",
          defaultValue: "bottom-split",
          configs: {
            options: [
              { label: "Bottom split", value: "bottom-split" },
              { label: "Centered", value: "centered" },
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
              { label: "Design default", value: "design-default" },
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
          defaultValue: "design-default",
          configs: {
            options: [
              { label: "Design default", value: "design-default" },
              { label: "None", value: "none" },
              { label: "Small", value: "small" },
              { label: "Medium", value: "medium" },
              { label: "Large", value: "large" },
            ],
          },
        },
      ],
    },
    {
      group: "Images",
      inputs: [
        {
          type: "image",
          name: "image",
          label: "Desktop image",
          defaultValue: { url: "" },
          helpText: "Uses the selected layout's image when left empty.",
        },
        {
          type: "image",
          name: "mobileImage",
          label: "Mobile image",
          defaultValue: { url: "" },
        },
        {
          type: "position",
          name: "imagePosition",
          label: "Image position",
          defaultValue: IMAGE_BANNER_DEFAULTS.imagePosition,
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
          defaultValue: IMAGE_BANNER_DEFAULTS.useDesignOverlay,
        },
        {
          type: "range",
          name: "overlayOpacity",
          label: "Overlay opacity",
          defaultValue: IMAGE_BANNER_DEFAULTS.overlayOpacity,
          configs: { min: 0, max: 100, step: 1, unit: "%" },
          condition: (data: OverlaySettings) => data.useDesignOverlay === false,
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
            "Existing sections use the fields below. To switch to blocks, add them under Image banner and copy your content before turning this on.",
        },
        {
          type: "text",
          name: "eyebrow",
          label: "Label above heading",
          defaultValue: DEFAULT_EYEBROW,
          condition: (data: LayoutSettings) =>
            data.useContentBlocks !== true && data.layout === "centered",
        },
        {
          type: "text",
          name: "heading",
          label: "Heading",
          defaultValue: DEFAULT_HEADING,
          condition: (data: LayoutSettings) => data.useContentBlocks !== true,
        },
        {
          type: "textarea",
          name: "description",
          label: "Description",
          defaultValue: DEFAULT_DESCRIPTION,
          condition: (data: LayoutSettings) =>
            data.useContentBlocks !== true && data.layout !== "centered",
        },
        {
          type: "text",
          name: "scrollingText",
          label: "Scrolling text",
          defaultValue: DEFAULT_SCROLLING_TEXT,
          condition: (data: LayoutSettings) => data.layout === "centered",
        },
        {
          ...headingLevelInput(),
          condition: (data: LayoutSettings) => data.useContentBlocks !== true,
        },
      ],
    },
    {
      group: "Buttons",
      inputs: [
        {
          type: "text",
          name: "buttonLabel",
          label: "First button label",
          defaultValue: DEFAULT_PRIMARY_LABEL,
          condition: (data: LayoutSettings) => data.useContentBlocks !== true,
        },
        {
          type: "url",
          name: "buttonLink",
          label: "First button link",
          defaultValue: "",
          condition: (data: LayoutSettings) => data.useContentBlocks !== true,
        },
        {
          type: "text",
          name: "secondaryButtonLabel",
          label: "Second button label",
          defaultValue: DEFAULT_SECONDARY_LABEL,
          condition: (data: LayoutSettings) =>
            data.useContentBlocks !== true && data.layout === "centered",
        },
        {
          type: "url",
          name: "secondaryButtonLink",
          label: "Second button link",
          defaultValue: "",
          condition: (data: LayoutSettings) =>
            data.useContentBlocks !== true && data.layout === "centered",
        },
      ],
    },
  ],
  presets: {
    layout: "bottom-split",
    useContentBlocks: true,
    scrollingText: DEFAULT_SCROLLING_TEXT,
    children: [
      { type: IMAGE_BANNER_BLOCK_TYPES.eyebrow, content: DEFAULT_EYEBROW },
      { type: IMAGE_BANNER_BLOCK_TYPES.heading, content: DEFAULT_HEADING },
      {
        type: IMAGE_BANNER_BLOCK_TYPES.description,
        content: DEFAULT_DESCRIPTION,
      },
      {
        type: IMAGE_BANNER_BLOCK_TYPES.primary,
        label: DEFAULT_PRIMARY_LABEL,
        url: "",
      },
      {
        type: IMAGE_BANNER_BLOCK_TYPES.secondary,
        label: DEFAULT_SECONDARY_LABEL,
        url: "",
      },
    ],
  },
});

import { createSchema } from "@weaverse/hydrogen/next";

const DEFAULT_SCROLLING_TEXT = "SOUND BEYOND SURROUND";
export const IMAGE_BANNER_DEFAULTS = {
  imagePosition: "center center",
  useDesignOverlay: true,
  overlayOpacity: 20,
} as const;

const DEFAULT_DESCRIPTION =
  "The everyday, made epic. New Bose QuietComfort Earbuds offer iconic audio, renowned noise cancellation, and a relentless, long-lasting battery — all in a compact, durable package that’s powerful, not precious.";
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
};

type OverlaySettings = {
  useDesignOverlay?: boolean;
};

export const schema = createSchema({
  type: "image-banner",
  title: "Image banner",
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
          type: "text",
          name: "eyebrow",
          label: "Label above heading",
          defaultValue: "FEATURED",
          condition: (data: LayoutSettings) => data.layout === "centered",
        },
        {
          type: "text",
          name: "heading",
          label: "Heading",
          defaultValue: "New arrivals",
        },
        {
          type: "textarea",
          name: "description",
          label: "Description",
          defaultValue: DEFAULT_DESCRIPTION,
          condition: (data: LayoutSettings) => data.layout !== "centered",
        },
        {
          type: "text",
          name: "scrollingText",
          label: "Scrolling text",
          defaultValue: DEFAULT_SCROLLING_TEXT,
          condition: (data: LayoutSettings) => data.layout === "centered",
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
          defaultValue: "Shop Now",
        },
        {
          type: "url",
          name: "buttonLink",
          label: "First button link",
          defaultValue: "",
        },
        {
          type: "text",
          name: "secondaryButtonLabel",
          label: "Second button label",
          defaultValue: "Shop Headphones",
          condition: (data: LayoutSettings) => data.layout === "centered",
        },
        {
          type: "url",
          name: "secondaryButtonLink",
          label: "Second button link",
          defaultValue: "",
          condition: (data: LayoutSettings) => data.layout === "centered",
        },
      ],
    },
  ],
  presets: {
    layout: "bottom-split",
    heading: "New arrivals",
    description: DEFAULT_DESCRIPTION,
    eyebrow: "FEATURED",
    secondaryButtonLabel: "Shop Headphones",
    buttonLabel: "Shop Now",
    scrollingText: DEFAULT_SCROLLING_TEXT,
  },
});

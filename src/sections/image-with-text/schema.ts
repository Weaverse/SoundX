import { createSchema } from "@weaverse/hydrogen/next";

type RadiusSettings = {
  enableDesktopRadius?: boolean;
  enableMobileRadius?: boolean;
};

export const IMAGE_WITH_TEXT_DEFAULTS = {
  eyebrow: "FEATURE COLLECTION",
  heading: "Tough and ready",
  description:
    "Dr. Oreo Coke is a MilkyWay aesthetics doctor, world-renowned for her anti-inflammatory philosophy and non-surgical anti-aging approach to a healthy and youthful complexion, firmly rooted in every science-based formula from her eponymous skincare brand.",
  desktopImage: {
    url: "/sections/image-with-text/speaker.png",
    width: 1254,
    height: 1254,
    altText: "Black speaker on a stone coffee table",
  },
  mobileImage: { url: "" },
  imageAltText: "",
  buttonLabel: "Shop New Arrivals",
  buttonUrl: "/collections/new-arrivals",
  enableDesktopRadius: true,
  desktopRadius: 16,
  enableMobileRadius: true,
  mobileRadius: 16,
};

const RADIUS_RANGE = { min: 0, max: 40, step: 1, unit: "px" };

export const schema = createSchema({
  type: "image-with-text",
  title: "Image with Text",
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "eyebrow",
          label: "Label above heading",
          defaultValue: IMAGE_WITH_TEXT_DEFAULTS.eyebrow,
        },
        {
          type: "text",
          name: "heading",
          label: "Heading",
          defaultValue: IMAGE_WITH_TEXT_DEFAULTS.heading,
        },
        {
          type: "textarea",
          name: "description",
          label: "Description",
          defaultValue: IMAGE_WITH_TEXT_DEFAULTS.description,
        },
      ],
    },
    {
      group: "Image",
      inputs: [
        {
          type: "image",
          name: "desktopImage",
          label: "Desktop image",
          defaultValue: IMAGE_WITH_TEXT_DEFAULTS.desktopImage,
        },
        {
          type: "image",
          name: "mobileImage",
          label: "Mobile image",
          helpText: "Uses the desktop image when left empty.",
          defaultValue: IMAGE_WITH_TEXT_DEFAULTS.mobileImage,
        },
        {
          type: "text",
          name: "imageAltText",
          label: "Image alternative text",
          helpText: "Uses the main image's alternative text when left empty.",
          defaultValue: IMAGE_WITH_TEXT_DEFAULTS.imageAltText,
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
          defaultValue: IMAGE_WITH_TEXT_DEFAULTS.buttonLabel,
        },
        {
          type: "url",
          name: "buttonUrl",
          label: "Button URL",
          defaultValue: IMAGE_WITH_TEXT_DEFAULTS.buttonUrl,
        },
      ],
    },
    {
      group: "Corners",
      inputs: [
        {
          type: "switch",
          name: "enableDesktopRadius",
          label: "Round corners on desktop",
          defaultValue: IMAGE_WITH_TEXT_DEFAULTS.enableDesktopRadius,
        },
        {
          type: "range",
          name: "desktopRadius",
          label: "Desktop corner radius",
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
  presets: IMAGE_WITH_TEXT_DEFAULTS,
});

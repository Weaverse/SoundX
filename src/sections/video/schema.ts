import { createSchema } from "@weaverse/hydrogen/next";

type VideoSettings = {
  layout?: "contained" | "full-width";
  enableRadius?: boolean;
  height?: string;
};

export const VIDEO_DEFAULTS = {
  contentWidth: "design-default",
  verticalPadding: "design-default",
  height: "design-default",
  heightOnDesktop: 650,
  contentPosition: "center center",
  overlayOpacity: 25,
  autoplay: true,
} as const;

const DEFAULT_LAYOUT = "contained";
const DEFAULT_HEADING = "Music on the Go";
const DEFAULT_DESCRIPTION = "When you want to experience the world.";
const DEFAULT_BUTTON_LABEL = "Shop Now";
const DEFAULT_EYEBROW = "New in";
const DEFAULT_CORNER_RADIUS = 16;

export const VIDEO_POSTERS = {
  contained: { url: "/sections/video/contained.png", width: 1080, height: 720 },
  "full-width": {
    url: "/sections/video/full-width.png",
    width: 1080,
    height: 720,
  },
};

export const schema = createSchema({
  type: "video",
  title: "Video",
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
              { label: "Contained", value: "contained" },
              { label: "Full width", value: "full-width" },
            ],
          },
        },
        {
          type: "select",
          name: "contentWidth",
          label: "Content width",
          defaultValue: VIDEO_DEFAULTS.contentWidth,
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
          defaultValue: VIDEO_DEFAULTS.verticalPadding,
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
        {
          type: "select",
          name: "height",
          label: "Section height",
          defaultValue: VIDEO_DEFAULTS.height,
          configs: {
            options: [
              { label: "Design default", value: "design-default" },
              { label: "Small", value: "small" },
              { label: "Medium", value: "medium" },
              { label: "Large", value: "large" },
              { label: "Custom", value: "custom" },
            ],
          },
        },
        {
          type: "range",
          name: "heightOnDesktop",
          label: "Height on desktop",
          defaultValue: VIDEO_DEFAULTS.heightOnDesktop,
          configs: { min: 400, max: 800, step: 10, unit: "px" },
          condition: (data: VideoSettings) => data.height === "custom",
        },
        {
          type: "position",
          name: "contentPosition",
          label: "Content position",
          defaultValue: VIDEO_DEFAULTS.contentPosition,
        },
        {
          type: "switch",
          name: "enableRadius",
          label: "Round corners",
          defaultValue: false,
        },
        {
          type: "range",
          name: "cornerRadius",
          label: "Corner radius",
          defaultValue: DEFAULT_CORNER_RADIUS,
          configs: { min: 0, max: 40, step: 1, unit: "px" },
          condition: (data: VideoSettings) => data.enableRadius === true,
        },
      ],
    },
    {
      group: "Media",
      inputs: [
        {
          type: "video",
          name: "video",
          label: "Background video",
          defaultValue: { url: "" },
        },
        {
          type: "image",
          name: "poster",
          label: "Poster image",
          defaultValue: { url: "" },
          helpText: "Uses the selected layout's poster when left empty.",
        },
        {
          type: "image",
          name: "mobilePoster",
          label: "Mobile poster image",
          defaultValue: { url: "" },
        },
        {
          type: "range",
          name: "overlayOpacity",
          label: "Overlay opacity",
          defaultValue: VIDEO_DEFAULTS.overlayOpacity,
          configs: { min: 0, max: 100, step: 1, unit: "%" },
        },
        {
          type: "switch",
          name: "autoplay",
          label: "Autoplay",
          defaultValue: VIDEO_DEFAULTS.autoplay,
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
          defaultValue: DEFAULT_EYEBROW,
          condition: (data: VideoSettings) => data.layout === "full-width",
        },
        {
          type: "text",
          name: "heading",
          label: "Heading",
          defaultValue: DEFAULT_HEADING,
        },
        {
          type: "textarea",
          name: "description",
          label: "Description",
          defaultValue: DEFAULT_DESCRIPTION,
        },
        {
          type: "text",
          name: "buttonLabel",
          label: "Button label",
          defaultValue: DEFAULT_BUTTON_LABEL,
        },
        {
          type: "url",
          name: "buttonUrl",
          label: "Button URL",
          defaultValue: "",
        },
      ],
    },
  ],
  presets: {
    layout: DEFAULT_LAYOUT,
    enableRadius: true,
    cornerRadius: DEFAULT_CORNER_RADIUS,
    heading: DEFAULT_HEADING,
    description: DEFAULT_DESCRIPTION,
    buttonLabel: DEFAULT_BUTTON_LABEL,
    eyebrow: DEFAULT_EYEBROW,
  },
});

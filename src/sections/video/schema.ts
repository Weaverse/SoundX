import { createSchema } from "@weaverse/hydrogen/next";
import { headingLevelInput } from "@/sections/heading-level";
import {
  VIDEO_CONTENT_CHILD_TYPES,
  VIDEO_CONTENT_PRESETS,
  VIDEO_COPY,
} from "./block-schemas";

type VideoSettings = {
  layout?: "contained" | "full-width";
  enableRadius?: boolean;
  height?: string;
  useContentBlocks?: boolean;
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
  childTypes: VIDEO_CONTENT_CHILD_TYPES,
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
          type: "switch",
          name: "useContentBlocks",
          label: "Use content blocks",
          // The SDK overlays saved data on input defaults. New presets opt in.
          defaultValue: false,
          helpText:
            "Existing sections use the fields below. Add blocks directly under Video and copy your text and link before switching to blocks.",
        },
        {
          type: "text",
          name: "eyebrow",
          label: "Label above heading",
          defaultValue: VIDEO_COPY.subheading,
          condition: (data: VideoSettings) =>
            data.useContentBlocks !== true && data.layout === "full-width",
        },
        {
          type: "text",
          name: "heading",
          label: "Heading",
          defaultValue: VIDEO_COPY.heading,
          condition: (data: VideoSettings) => data.useContentBlocks !== true,
        },
        {
          type: "textarea",
          name: "description",
          label: "Description",
          defaultValue: VIDEO_COPY.paragraph,
          condition: (data: VideoSettings) => data.useContentBlocks !== true,
        },
        {
          type: "text",
          name: "buttonLabel",
          label: "Button label",
          defaultValue: VIDEO_COPY.button,
          condition: (data: VideoSettings) => data.useContentBlocks !== true,
        },
        {
          type: "url",
          name: "buttonUrl",
          label: "Button URL",
          defaultValue: "",
          condition: (data: VideoSettings) => data.useContentBlocks !== true,
        },
        {
          ...headingLevelInput(),
          condition: (data: VideoSettings) => data.useContentBlocks !== true,
        },
      ],
    },
  ],
  presets: {
    layout: DEFAULT_LAYOUT,
    enableRadius: true,
    cornerRadius: DEFAULT_CORNER_RADIUS,
    useContentBlocks: true,
    children: VIDEO_CONTENT_PRESETS,
  },
});

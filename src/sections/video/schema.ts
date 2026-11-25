import { createSchema } from "@weaverse/hydrogen/next";

type VideoSettings = {
  layout?: "contained" | "full-width";
  enableRadius?: boolean;
};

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

import { type BasicInput, createSchema } from "@weaverse/hydrogen/next";
import { headingLevelInput } from "@/sections/heading-level";

export const VIDEO_COPY = {
  subheading: "New in",
  heading: "Music on the Go",
  paragraph: "When you want to experience the world.",
  button: "Shop Now",
};

export const VIDEO_BLOCK_TYPES = {
  content: "video-content",
  subheading: "video-subheading",
  heading: "video-heading",
  paragraph: "video-paragraph",
  button: "video-button",
};

const CONTAINED_TEXT_COLOR: BasicInput = {
  type: "color",
  name: "textColor",
  label: "Text color",
  defaultValue: "#FFFFFF",
  helpText: "Applies to the Contained layout.",
};

export const VIDEO_CONTENT_PRESETS = [
  { type: VIDEO_BLOCK_TYPES.subheading, content: VIDEO_COPY.subheading },
  { type: VIDEO_BLOCK_TYPES.heading, content: VIDEO_COPY.heading },
  { type: VIDEO_BLOCK_TYPES.paragraph, content: VIDEO_COPY.paragraph },
  { type: VIDEO_BLOCK_TYPES.button, label: VIDEO_COPY.button, url: "" },
];

export const VIDEO_CONTENT_CHILD_TYPES = VIDEO_CONTENT_PRESETS.map(
  ({ type }) => type,
);

// Keep the old wrapper registered for pages saved with nested Video blocks.
export const videoContentSchema = createSchema({
  type: VIDEO_BLOCK_TYPES.content,
  title: "Content",
  limit: 1,
  childTypes: VIDEO_CONTENT_CHILD_TYPES,
});

export const videoSubheadingSchema = createSchema({
  type: VIDEO_BLOCK_TYPES.subheading,
  title: "Subheading",
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "content",
          label: "Subheading",
          defaultValue: VIDEO_COPY.subheading,
        },
        {
          type: "switch",
          name: "showInContained",
          label: "Show in Contained layout",
          defaultValue: false,
        },
      ],
    },
  ],
});

export const videoHeadingSchema = createSchema({
  type: VIDEO_BLOCK_TYPES.heading,
  title: "Heading",
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "content",
          label: "Heading",
          defaultValue: VIDEO_COPY.heading,
        },
        headingLevelInput("level"),
        CONTAINED_TEXT_COLOR,
      ],
    },
  ],
});

export const videoParagraphSchema = createSchema({
  type: VIDEO_BLOCK_TYPES.paragraph,
  title: "Paragraph",
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "textarea",
          name: "content",
          label: "Paragraph",
          defaultValue: VIDEO_COPY.paragraph,
        },
        CONTAINED_TEXT_COLOR,
      ],
    },
  ],
});

export const videoButtonSchema = createSchema({
  type: VIDEO_BLOCK_TYPES.button,
  title: "Button",
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "label",
          label: "Label",
          defaultValue: VIDEO_COPY.button,
        },
        { type: "url", name: "url", label: "URL", defaultValue: "" },
        {
          type: "range",
          name: "horizontalPadding",
          label: "Horizontal padding",
          defaultValue: 20,
          configs: { min: 0, max: 40, step: 1, unit: "px" },
          helpText: "Applies to the Contained layout.",
        },
      ],
    },
  ],
});

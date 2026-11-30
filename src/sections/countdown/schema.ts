import { createSchema } from "@weaverse/hydrogen/next";
import { headingLevelInput } from "@/sections/heading-level";
import { SECTION_LAYOUT_INPUTS } from "@/sections/section-layout";

export type CountdownLayout = "full-width" | "image-beside" | "bar";
export type CountdownExpiration = "hide-section" | "show-zero";

export const COUNTDOWN_DEFAULTS = {
  layout: "full-width" as CountdownLayout,
  heading: "Limited Sale Offers",
  description: "Upto 50% including Best Sellers",
  endDate: "",
  endTime: "23:59",
  timeZone: "UTC",
  expiredBehavior: "hide-section" as CountdownExpiration,
  desktopImage: { url: "" },
  mobileImage: { url: "" },
  buttonLabel: "Shop Now",
  buttonUrl: "",
};

function usesImages(data: { layout?: CountdownLayout }) {
  return data.layout !== "bar";
}

function usesLegacyContent(data: { useContentBlocks?: boolean }) {
  return data.useContentBlocks !== true;
}

export const COUNTDOWN_BLOCK_TYPES = {
  heading: "countdown--heading",
  timer: "countdown--timer",
  paragraph: "countdown--paragraph",
  button: "countdown--button",
};

const TEXT_COLOR_INPUT = {
  type: "color" as const,
  name: "textColor",
  label: "Text color",
  defaultValue: "",
  helpText:
    "Applies to the banner and split layouts. Leave empty for the design color. The countdown bar uses Theme Settings.",
};

export const countdownHeadingSchema = createSchema({
  type: COUNTDOWN_BLOCK_TYPES.heading,
  title: "Heading",
  limit: 1,
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "content",
          label: "Heading",
          defaultValue: COUNTDOWN_DEFAULTS.heading,
        },
        headingLevelInput(),
        TEXT_COLOR_INPUT,
      ],
    },
  ],
});

export const countdownTimerSchema = createSchema({
  type: COUNTDOWN_BLOCK_TYPES.timer,
  title: "Timer",
  limit: 1,
});

export const countdownParagraphSchema = createSchema({
  type: COUNTDOWN_BLOCK_TYPES.paragraph,
  title: "Paragraph",
  limit: 1,
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "textarea",
          name: "content",
          label: "Paragraph",
          defaultValue: COUNTDOWN_DEFAULTS.description,
        },
        TEXT_COLOR_INPUT,
      ],
    },
  ],
});

export const countdownButtonSchema = createSchema({
  type: COUNTDOWN_BLOCK_TYPES.button,
  title: "Button",
  limit: 1,
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "label",
          label: "Button label",
          defaultValue: COUNTDOWN_DEFAULTS.buttonLabel,
        },
        {
          type: "url",
          name: "url",
          label: "Button URL",
          defaultValue: COUNTDOWN_DEFAULTS.buttonUrl,
        },
      ],
    },
  ],
});

export const schema = createSchema({
  type: "countdown",
  title: "Countdown",
  childTypes: Object.values(COUNTDOWN_BLOCK_TYPES),
  settings: [
    {
      group: "Layout",
      inputs: [
        {
          type: "select",
          name: "layout",
          label: "Layout",
          defaultValue: COUNTDOWN_DEFAULTS.layout,
          configs: {
            options: [
              { label: "Full-width banner (Scenario 1)", value: "full-width" },
              {
                label: "Image beside countdown (Scenario 2)",
                value: "image-beside",
              },
              { label: "Countdown bar (Scenario 3)", value: "bar" },
            ],
          },
        },
        ...SECTION_LAYOUT_INPUTS,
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
            "For an existing section, add blocks and copy your content before switching.",
        },
        {
          type: "text",
          name: "heading",
          label: "Heading",
          defaultValue: COUNTDOWN_DEFAULTS.heading,
          condition: usesLegacyContent,
        },
        { ...headingLevelInput(), condition: usesLegacyContent },
        {
          type: "textarea",
          name: "description",
          label: "Description",
          defaultValue: COUNTDOWN_DEFAULTS.description,
          condition: usesLegacyContent,
        },
      ],
    },
    {
      group: "Schedule",
      inputs: [
        {
          type: "datepicker",
          name: "endDate",
          label: "End date",
          defaultValue: COUNTDOWN_DEFAULTS.endDate,
          helpText: "Choose the day the offer ends.",
        },
        {
          type: "text",
          name: "endTime",
          label: "End time",
          defaultValue: COUNTDOWN_DEFAULTS.endTime,
          helpText: "Use 24-hour time, for example 23:59.",
        },
        {
          type: "select",
          name: "timeZone",
          label: "Time zone",
          defaultValue: COUNTDOWN_DEFAULTS.timeZone,
          configs: {
            options: [
              { label: "UTC", value: "UTC" },
              { label: "Vietnam", value: "Asia/Ho_Chi_Minh" },
              { label: "US Eastern", value: "America/New_York" },
              { label: "US Central", value: "America/Chicago" },
              { label: "US Mountain", value: "America/Denver" },
              { label: "US Pacific", value: "America/Los_Angeles" },
            ],
          },
        },
        {
          type: "select",
          name: "expiredBehavior",
          label: "When the countdown ends",
          defaultValue: COUNTDOWN_DEFAULTS.expiredBehavior,
          configs: {
            options: [
              { label: "Hide the section", value: "hide-section" },
              { label: "Keep the section and show zero", value: "show-zero" },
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
          name: "desktopImage",
          label: "Desktop image",
          defaultValue: COUNTDOWN_DEFAULTS.desktopImage,
          helpText: "Uses the selected layout's default image when left empty.",
          condition: usesImages,
        },
        {
          type: "image",
          name: "mobileImage",
          label: "Mobile image",
          defaultValue: COUNTDOWN_DEFAULTS.mobileImage,
          helpText:
            "Uses your desktop image or the selected layout's default image when left empty.",
          condition: usesImages,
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
          defaultValue: COUNTDOWN_DEFAULTS.buttonLabel,
          condition: usesLegacyContent,
        },
        {
          type: "url",
          name: "buttonUrl",
          label: "Button URL",
          defaultValue: COUNTDOWN_DEFAULTS.buttonUrl,
          condition: usesLegacyContent,
        },
      ],
    },
  ],
  presets: {
    ...COUNTDOWN_DEFAULTS,
    useContentBlocks: true,
    children: [
      {
        type: COUNTDOWN_BLOCK_TYPES.heading,
        content: COUNTDOWN_DEFAULTS.heading,
      },
      { type: COUNTDOWN_BLOCK_TYPES.timer },
      {
        type: COUNTDOWN_BLOCK_TYPES.paragraph,
        content: COUNTDOWN_DEFAULTS.description,
      },
      {
        type: COUNTDOWN_BLOCK_TYPES.button,
        label: COUNTDOWN_DEFAULTS.buttonLabel,
        url: COUNTDOWN_DEFAULTS.buttonUrl,
      },
    ],
  },
});

import { createSchema } from "@weaverse/hydrogen/next";

const DEFAULT_SCROLLING_TEXT = "SOUND BEYOND SURROUND";

type LayoutSettings = {
  layout?: "bottom-split" | "centered";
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
      ],
    },
    {
      group: "Images",
      inputs: [
        { type: "image", name: "image", label: "Desktop image" },
        { type: "image", name: "mobileImage", label: "Mobile image" },
      ],
    },
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "eyebrow",
          label: "Label above heading",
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
          defaultValue:
            "The everyday, made epic. New Bose QuietComfort Earbuds offer iconic audio, renowned noise cancellation, and a relentless, long-lasting battery — all in a compact, durable package that’s powerful, not precious.",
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
        },
        {
          type: "text",
          name: "secondaryButtonLabel",
          label: "Second button label",
          condition: (data: LayoutSettings) => data.layout === "centered",
        },
        {
          type: "url",
          name: "secondaryButtonLink",
          label: "Second button link",
          condition: (data: LayoutSettings) => data.layout === "centered",
        },
      ],
    },
  ],
  presets: {
    layout: "bottom-split",
    heading: "New arrivals",
    buttonLabel: "Shop Now",
    scrollingText: DEFAULT_SCROLLING_TEXT,
  },
});

import { createSchema } from "@weaverse/hydrogen/next";

type ContentGridSettings = {
  enableZoom?: boolean;
  showBanner?: boolean;
};

export const schema = createSchema({
  type: "content-grid",
  title: "Content Grid",
  childTypes: ["content-grid-item"],
  settings: [
    {
      group: "Heading",
      inputs: [
        {
          type: "text",
          name: "heading",
          label: "Heading",
          defaultValue: "Best sellers of the week",
        },
        {
          type: "text",
          name: "linkLabel",
          label: "Link label",
          defaultValue: "View all products",
        },
        { type: "url", name: "linkUrl", label: "Link URL" },
      ],
    },
    {
      group: "Animation",
      inputs: [
        {
          type: "switch",
          name: "enableZoom",
          label: "Zoom images on desktop hover",
          defaultValue: true,
        },
        {
          type: "range",
          name: "animationDuration",
          label: "Zoom duration",
          defaultValue: 500,
          configs: { min: 200, max: 1000, step: 50, unit: "ms" },
          condition: (data: ContentGridSettings) => data.enableZoom !== false,
        },
      ],
    },
    {
      group: "Promotion banner",
      inputs: [
        {
          type: "switch",
          name: "showBanner",
          label: "Show promotion banner on desktop",
          defaultValue: true,
        },
        {
          type: "image",
          name: "bannerImage",
          label: "Banner image",
          condition: (data: ContentGridSettings) => data.showBanner !== false,
        },
        {
          type: "text",
          name: "bannerAltText",
          label: "Banner image alternative text",
          condition: (data: ContentGridSettings) => data.showBanner !== false,
        },
        {
          type: "textarea",
          name: "bannerHeading",
          label: "Banner heading",
          defaultValue: "Save up to 30% on your favorite supplies.",
          condition: (data: ContentGridSettings) => data.showBanner !== false,
        },
        {
          type: "textarea",
          name: "bannerDescription",
          label: "Banner description",
          defaultValue: "The latest styles at the best prices.",
          condition: (data: ContentGridSettings) => data.showBanner !== false,
        },
        {
          type: "text",
          name: "bannerButtonLabel",
          label: "Banner button label",
          defaultValue: "Shop Collection",
          condition: (data: ContentGridSettings) => data.showBanner !== false,
        },
        {
          type: "url",
          name: "bannerButtonUrl",
          label: "Banner button URL",
          condition: (data: ContentGridSettings) => data.showBanner !== false,
        },
      ],
    },
  ],
  presets: {
    heading: "Best sellers of the week",
    linkLabel: "View all products",
    enableZoom: true,
    animationDuration: 500,
    showBanner: true,
    bannerHeading: "Save up to 30% on your favorite supplies.",
    bannerDescription: "The latest styles at the best prices.",
    bannerButtonLabel: "Shop Collection",
  },
});

export const contentGridItemSchema = createSchema({
  type: "content-grid-item",
  title: "Content Grid item",
  settings: [
    {
      group: "Images",
      inputs: [
        { type: "image", name: "image", label: "Desktop image" },
        {
          type: "image",
          name: "mobileImage",
          label: "Mobile image (optional)",
        },
        { type: "text", name: "altText", label: "Image alternative text" },
      ],
    },
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "heading",
          label: "Heading",
          defaultValue: "Speakers",
        },
        { type: "url", name: "linkUrl", label: "Link URL" },
      ],
    },
  ],
  presets: { heading: "Speakers" },
});

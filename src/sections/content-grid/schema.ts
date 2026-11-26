import { createSchema } from "@weaverse/hydrogen/next";

const GRID_IMAGES = [
  { url: "/sections/content-grid/speaker-light.png", width: 1672, height: 941 },
  { url: "/sections/accordion/headphones.png", width: 1254, height: 1254 },
  { url: "/sections/content-grid/speaker-dark.png", width: 1254, height: 1254 },
  {
    url: "/sections/content-grid/soundbar-light.png",
    width: 1254,
    height: 1254,
  },
  {
    url: "/sections/content-grid/soundbar-dark.png",
    width: 1254,
    height: 1254,
  },
];

export const PROMOTION_IMAGE = {
  url: "/sections/content-grid/promotion.png",
  width: 1254,
  height: 1254,
};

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
      group: "Layout",
      inputs: [
        {
          type: "select",
          name: "contentWidth",
          label: "Content width",
          defaultValue: "design-default",
          configs: {
            options: [
              { value: "design-default", label: "Design default" },
              { value: "full", label: "Full page" },
              { value: "stretch", label: "Stretch" },
              { value: "fixed", label: "Fixed" },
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
              { value: "design-default", label: "Design default" },
              { value: "none", label: "None" },
              { value: "small", label: "Small" },
              { value: "medium", label: "Medium" },
              { value: "large", label: "Large" },
            ],
          },
        },
      ],
    },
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
        { type: "url", name: "linkUrl", label: "Link URL", defaultValue: "" },
      ],
    },
    {
      group: "Animation",
      inputs: [
        {
          type: "switch",
          name: "enableZoom",
          label: "Zoom images on tablet and desktop",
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
          defaultValue: PROMOTION_IMAGE,
          condition: (data: ContentGridSettings) => data.showBanner !== false,
        },
        {
          type: "text",
          name: "bannerAltText",
          label: "Banner image alternative text",
          defaultValue: "",
          condition: (data: ContentGridSettings) => data.showBanner !== false,
        },
        {
          type: "position",
          name: "bannerImagePosition",
          label: "Banner image position",
          defaultValue: "center center",
          condition: (data: ContentGridSettings) => data.showBanner !== false,
        },
        {
          type: "range",
          name: "bannerOverlayOpacity",
          label: "Banner overlay opacity",
          defaultValue: 0,
          configs: { min: 0, max: 100, step: 1, unit: "%" },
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
          defaultValue: "",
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
    bannerImage: PROMOTION_IMAGE,
    children: GRID_IMAGES.map((image) => ({
      type: "content-grid-item",
      image,
      heading: "Speakers",
    })),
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
        {
          type: "image",
          name: "image",
          label: "Desktop image",
          defaultValue: GRID_IMAGES[0],
        },
        {
          type: "image",
          name: "mobileImage",
          label: "Mobile image (optional)",
          defaultValue: { url: "" },
        },
        {
          type: "text",
          name: "altText",
          label: "Image alternative text",
          defaultValue: "",
        },
        {
          type: "position",
          name: "imagePosition",
          label: "Image position",
          defaultValue: "center center",
        },
        {
          type: "range",
          name: "overlayOpacity",
          label: "Overlay opacity",
          defaultValue: 0,
          configs: { min: 0, max: 100, step: 1, unit: "%" },
        },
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
        { type: "url", name: "linkUrl", label: "Link URL", defaultValue: "" },
      ],
    },
  ],
  presets: { heading: "Speakers", image: GRID_IMAGES[0] },
});

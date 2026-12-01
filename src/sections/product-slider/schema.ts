import { createSchema } from "@weaverse/hydrogen/next";
import { headingLevelInput } from "@/sections/heading-level";

export const PRODUCT_SLIDER_TYPES = {
  root: "product-slider",
  banner: "product-slider--banner",
  eyebrow: "product-slider--banner-eyebrow",
  heading: "product-slider--banner-heading",
  product: "product-slider--product",
};

export const PRODUCT_SLIDER_DEFAULTS = {
  image: { url: "/sections/image-with-text/terrace-speaker.png" },
  textColor: "#FFFFFF",
  overlay: 20,
  reviewCountColor: "#000000",
  availabilityColor: "#1B73E8",
};

const BANNER_CONTENT = [
  { type: PRODUCT_SLIDER_TYPES.eyebrow, text: "NEW ARRIVALS" },
  { type: PRODUCT_SLIDER_TYPES.heading, text: "Speakers" },
];

export const schema = createSchema({
  type: PRODUCT_SLIDER_TYPES.root,
  title: "Product Slider",
  childTypes: [PRODUCT_SLIDER_TYPES.banner, PRODUCT_SLIDER_TYPES.product],
  settings: [
    {
      group: "Product cards",
      inputs: [
        headingLevelInput("productHeadingLevel", "Product title heading level"),
        {
          type: "color",
          name: "reviewCountColor",
          label: "Review count color",
          defaultValue: PRODUCT_SLIDER_DEFAULTS.reviewCountColor,
        },
        {
          type: "color",
          name: "availabilityColor",
          label: "Availability text color",
          defaultValue: PRODUCT_SLIDER_DEFAULTS.availabilityColor,
        },
      ],
    },
  ],
  presets: {
    children: [
      { type: PRODUCT_SLIDER_TYPES.banner, children: BANNER_CONTENT },
      { type: PRODUCT_SLIDER_TYPES.product, product: null },
    ],
  },
});

export const productSliderBannerSchema = createSchema({
  type: PRODUCT_SLIDER_TYPES.banner,
  title: "Banner",
  limit: 1,
  childTypes: BANNER_CONTENT.map(({ type }) => type),
  settings: [
    {
      group: "Banner",
      inputs: [
        {
          type: "image",
          name: "image",
          label: "Image",
          defaultValue: PRODUCT_SLIDER_DEFAULTS.image,
        },
        {
          type: "text",
          name: "altText",
          label: "Image alternative text",
          defaultValue: "",
        },
        {
          type: "color",
          name: "textColor",
          label: "Banner text color",
          defaultValue: PRODUCT_SLIDER_DEFAULTS.textColor,
        },
        {
          type: "range",
          name: "overlay",
          label: "Overlay opacity",
          defaultValue: PRODUCT_SLIDER_DEFAULTS.overlay,
          configs: { min: 0, max: 100, step: 1, unit: "%" },
        },
      ],
    },
  ],
  presets: { children: BANNER_CONTENT },
});

export const productSliderEyebrowSchema = createSchema({
  type: PRODUCT_SLIDER_TYPES.eyebrow,
  title: "Eyebrow",
  limit: 1,
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "text",
          label: "Eyebrow",
          defaultValue: BANNER_CONTENT[0].text,
        },
      ],
    },
  ],
});

export const productSliderHeadingSchema = createSchema({
  type: PRODUCT_SLIDER_TYPES.heading,
  title: "Heading",
  limit: 1,
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "text",
          label: "Heading",
          defaultValue: BANNER_CONTENT[1].text,
        },
        headingLevelInput(),
      ],
    },
  ],
});

export const productSliderProductSchema = createSchema({
  type: PRODUCT_SLIDER_TYPES.product,
  title: "Product",
  limit: 20,
  settings: [
    {
      group: "Product",
      inputs: [
        {
          type: "product",
          name: "product",
          label: "Product",
          defaultValue: null,
          shouldRevalidate: true,
        },
      ],
    },
  ],
});

import { createSchema } from "@weaverse/hydrogen/next";

import { headingLevelInput } from "@/sections/heading-level";

export const ADS_BANNER_TYPE = "ads--banner";
export type AdsBackground = "image" | "blue-diamond" | "beige-diamond";

const DEFAULT_TITLE = "Your favorite electronics";
const DEFAULT_DESCRIPTION = "The latest styles at the best prices.";
const DEFAULT_CTA = "Shop Collection";

export const bannerSchema = createSchema({
  type: ADS_BANNER_TYPE,
  title: "Banner item",
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "title",
          label: "Heading",
          defaultValue: DEFAULT_TITLE,
        },
        headingLevelInput(),
        {
          type: "textarea",
          name: "description",
          label: "Description",
          defaultValue: DEFAULT_DESCRIPTION,
        },
        {
          type: "text",
          name: "ctaLabel",
          label: "CTA label",
          defaultValue: DEFAULT_CTA,
        },
        {
          type: "collection",
          name: "collection",
          label: "Collection",
          defaultValue: null,
          shouldRevalidate: true,
        },
      ],
    },
    {
      group: "Background",
      inputs: [
        {
          type: "select",
          name: "background",
          label: "Background",
          defaultValue: "image",
          configs: {
            options: [
              { value: "image", label: "Image" },
              { value: "blue-diamond", label: "Blue diamond" },
              { value: "beige-diamond", label: "Beige diamond" },
            ],
          },
        },
        {
          type: "image",
          name: "image",
          label: "Image",
          defaultValue: null,
          condition: (data: { background?: AdsBackground }) =>
            data.background === "image",
        },
        {
          type: "position",
          name: "imagePosition",
          label: "Image position",
          defaultValue: "center center",
          condition: (data: { background?: AdsBackground }) =>
            data.background === "image",
        },
        {
          type: "range",
          name: "overlayOpacity",
          label: "Overlay opacity",
          defaultValue: 16,
          configs: { min: 0, max: 100, step: 1, unit: "%" },
          condition: (data: { background?: AdsBackground }) =>
            data.background === "image",
        },
      ],
    },
  ],
  presets: {
    background: "image",
    image: null,
    imagePosition: "center center",
    overlayOpacity: 16,
    title: DEFAULT_TITLE,
    headingLevel: "design-default",
    description: DEFAULT_DESCRIPTION,
    ctaLabel: DEFAULT_CTA,
    collection: null,
  },
});

export const schema = createSchema({
  type: "ads",
  title: "Ads",
  childTypes: [ADS_BANNER_TYPE],
  enabled: ({ group, page }) =>
    group === "body" && page.type === "COLLECTION_LIST",
  settings: [
    {
      group: "Layout",
      inputs: [
        {
          type: "select",
          name: "contentWidth",
          label: "Content width",
          defaultValue: "fixed",
          configs: {
            options: [
              { value: "fixed", label: "Fixed" },
              { value: "full-width", label: "Full width" },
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
              { value: "small", label: "Small" },
              { value: "large", label: "Large" },
            ],
          },
        },
        {
          type: "switch",
          name: "roundedCorners",
          label: "Rounded corners",
          defaultValue: true,
        },
        {
          type: "switch",
          name: "hoverZoom",
          label: "Hover zoom",
          defaultValue: false,
        },
      ],
    },
  ],
  presets: {
    contentWidth: "fixed",
    verticalPadding: "design-default",
    roundedCorners: true,
    hoverZoom: false,
    children: [
      {
        ...bannerSchema.presets,
        type: ADS_BANNER_TYPE,
        background: "image",
        image: {
          url: "/sections/image-banner/speaker.png",
          width: 1672,
          height: 941,
        },
        title: "Save up to 30% on your favourite school supplies.",
      },
      {
        ...bannerSchema.presets,
        type: ADS_BANNER_TYPE,
        background: "blue-diamond",
        title: "Autumn season sale upto 50%",
      },
      {
        ...bannerSchema.presets,
        type: ADS_BANNER_TYPE,
        background: "beige-diamond",
        title: DEFAULT_TITLE,
      },
    ],
  },
});

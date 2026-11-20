import { createSchema } from "@weaverse/hydrogen/next";

type FeaturedProductSettings = { layout?: "purchase" | "specifications" };

export const DEFAULT_SHIPPING_MESSAGE = "Free shipping on orders over $100!";

const SPEC_HEADING = "Product Specifications";
const SPEC_DESCRIPTION =
  "Every component, measurement, and material engineered to deliver breathtaking, unfiltered acoustics in any environment.";
const SPEC_NOTE =
  "All wireless performance metrics were measured in optimal lab conditions. Actual battery playtime may vary depending on volume level, audio source, and temperature. Includes 2-year manufacturer warranty.";

const SPEC_GROUPS = [
  {
    heading: "Sound & Acoustics",
    rows: [
      ["Driver Size", "2 x 40mm Full Range Drivers, Dual Passive Radiators"],
      ["Frequency Range", "45Hz - 20,000Hz"],
      ["Max Volume", "93 dB SPL @ 1m"],
    ],
  },
  {
    heading: "Connectivity & Smart Features",
    rows: [
      ["Bluetooth Version", "v5.3 LE Audio (aptX Adaptive Compatible)"],
      ["Wi-Fi", "Dual-band (2.4 GHz & 5 GHz) 802.11 a/b/g/n/ac"],
      ["AirPlay Support", "Apple AirPlay 2 & Spotify Connect integrated"],
    ],
  },
  {
    heading: "Power & Battery Life",
    rows: [
      ["Playtime", "Up to 24 hours of continuous playback"],
      ["Charging Time", "2.5 hours to full charge via USB-C PD"],
      ["Battery Capacity", "5,200 mAh Lithium-ion rechargeable"],
    ],
  },
  {
    heading: "Build & Dimensions",
    rows: [
      ["Dimensions", '185 mm x 80 mm x 80 mm (7.28" x 3.15" x 3.15")'],
      ["Weight", "650 grams (1.43 lbs)"],
      ["Water Resistance", "IP67 Dust and Waterproof (Up to 1m for 30 min)"],
    ],
  },
] as const;

function isSpecifications(data: FeaturedProductSettings) {
  return data.layout === "specifications";
}
function isPurchase(data: FeaturedProductSettings) {
  return !isSpecifications(data);
}

export const schema = createSchema({
  type: "featured-product",
  title: "Featured Product",
  childTypes: ["featured-product-image", "featured-product-spec-group"],
  settings: [
    {
      group: "Product",
      inputs: [
        {
          type: "select",
          name: "layout",
          label: "Layout",
          defaultValue: "purchase",
          shouldRevalidate: true,
          configs: {
            options: [
              { label: "Product purchase (Scenario 1)", value: "purchase" },
              {
                label: "Product specifications (Scenario 2)",
                value: "specifications",
              },
            ],
          },
        },
        {
          type: "product",
          name: "product",
          label: "Product",
          shouldRevalidate: true,
        },
      ],
    },
    {
      group: "Purchase",
      inputs: [
        {
          type: "switch",
          name: "showShopPay",
          label: "Show Shop Pay",
          defaultValue: true,
          condition: isPurchase,
        },
        {
          type: "text",
          name: "addToBagLabel",
          label: "Add to bag label",
          defaultValue: "Add to Bag",
          condition: isPurchase,
        },
        {
          type: "text",
          name: "productDetailsLabel",
          label: "Product details link label",
          defaultValue: "View product details",
          condition: isPurchase,
        },
        {
          type: "text",
          name: "shippingMessage",
          label: "Free shipping message",
          defaultValue: DEFAULT_SHIPPING_MESSAGE,
          helpText: "Leave blank to hide the message.",
          condition: isPurchase,
        },
      ],
    },
    {
      group: "Specifications",
      inputs: [
        {
          type: "text",
          name: "heading",
          label: "Heading",
          defaultValue: SPEC_HEADING,
          condition: isSpecifications,
        },
        {
          type: "textarea",
          name: "description",
          label: "Description",
          defaultValue: SPEC_DESCRIPTION,
          condition: isSpecifications,
        },
        {
          type: "text",
          name: "shopNowLabel",
          label: "Shop now label",
          defaultValue: "Shop Now",
          condition: isSpecifications,
        },
        {
          type: "textarea",
          name: "specificationsNote",
          label: "Note below specifications",
          defaultValue: SPEC_NOTE,
          condition: isSpecifications,
        },
      ],
    },
  ],
  presets: {
    layout: "purchase",
    children: SPEC_GROUPS.map(({ heading, rows }) => ({
      type: "featured-product-spec-group",
      heading,
      children: rows.map(([label, value]) => ({
        type: "featured-product-spec-row",
        label,
        value,
      })),
    })),
  },
});

export const featuredProductImageSchema = createSchema({
  type: "featured-product-image",
  title: "Gallery image",
  settings: [
    {
      group: "Image",
      inputs: [
        { type: "image", name: "image", label: "Image" },
        { type: "text", name: "altText", label: "Alternative text" },
      ],
    },
  ],
});

export const featuredProductSpecGroupSchema = createSchema({
  type: "featured-product-spec-group",
  title: "Specification group",
  childTypes: ["featured-product-spec-row"],
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "heading",
          label: "Heading",
          defaultValue: SPEC_GROUPS[0].heading,
        },
      ],
    },
  ],
});

export const featuredProductSpecRowSchema = createSchema({
  type: "featured-product-spec-row",
  title: "Specification row",
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "label",
          label: "Label",
          defaultValue: SPEC_GROUPS[0].rows[0][0],
        },
        {
          type: "textarea",
          name: "value",
          label: "Value",
          defaultValue: SPEC_GROUPS[0].rows[0][1],
        },
      ],
    },
  ],
});

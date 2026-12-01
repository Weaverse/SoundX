import { createSchema } from "@weaverse/hydrogen/next";
import { headingLevelInput } from "@/sections/heading-level";

type FeaturedProductSettings = {
  layout?: "purchase" | "specifications";
  useContentBlocks?: boolean;
};

export const DEFAULT_SHIPPING_MESSAGE = "Free shipping on orders over $100!";

export const FEATURED_SPECIFICATION_IMAGE = {
  url: "/sections/featured-product/specifications.png",
  width: 1200,
  height: 1200,
};

const SPEC_HEADING = "Product Specifications";
const SPEC_DESCRIPTION =
  "Every component, measurement, and material engineered to deliver breathtaking, unfiltered acoustics in any environment.";
const SPEC_NOTE =
  "All wireless performance metrics were measured in optimal lab conditions. Actual battery playtime may vary depending on volume level, audio source, and temperature. Includes 2-year manufacturer warranty.";
const SHOP_NOW_LABEL = "Shop Now";

export const FEATURED_PRODUCT_BLOCK_TYPES = {
  shipping: "featured-product--shipping",
  heading: "featured-product--heading",
  description: "featured-product--description",
  shopNow: "featured-product--shop-now",
  note: "featured-product--note",
  image: "featured-product--image",
} as const;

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
  childTypes: Object.values(FEATURED_PRODUCT_BLOCK_TYPES),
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
          defaultValue: null,
          shouldRevalidate: true,
        },
        {
          type: "switch",
          name: "useContentBlocks",
          label: "Use content blocks",
          defaultValue: false,
          helpText:
            "Add the Featured Product blocks and copy your existing text before switching to blocks.",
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
          condition: (data: FeaturedProductSettings) =>
            isPurchase(data) && data.useContentBlocks !== true,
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
          condition: (data: FeaturedProductSettings) =>
            isSpecifications(data) && data.useContentBlocks !== true,
        },
        {
          type: "textarea",
          name: "description",
          label: "Description",
          defaultValue: SPEC_DESCRIPTION,
          condition: (data: FeaturedProductSettings) =>
            isSpecifications(data) && data.useContentBlocks !== true,
        },
        {
          type: "text",
          name: "shopNowLabel",
          label: "Shop now label",
          defaultValue: SHOP_NOW_LABEL,
          condition: (data: FeaturedProductSettings) =>
            isSpecifications(data) && data.useContentBlocks !== true,
        },
        {
          type: "textarea",
          name: "specificationsNote",
          label: "Note below specifications",
          defaultValue: SPEC_NOTE,
          condition: (data: FeaturedProductSettings) =>
            isSpecifications(data) && data.useContentBlocks !== true,
        },
        {
          type: "color",
          name: "specGroupHeadingColor",
          label: "Group heading text color",
          defaultValue: "",
          condition: isSpecifications,
        },
      ],
    },
  ],
  presets: {
    layout: "purchase",
    product: null,
    useContentBlocks: true,
    children: [
      {
        type: FEATURED_PRODUCT_BLOCK_TYPES.shipping,
        content: DEFAULT_SHIPPING_MESSAGE,
      },
      {
        type: FEATURED_PRODUCT_BLOCK_TYPES.heading,
        content: SPEC_HEADING,
        headingLevel: "design-default",
      },
      {
        type: FEATURED_PRODUCT_BLOCK_TYPES.description,
        content: SPEC_DESCRIPTION,
      },
      { type: FEATURED_PRODUCT_BLOCK_TYPES.shopNow, label: SHOP_NOW_LABEL },
      { type: FEATURED_PRODUCT_BLOCK_TYPES.note, content: SPEC_NOTE },
    ],
  },
});

const FEATURED_PRODUCT_SHIPPING_SCHEMA = createSchema({
  type: FEATURED_PRODUCT_BLOCK_TYPES.shipping,
  title: "Purchase · Free Shipping",
  limit: 1,
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "content",
          label: "Free shipping message",
          defaultValue: DEFAULT_SHIPPING_MESSAGE,
        },
      ],
    },
  ],
});

const FEATURED_PRODUCT_HEADING_SCHEMA = createSchema({
  type: FEATURED_PRODUCT_BLOCK_TYPES.heading,
  title: "Specifications · Heading",
  limit: 1,
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "content",
          label: "Heading",
          defaultValue: SPEC_HEADING,
        },
        headingLevelInput(),
      ],
    },
  ],
});

const FEATURED_PRODUCT_DESCRIPTION_SCHEMA = createSchema({
  type: FEATURED_PRODUCT_BLOCK_TYPES.description,
  title: "Specifications · Description",
  limit: 1,
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "textarea",
          name: "content",
          label: "Description",
          defaultValue: SPEC_DESCRIPTION,
        },
      ],
    },
  ],
});

const FEATURED_PRODUCT_SHOP_NOW_SCHEMA = createSchema({
  type: FEATURED_PRODUCT_BLOCK_TYPES.shopNow,
  title: "Specifications · Shop Now",
  limit: 1,
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "label",
          label: "Label",
          defaultValue: SHOP_NOW_LABEL,
        },
      ],
    },
  ],
});

const FEATURED_PRODUCT_NOTE_SCHEMA = createSchema({
  type: FEATURED_PRODUCT_BLOCK_TYPES.note,
  title: "Specifications · Note",
  limit: 1,
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "textarea",
          name: "content",
          label: "Note",
          defaultValue: SPEC_NOTE,
        },
      ],
    },
  ],
});

const FEATURED_PRODUCT_IMAGE_SCHEMA = createSchema({
  type: FEATURED_PRODUCT_BLOCK_TYPES.image,
  title: "Gallery image",
  settings: [
    {
      group: "Image",
      inputs: [
        {
          type: "image",
          name: "image",
          label: "Image",
          defaultValue: FEATURED_SPECIFICATION_IMAGE,
        },
        {
          type: "text",
          name: "altText",
          label: "Alternative text",
          defaultValue: "",
        },
      ],
    },
  ],
});

function withLegacyType(schema: ReturnType<typeof createSchema>) {
  return [
    schema,
    createSchema({
      ...schema,
      type: schema.type.replace("--", "-"),
      enabled: false,
    }),
  ] as const;
}

export const FEATURED_PRODUCT_CHILD_SCHEMAS = {
  shipping: withLegacyType(FEATURED_PRODUCT_SHIPPING_SCHEMA),
  heading: withLegacyType(FEATURED_PRODUCT_HEADING_SCHEMA),
  description: withLegacyType(FEATURED_PRODUCT_DESCRIPTION_SCHEMA),
  shopNow: withLegacyType(FEATURED_PRODUCT_SHOP_NOW_SCHEMA),
  note: withLegacyType(FEATURED_PRODUCT_NOTE_SCHEMA),
  image: withLegacyType(FEATURED_PRODUCT_IMAGE_SCHEMA),
};

const LEGACY_BLOCK_TYPES = new Map(
  Object.values(FEATURED_PRODUCT_CHILD_SCHEMAS).map(([canonical, legacy]) => [
    legacy.type,
    canonical.type,
  ]),
);

export function resolveFeaturedProductBlockType(type: string) {
  return LEGACY_BLOCK_TYPES.get(type) ?? type;
}

export const featuredProductSpecGroupSchema = createSchema({
  type: "featured-product-spec-group",
  enabled: false,
  title: "Specification group (Legacy — not displayed)",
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
  enabled: false,
  title: "Specification row (Legacy — not displayed)",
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

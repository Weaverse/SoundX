import { createSchema } from "@weaverse/hydrogen/next";
import { headingLevelInput } from "@/sections/heading-level";

const DEFAULT_HEADING = "Discover the Brands";
export const DISCOVER_BRANDS_HEADING_TYPE = "discover-brands-heading";
const DEFAULT_TEXT_COLOR = "#757575";

const BRAND_LOGOS = [
  ["NORDEN", "norden", 144, 48],
  ["VECTRA", "vectra", 144, 64],
  ["MONOLITH", "monolith", 144, 64],
  ["QUANTA", "quanta", 126, 58],
  ["ARCLINE", "arcline", 144, 64],
  ["ELEMENT", "element", 144, 64],
] as const;

const BRAND_PRESETS = BRAND_LOGOS.map(([altText, file, width, height]) => ({
  altText,
  logo: { url: `/sections/discover-brands/${file}.png`, width, height },
}));

export const presetLogoUrls = {
  quanta: BRAND_PRESETS[3].logo.url,
  padded: BRAND_PRESETS.filter(({ logo }) => logo.height > 48).map(
    ({ logo }) => logo.url,
  ),
};

export const schema = createSchema({
  type: "discover-brands",
  title: "Discover the Brands",
  childTypes: [DISCOVER_BRANDS_HEADING_TYPE, "brand-logo"],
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
              { label: "Design default", value: "design-default" },
              { label: "Full page", value: "full" },
              { label: "Stretch", value: "stretch" },
              { label: "Fixed", value: "fixed" },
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
              { label: "Design default", value: "design-default" },
              { label: "None", value: "none" },
              { label: "Small", value: "small" },
              { label: "Medium", value: "medium" },
              { label: "Large", value: "large" },
            ],
          },
        },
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
            "Existing sections use the Heading field below. To switch to blocks, add a Heading block and copy your content before turning this on.",
        },
        {
          type: "text",
          name: "heading",
          label: "Heading",
          defaultValue: DEFAULT_HEADING,
          condition: (data: { useContentBlocks?: boolean }) =>
            data.useContentBlocks !== true,
        },
        {
          ...headingLevelInput(),
          condition: (data: { useContentBlocks?: boolean }) =>
            data.useContentBlocks !== true,
        },
      ],
    },
  ],
  presets: {
    useContentBlocks: true,
    children: [
      {
        type: DISCOVER_BRANDS_HEADING_TYPE,
        content: DEFAULT_HEADING,
        textColor: DEFAULT_TEXT_COLOR,
      },
      ...BRAND_PRESETS.map((brand) => ({ type: "brand-logo", ...brand })),
    ],
  },
});

export const discoverBrandsHeadingSchema = createSchema({
  type: DISCOVER_BRANDS_HEADING_TYPE,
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
          defaultValue: DEFAULT_HEADING,
        },
        {
          type: "color",
          name: "textColor",
          label: "Text color",
          defaultValue: DEFAULT_TEXT_COLOR,
        },
        headingLevelInput(),
      ],
    },
  ],
});

export const brandLogoSchema = createSchema({
  type: "brand-logo",
  title: "Brand logo",
  presets: BRAND_PRESETS[0],
  settings: [
    {
      group: "Layout",
      inputs: [
        {
          type: "switch",
          name: "hideOnMobile",
          label: "Hide on mobile",
          defaultValue: false,
        },
      ],
    },
    {
      group: "Content",
      inputs: [
        {
          type: "image",
          name: "logo",
          label: "Logo",
          defaultValue: BRAND_PRESETS[0].logo,
        },
        {
          type: "text",
          name: "altText",
          label: "Brand name (alternative text)",
          defaultValue: BRAND_PRESETS[0].altText,
        },
      ],
    },
  ],
});

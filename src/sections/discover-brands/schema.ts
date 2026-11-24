import { createSchema } from "@weaverse/hydrogen/next";

const DEFAULT_HEADING = "Discover the Brands";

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
  childTypes: ["brand-logo"],
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "heading",
          label: "Heading",
          defaultValue: DEFAULT_HEADING,
        },
      ],
    },
  ],
  presets: {
    heading: DEFAULT_HEADING,
    children: BRAND_PRESETS.map((brand) => ({ type: "brand-logo", ...brand })),
  },
});

export const brandLogoSchema = createSchema({
  type: "brand-logo",
  title: "Brand logo",
  presets: BRAND_PRESETS[0],
  settings: [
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

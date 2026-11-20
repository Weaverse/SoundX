import { createSchema } from "@weaverse/hydrogen/next";

const DEFAULT_HEADING = "Discover the Brands";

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
  },
});

export const brandLogoSchema = createSchema({
  type: "brand-logo",
  title: "Brand logo",
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "image",
          name: "logo",
          label: "Logo",
        },
        {
          type: "text",
          name: "altText",
          label: "Brand name (alternative text)",
        },
      ],
    },
  ],
});

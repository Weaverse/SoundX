import { createSchema } from "@weaverse/hydrogen/next";

export const schema = createSchema({
  type: "collection-directory",
  title: "Collection Directory",
  limit: 1,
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
          configs: {
            options: [
              { value: "design-default", label: "Design default" },
              { value: "small", label: "Small" },
              { value: "large", label: "Large" },
            ],
          },
          defaultValue: "design-default",
        },
      ],
    },
  ],
  presets: {
    contentWidth: "fixed",
    verticalPadding: "design-default",
  },
});

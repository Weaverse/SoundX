import type { WeaverseNextThemeSchemaGroup } from "@weaverse/hydrogen/next";

export const searchSettings: WeaverseNextThemeSchemaGroup = {
  group: "Search",
  inputs: [
    {
      type: "textarea",
      name: "searchPopularKeywords",
      label: "Popular keywords",
      helpText:
        "Separate keywords with commas or new lines. Shows up to three.",
      defaultValue: "",
    },
  ],
};

export const searchResultsSettings: WeaverseNextThemeSchemaGroup = {
  group: "Search Results",
  inputs: [
    {
      type: "select",
      name: "searchResultsHeadingAlignment",
      label: "Results heading alignment",
      defaultValue: "design-default",
      configs: {
        options: [
          { label: "Design default", value: "design-default" },
          { label: "Left", value: "left" },
          { label: "Center", value: "center" },
          { label: "Right", value: "right" },
        ],
      },
    },
  ],
};

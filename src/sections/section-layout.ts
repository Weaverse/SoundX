export type SectionLayoutProps = {
  contentWidth?: "design-default" | "fixed" | "stretch" | "full";
  verticalPadding?: keyof typeof SECTION_VERTICAL_PADDING;
};

export const SECTION_VERTICAL_PADDING = {
  "design-default": "[--section-layout-padding:initial]",
  none: "[--section-layout-padding:0px]",
  small:
    "[--section-layout-padding:1rem] min-[768px]:[--section-layout-padding:1.5rem] min-[1024px]:[--section-layout-padding:2rem]",
  medium:
    "[--section-layout-padding:2rem] min-[768px]:[--section-layout-padding:3rem] min-[1024px]:[--section-layout-padding:4rem]",
  large:
    "[--section-layout-padding:3rem] min-[768px]:[--section-layout-padding:6rem] min-[1024px]:[--section-layout-padding:8rem]",
};

export const SECTION_LAYOUT_INPUTS = [
  {
    type: "select" as const,
    name: "contentWidth",
    label: "Content width",
    configs: {
      options: [
        { value: "design-default", label: "Design default" },
        { value: "full", label: "Full page" },
        { value: "stretch", label: "Stretch" },
        { value: "fixed", label: "Fixed" },
      ],
    },
    defaultValue: "design-default",
  },
  {
    type: "select" as const,
    name: "verticalPadding",
    label: "Vertical padding",
    configs: {
      options: [
        { value: "design-default", label: "Design default" },
        { value: "none", label: "None" },
        { value: "small", label: "Small" },
        { value: "medium", label: "Medium" },
        { value: "large", label: "Large" },
      ],
    },
    defaultValue: "design-default",
  },
];

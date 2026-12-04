import { createSchema } from "@weaverse/hydrogen/next";

export const MAIN_COLLECTION_TYPE = "main-collection";
export const TOOLBAR_TYPE = "main-collection--toolbar";
export const PRODUCT_GRID_TYPE = "main-collection--product-grid";

export const LAYOUT_DEFAULTS = {
  contentWidth: "fixed",
  verticalPadding: "design-default",
} as const;

export const GRID_DEFAULTS = {
  loadMoreAlignment: "design-default",
  desktopColumns: "4",
  tabletColumns: "3",
  mobileColumns: "2",
  emptyStateText: "",
  bestSellerProducts: [],
};

function columnOptions(...counts: number[]) {
  return {
    options: counts.map((count) => ({
      label: String(count),
      value: String(count),
    })),
  };
}

export const schema = createSchema({
  type: MAIN_COLLECTION_TYPE,
  title: "Main Collection",
  limit: 1,
  enabled: ({ group, page }) =>
    group === "body" &&
    (page.type === "COLLECTION" || page.type === "ALL_PRODUCTS"),
  childTypes: [TOOLBAR_TYPE, PRODUCT_GRID_TYPE],
  settings: [
    {
      group: "Layout",
      inputs: [
        {
          type: "select",
          name: "contentWidth",
          label: "Content width",
          defaultValue: LAYOUT_DEFAULTS.contentWidth,
          configs: {
            options: [
              { label: "Fixed", value: "fixed" },
              { label: "Full width", value: "full-width" },
            ],
          },
        },
        {
          type: "select",
          name: "verticalPadding",
          label: "Vertical padding",
          defaultValue: LAYOUT_DEFAULTS.verticalPadding,
          configs: {
            options: [
              { label: "Design default", value: "design-default" },
              { label: "Small", value: "small" },
              { label: "Large", value: "large" },
            ],
          },
        },
      ],
    },
  ],
  presets: {
    ...LAYOUT_DEFAULTS,
    children: [
      { type: TOOLBAR_TYPE },
      { type: PRODUCT_GRID_TYPE, ...GRID_DEFAULTS },
    ],
  },
});

export const toolbarSchema = createSchema({
  type: TOOLBAR_TYPE,
  title: "Toolbar",
  limit: 1,
});

export const productGridSchema = createSchema({
  type: PRODUCT_GRID_TYPE,
  title: "Product Grid",
  limit: 1,
  settings: [
    {
      group: "Grid",
      inputs: [
        {
          type: "select",
          name: "desktopColumns",
          label: "Desktop columns",
          defaultValue: GRID_DEFAULTS.desktopColumns,
          configs: columnOptions(2, 3, 4),
        },
        {
          type: "select",
          name: "tabletColumns",
          label: "Tablet columns",
          defaultValue: GRID_DEFAULTS.tabletColumns,
          configs: columnOptions(2, 3),
        },
        {
          type: "select",
          name: "mobileColumns",
          label: "Mobile columns",
          defaultValue: GRID_DEFAULTS.mobileColumns,
          configs: columnOptions(1, 2),
        },
      ],
    },
    {
      group: "Layout",
      inputs: [
        {
          type: "select",
          name: "loadMoreAlignment",
          label: "Load more alignment",
          defaultValue: GRID_DEFAULTS.loadMoreAlignment,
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
    },
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "emptyStateText",
          label: "Empty State text",
          defaultValue: GRID_DEFAULTS.emptyStateText,
        },
        {
          type: "product-list",
          name: "bestSellerProducts",
          label: "Best Seller products",
          defaultValue: GRID_DEFAULTS.bestSellerProducts,
        },
      ],
    },
  ],
  presets: GRID_DEFAULTS,
});

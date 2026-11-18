export const STATIC_CONTENT = {
  errors: {
    unexpected: "Something went wrong.",
    retry: "Try again",
  },
  collection: {
    addToCart: "Add to cart",
    quickView: "Quick view",
    compare: "Compare products",
    close: "Close",
    sizes: "Sizes",
    available: "In stock",
    availableQuantity: (quantity: number) =>
      `In stock (${quantity} ${quantity === 1 ? "unit" : "units"})`,
    unavailable: "Out of stock",
    tab: "Collection",
    tabs: "Product collections",
  },
} as const;

export const STATIC_CONTENT = {
  featuredProduct: {
    previous: "Previous image",
    next: "Next image",
    image: (index: number) => `Show image ${index}`,
    quantity: "Quantity",
    increase: "Increase quantity",
    decrease: "Decrease quantity",
    shopPay: "Shop Pay",
    warranty: "Warranty Option:",
  },
  slideshow: {
    goToSlide: (index: number, heading?: string) =>
      heading ? `Slide ${index}: ${heading}` : `Slide ${index}`,
  },
  articles: {
    previous: "Previous articles",
    next: "Next articles",
    readingTime: (minutes: number) => `${minutes} min read`,
  },
  errors: {
    unexpected: "Something went wrong.",
    retry: "Try again",
  },
  hotspot: {
    products: "Featured products",
    selectProduct: (title?: string, index?: number) =>
      title
        ? `Select ${title}`
        : index
          ? `Select product ${index}`
          : "Select product",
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

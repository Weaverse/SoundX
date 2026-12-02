export const STATIC_CONTENT = {
  newsletter: {
    unavailable: "Newsletter signups are currently unavailable.",
  },
  insta: {
    openPost: "Open Instagram post",
    gallery: "Customer photos",
    emptyImage: "Add a photo",
    pause: "Pause",
    play: "Play",
  },
  map: {
    heading: "Find our store",
    address: "ADDRESS",
    openingHours: "OPENING HOURS",
    directions: "Get Directions",
    iframeTitle: "Store location on Google Maps",
    addressGuidance:
      "Enter an address in the Map section settings to show the map and enable directions.",
    newTab: "(opens in a new tab)",
  },
  video: { pause: "Pause video", play: "Play video" },
  scrollingText: {
    track: "Scrolling text",
    pause: "Pause",
    play: "Play",
    pauseDescription: "Pause scrolling text",
    playDescription: "Play scrolling text",
  },
  countdown: {
    days: "days",
    hours: "hours",
    minutes: "minutes",
    seconds: "seconds",
  },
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
  testimonials: {
    label: "Testimonials",
    previous: "Previous testimonial",
    next: "Next testimonial",
    rating: (rating: number) => `${rating} out of 5 stars`,
    emptyItem: "Add a quote to this testimonial",
    emptyHeading: "Add a testimonials heading",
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
  productSlider: {
    products: "Featured products",
    selectProduct: (title: string) => `Select ${title}`,
    bestSeller: "Best Seller",
    previewTitle: "Portable Speaker",
    previewBrand: "SoundX",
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
  contactForm: {
    name: "Name",
    email: "Email",
    phone: "Phone",
    company: "Company",
    message: "Message",
  },
} as const;

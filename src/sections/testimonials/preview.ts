import type { TestimonialsLayout } from "./schema";

const PREVIEW_IMAGES = {
  man: {
    split: "/sections/articles/headphones.png",
    carousel: "/sections/testimonials/man-square.png",
  },
  product: {
    split: "/sections/image-with-text/headphones-closeup.png",
    carousel: "/sections/image-with-text/headphones-closeup.png",
  },
  woman: {
    split: "/sections/accordion/headphones.png",
    carousel: "/sections/testimonials/woman-square.png",
  },
};

const CAROUSEL_QUOTE =
  "Designed to amplify your listening experience and tone down our environmental impact.";
const WOMAN_QUOTE =
  "From recycled materials to replaceable ear cushions, Sonos Ace has been responsibly designed to amplify your listening experience and tone down our environmental impact.";

export function testimonialPreview(key: string, layout: TestimonialsLayout) {
  if (!Object.hasOwn(PREVIEW_IMAGES, key)) return;
  let image = PREVIEW_IMAGES[key as keyof typeof PREVIEW_IMAGES];
  let featured = layout === "split" && key === "woman";

  return {
    image: { src: image[layout], alt: "" },
    imageLabel: featured ? "Headphones" : "",
    quote: featured ? WOMAN_QUOTE : CAROUSEL_QUOTE,
    author: "Andrew Beaty",
    rating: 5,
  };
}

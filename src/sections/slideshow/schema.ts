import { createSchema } from "@weaverse/hydrogen/next";

export const SLIDE_IMAGE = {
  url: "/sections/image-banner/soundbar.png",
  width: 1672,
  height: 941,
  altText: "",
};

const SLIDE_COPY = {
  desktopImage: SLIDE_IMAGE,
  eyebrow: "New in",
  heading: "Your music, your rules",
  description:
    "Effortless curation and control, together with unmatched audio, makes your home a holistic sonic sanctuary.",
  buttonLabel: "Shop New Arrivals",
};

export const schema = createSchema({
  type: "slideshow",
  title: "Slideshow",
  childTypes: ["slideshow-slide"],
  settings: [
    {
      group: "Layout",
      inputs: [
        {
          type: "select",
          name: "layout",
          label: "Layout",
          defaultValue: "side-dots",
          configs: {
            options: [
              { label: "Side dots (Scenario 1)", value: "side-dots" },
              { label: "Centered dots (Scenario 2)", value: "centered-dots" },
            ],
          },
        },
      ],
    },
  ],
  presets: {
    layout: "side-dots",
    children: [
      { type: "slideshow-slide", ...SLIDE_COPY },
      {
        type: "slideshow-slide",
        ...SLIDE_COPY,
        desktopImage: {
          ...SLIDE_IMAGE,
          url: "/sections/image-banner/headphones.png",
        },
        heading: "Hear it all without pause",
        description: "Get more for less on selected brands",
      },
      {
        type: "slideshow-slide",
        ...SLIDE_COPY,
        desktopImage: {
          ...SLIDE_IMAGE,
          url: "/sections/image-banner/speaker.png",
        },
        heading: "Your music tuned your way",
        description:
          "Enjoy truly personalized audio with your own unique sound profile. Experience it now for 25% off.",
      },
    ],
  },
});

export const slideshowSlideSchema = createSchema({
  type: "slideshow-slide",
  title: "Slide",
  settings: [
    {
      group: "Background",
      inputs: [
        {
          type: "image",
          name: "desktopImage",
          label: "Desktop image",
          defaultValue: { url: "" },
        },
        {
          type: "image",
          name: "mobileImage",
          label: "Mobile image",
          defaultValue: { url: "" },
          helpText: "Uses the desktop image if no mobile image is selected.",
        },
      ],
    },
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "eyebrow",
          label: "Label above heading",
          defaultValue: SLIDE_COPY.eyebrow,
        },
        {
          type: "text",
          name: "heading",
          label: "Heading",
          defaultValue: SLIDE_COPY.heading,
        },
        {
          type: "textarea",
          name: "description",
          label: "Description",
          defaultValue: SLIDE_COPY.description,
        },
      ],
    },
    {
      group: "Button",
      inputs: [
        {
          type: "text",
          name: "buttonLabel",
          label: "Button label",
          defaultValue: SLIDE_COPY.buttonLabel,
        },
        {
          type: "url",
          name: "buttonUrl",
          label: "Button URL",
          defaultValue: "",
        },
      ],
    },
  ],
});

import { createSchema } from "@weaverse/hydrogen/next";

export const ACCORDION_IMAGE = {
  url: "/sections/accordion/soundbar.png",
  altText: "Light gray soundbar on a wooden media console",
  width: 1448,
  height: 1086,
};

export const ACCORDION_ITEM_DEFAULTS = {
  heading: "Super Durable",
  description:
    "Don't let its elegant looks fool you. Shock-absorbing materials and a hard-wearing finish provide serious protection from drops, tumbles, scratches, and scuffs.",
  buttonLabel: "Explore Now",
  buttonUrl: "/collections",
};

const ACCORDION_ITEMS = [
  ACCORDION_ITEM_DEFAULTS,
  {
    ...ACCORDION_ITEM_DEFAULTS,
    heading: "Keeps you in control",
    description:
      "Adjust volume, switch tracks, and manage playback with easy-to-reach controls.",
  },
  {
    ...ACCORDION_ITEM_DEFAULTS,
    heading: "Press to play",
    description:
      "Start playback with a press and get straight to the music you love.",
  },
  {
    ...ACCORDION_ITEM_DEFAULTS,
    heading: "Unlock all the power",
    description:
      "Explore the collection to find the sound and features that fit the way you listen.",
  },
];

export const schema = createSchema({
  type: "accordion",
  title: "Accordion",
  childTypes: ["accordion-item"],
  settings: [
    {
      group: "Layout",
      inputs: [
        {
          type: "select",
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
          type: "select",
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
      ],
    },
    {
      group: "Behavior",
      inputs: [
        {
          type: "switch",
          name: "openFirst",
          label: "Open the first panel",
          defaultValue: true,
        },
      ],
    },
    {
      group: "Image",
      inputs: [
        {
          type: "image",
          name: "image",
          label: "Image",
          defaultValue: ACCORDION_IMAGE,
        },
        {
          type: "position",
          name: "imagePosition",
          label: "Image position",
          defaultValue: "center center",
        },
      ],
    },
  ],
  presets: {
    image: ACCORDION_IMAGE,
    children: ACCORDION_ITEMS.map((item) => ({
      type: "accordion-item",
      ...item,
    })),
  },
});

export const accordionItemSchema = createSchema({
  type: "accordion-item",
  title: "Accordion row",
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "heading",
          label: "Heading",
          defaultValue: ACCORDION_ITEM_DEFAULTS.heading,
        },
        {
          type: "textarea",
          name: "description",
          label: "Description",
          defaultValue: ACCORDION_ITEM_DEFAULTS.description,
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
          defaultValue: ACCORDION_ITEM_DEFAULTS.buttonLabel,
        },
        {
          type: "url",
          name: "buttonUrl",
          label: "Button URL",
          defaultValue: ACCORDION_ITEM_DEFAULTS.buttonUrl,
        },
      ],
    },
  ],
  presets: ACCORDION_ITEM_DEFAULTS,
});

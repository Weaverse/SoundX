import { createSchema } from "@weaverse/hydrogen/next";
import { headingLevelInput } from "@/sections/heading-level";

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

const CONTENT_MODE = {
  type: "switch" as const,
  name: "useContentBlocks",
  defaultValue: false,
  condition: () => false,
};

function legacyContent(data: { useContentBlocks?: boolean }) {
  return data.useContentBlocks !== true;
}

function rowPreset(item: typeof ACCORDION_ITEM_DEFAULTS) {
  let { heading, description, buttonLabel, buttonUrl } = item;
  return {
    heading,
    useContentBlocks: true,
    children: [
      { type: "accordion-description", description },
      { type: "accordion-button", buttonLabel, buttonUrl },
    ],
  };
}

export const ACCORDION_ROW_PRESETS = ACCORDION_ITEMS.map((item) => ({
  type: "accordion-item",
  ...rowPreset(item),
}));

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
        CONTENT_MODE,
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
    useContentBlocks: true,
    children: ACCORDION_ROW_PRESETS,
  },
});

export const accordionItemSchema = createSchema({
  type: "accordion-item",
  title: "Accordion row",
  childTypes: ["accordion-description", "accordion-button"],
  settings: [
    {
      group: "Content",
      inputs: [
        CONTENT_MODE,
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
          condition: legacyContent,
        },
        headingLevelInput(),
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
          condition: legacyContent,
        },
        {
          type: "url",
          name: "buttonUrl",
          label: "Button URL",
          defaultValue: ACCORDION_ITEM_DEFAULTS.buttonUrl,
          condition: legacyContent,
        },
      ],
    },
  ],
  presets: rowPreset(ACCORDION_ITEM_DEFAULTS),
});

export const accordionDescriptionSchema = createSchema({
  type: "accordion-description",
  title: "Description",
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "textarea",
          name: "description",
          label: "Description",
          defaultValue: ACCORDION_ITEM_DEFAULTS.description,
        },
      ],
    },
  ],
  presets: { description: ACCORDION_ITEM_DEFAULTS.description },
});

export const accordionButtonSchema = createSchema({
  type: "accordion-button",
  title: "Button",
  settings: [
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
  presets: {
    buttonLabel: ACCORDION_ITEM_DEFAULTS.buttonLabel,
    buttonUrl: ACCORDION_ITEM_DEFAULTS.buttonUrl,
  },
});

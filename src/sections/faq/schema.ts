import { createSchema } from "@weaverse/hydrogen/next";
import { headingLevelInput } from "@/sections/heading-level";
import { SECTION_LAYOUT_INPUTS } from "@/sections/section-layout";

export const FAQ_COLORS = {
  heading: "#111111",
  description: "#555555",
  hours: "#222222",
  responseTime: "#767676",
  question: "#111111",
  answer: "#4A4A4A",
};

export const FAQ_TYPES = {
  heading: "faq--heading",
  description: "faq--description",
  support: "faq--support",
  item: "faq--item",
};

const SHOW_ON_STOREFRONT = {
  type: "switch" as const,
  name: "showOnStorefront",
  label: "Show on storefront",
  defaultValue: false,
};

const QUESTIONS = [
  "Do you ship overseas?",
  "Do I need to setup an account to place an order?",
  "Do you offer gift wrapping?",
  "How long will it take to get my orders?",
  "What is your return policy?",
  "Any question?",
];

const DELIVERY_ANSWER =
  "It depends on where you are. Orders processed here will take 5-7 business days to arrive. Overseas deliveries can take anywhere from 7-16 days. Delivery details will be provided in your confirmation email.";

export const schema = createSchema({
  type: "faq",
  title: "FAQ",
  childTypes: Object.values(FAQ_TYPES),
  settings: [{ group: "Layout", inputs: [SECTION_LAYOUT_INPUTS[1]] }],
  presets: {
    children: [
      {
        type: FAQ_TYPES.heading,
        heading: "Have a question ? We are here to help.",
      },
      {
        type: FAQ_TYPES.description,
        description:
          "Check out the most common questions our customers asked. Still have questions ? Contact our customer support.",
      },
      {
        type: FAQ_TYPES.support,
        hours:
          "Our customer support is available monday to friday: 8am-8:30pm.",
        responseTime: "Average answer time: 24h",
        showOnStorefront: false,
      },
      ...QUESTIONS.map((question, index) => ({
        type: FAQ_TYPES.item,
        question,
        answer: index === 3 ? DELIVERY_ANSWER : "",
        openByDefault: index === 3,
        showOnStorefront: index !== 3,
      })),
    ],
  },
});

export const faqHeadingSchema = createSchema({
  type: FAQ_TYPES.heading,
  title: "Heading",
  limit: 1,
  settings: [
    {
      group: "Content",
      inputs: [
        { type: "text", name: "heading", label: "Heading", defaultValue: "" },
        headingLevelInput(),
        {
          type: "color",
          name: "headingColor",
          label: "Heading color on mobile and tablet",
          defaultValue: FAQ_COLORS.heading,
        },
      ],
    },
  ],
});

export const faqDescriptionSchema = createSchema({
  type: FAQ_TYPES.description,
  title: "Description",
  limit: 1,
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "textarea",
          name: "description",
          label: "Description",
          defaultValue: "",
        },
        {
          type: "color",
          name: "descriptionColor",
          label: "Description color",
          defaultValue: FAQ_COLORS.description,
        },
      ],
    },
  ],
});

export const faqSupportSchema = createSchema({
  type: FAQ_TYPES.support,
  title: "Support info",
  limit: 1,
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "hours",
          label: "Support hours",
          defaultValue: "",
        },
        {
          type: "text",
          name: "responseTime",
          label: "Response time",
          defaultValue: "",
        },
        {
          type: "color",
          name: "hoursColor",
          label: "Support hours color",
          defaultValue: FAQ_COLORS.hours,
        },
        {
          type: "color",
          name: "responseTimeColor",
          label: "Response time color",
          defaultValue: FAQ_COLORS.responseTime,
        },
        SHOW_ON_STOREFRONT,
      ],
    },
  ],
});

export const faqItemSchema = createSchema({
  type: FAQ_TYPES.item,
  title: "FAQ item",
  settings: [
    {
      group: "Content",
      inputs: [
        { type: "text", name: "question", label: "Question", defaultValue: "" },
        { type: "textarea", name: "answer", label: "Answer", defaultValue: "" },
        headingLevelInput(),
        {
          type: "color",
          name: "questionColor",
          label: "Question color",
          defaultValue: FAQ_COLORS.question,
        },
        {
          type: "color",
          name: "answerColor",
          label: "Answer color",
          defaultValue: FAQ_COLORS.answer,
        },
        {
          type: "switch",
          name: "openByDefault",
          label: "Open by default",
          defaultValue: false,
        },
        SHOW_ON_STOREFRONT,
      ],
    },
  ],
  presets: { showOnStorefront: true },
});

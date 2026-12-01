import { createSchema } from "@weaverse/hydrogen/next";
import { headingLevelInput } from "@/sections/heading-level";

const HEADING_TYPE = "rich-text--heading";
const PARAGRAPH_TYPE = "rich-text--paragraph";
const HEADING = "MODERN LOOKS. GREAT SOUNDS.";
const PARAGRAPH =
  "Discover great sound at prices you’ll love. Explore headphones, speakers, and everyday audio essentials to bring your favorite music, podcasts, and moments to life.";

export const richTextHeadingSchema = createSchema({
  type: HEADING_TYPE,
  title: "Heading",
  limit: 1,
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "content",
          label: "Heading",
          defaultValue: HEADING,
        },
        headingLevelInput(),
      ],
    },
  ],
  presets: { content: HEADING },
});

export const richTextParagraphSchema = createSchema({
  type: PARAGRAPH_TYPE,
  title: "Paragraph",
  limit: 1,
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "textarea",
          name: "content",
          label: "Paragraph",
          defaultValue: PARAGRAPH,
        },
      ],
    },
  ],
  presets: { content: PARAGRAPH },
});

export const schema = createSchema({
  type: "rich-text",
  title: "Rich Text",
  childTypes: [HEADING_TYPE, PARAGRAPH_TYPE],
  settings: [
    {
      group: "Style",
      inputs: [
        {
          type: "color",
          name: "backgroundColor",
          label: "Background color",
          defaultValue: "",
        },
      ],
    },
  ],
  presets: {
    backgroundColor: "",
    children: [{ type: HEADING_TYPE }, { type: PARAGRAPH_TYPE }],
  },
});

import { createSchema } from "@weaverse/hydrogen/next";
import { headingLevelInput } from "@/sections/heading-level";
import { SECTION_LAYOUT_INPUTS } from "@/sections/section-layout";

export const INSTA_TYPES = {
  heading: "insta--heading",
  follow: "insta--follow-link",
  item: "insta--item",
} as const;

const HEADING = "Customer experiences";
const FOLLOW_LABEL = "Instagram @xtsound_ig";
export const DEFAULT_ICON_COLOR = "#6F4477";

export const instaHeadingSchema = createSchema({
  type: INSTA_TYPES.heading,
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
  presets: { content: HEADING, headingLevel: "design-default" },
});

export const instaFollowSchema = createSchema({
  type: INSTA_TYPES.follow,
  title: "Instagram follow link",
  limit: 1,
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "label",
          label: "Label",
          defaultValue: FOLLOW_LABEL,
        },
        { type: "url", name: "url", label: "URL", defaultValue: "" },
      ],
    },
  ],
  presets: { label: FOLLOW_LABEL, url: "" },
});

export const instaItemSchema = createSchema({
  type: INSTA_TYPES.item,
  title: "Photo",
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "image",
          name: "image",
          label: "Image",
          defaultValue: { url: "" },
        },
        {
          type: "text",
          name: "alt",
          label: "Image alt text",
          defaultValue: "",
        },
        { type: "url", name: "url", label: "URL", defaultValue: "" },
        {
          type: "text",
          name: "credit",
          label: "Photo credit",
          defaultValue: "",
        },
      ],
    },
  ],
});

const PRESET_PHOTOS = [
  [
    "/sections/image-with-text/speaker.png",
    "Black speaker on a stone coffee table in a sunlit living room",
  ],
  [
    "/sections/articles/dolby-atmos.png",
    "Person relaxing on a sofa beside a turntable and speaker",
  ],
  [
    "/sections/content-grid/soundbar-light.png",
    "Black soundbar beneath a wall-mounted television",
  ],
  [
    "/sections/image-with-text/terrace-speaker.png",
    "Black speaker on a terrace overlooking the water",
  ],
].map(([url, alt]) => ({
  type: INSTA_TYPES.item,
  image: { url },
  alt,
  url: "",
  credit: "",
}));

export const schema = createSchema({
  type: "insta",
  title: "Insta",
  childTypes: Object.values(INSTA_TYPES),
  settings: [
    {
      group: "Layout",
      inputs: SECTION_LAYOUT_INPUTS.filter(
        (input) => input.name === "verticalPadding",
      ),
    },
    {
      group: "Style",
      inputs: [
        {
          type: "color",
          name: "instagramIconColor",
          label: "Instagram icon color",
          defaultValue: DEFAULT_ICON_COLOR,
        },
      ],
    },
  ],
  presets: {
    verticalPadding: "design-default",
    instagramIconColor: DEFAULT_ICON_COLOR,
    children: [
      { type: INSTA_TYPES.heading },
      { type: INSTA_TYPES.follow },
      ...PRESET_PHOTOS,
    ],
  },
});

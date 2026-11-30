import { createSchema } from "@weaverse/hydrogen/next";
import { headingLevelInput } from "@/sections/heading-level";
import { SECTION_LAYOUT_INPUTS } from "@/sections/section-layout";

const SURROUND_TITLE = "What is Personal Surround Sound and how does it work?";
const ATMOS_TITLE = "How does Dolby Atmos work, and what does it do?";
const MUSIC_STUDY_TITLE = "60 Years of Music and Emotion: A Study";

export const ARTICLE_EXAMPLES = {
  grid: [
    {
      title: "What are audiophile headphones? Defining premium audio products",
      image: "/sections/accordion/headphones.png",
    },
    { title: ATMOS_TITLE, image: "/sections/articles/headphones.png" },
    {
      title: SURROUND_TITLE,
      image: "/sections/articles/personal-surround.png",
    },
    {
      title: MUSIC_STUDY_TITLE,
      image: "/sections/content-grid/soundbar-light.png",
    },
  ],
  featured: [
    { title: ATMOS_TITLE, image: "/sections/articles/dolby-atmos.png" },
    {
      title: SURROUND_TITLE,
      image: "/sections/content-grid/soundbar-light.png",
    },
    { title: MUSIC_STUDY_TITLE, image: "/sections/articles/headphones.png" },
    {
      title: MUSIC_STUDY_TITLE,
      image: "/sections/articles/personal-surround.png",
    },
  ],
};

type ArticlesSettings = {
  layout?: "grid" | "featured";
  showViewAll?: boolean;
  useContentBlocks?: boolean;
};

export const ARTICLES_BLOCK_TYPES = {
  heading: "articles--heading",
  viewAll: "articles--view-all",
  item: "articles--item",
};
export const DEFAULT_ARTICLES_METADATA_COLOR = "#6B7280";

export const schema = createSchema({
  type: "articles",
  title: "Articles",
  childTypes: Object.values(ARTICLES_BLOCK_TYPES),
  settings: [
    {
      group: "Layout",
      inputs: [
        {
          type: "select",
          name: "layout",
          label: "Layout",
          defaultValue: "grid",
          helpText:
            "Add up to four Article items and drag to reorder. In the featured layout, the first item is the featured article.",
          configs: {
            options: [
              { label: "Article grid (Scenario 1)", value: "grid" },
              {
                label: "Featured article with list (Scenario 2)",
                value: "featured",
              },
            ],
          },
        },
        ...SECTION_LAYOUT_INPUTS,
      ],
    },
    {
      group: "Articles",
      inputs: [
        {
          type: "range",
          name: "articleLimit",
          label: "Number of articles to show",
          defaultValue: 4,
          configs: { min: 1, max: 4, step: 1 },
          helpText:
            "Show the first selected articles in the order of your Article items.",
        },
      ],
    },
    {
      group: "Section heading",
      inputs: [
        {
          type: "switch",
          name: "useContentBlocks",
          label: "Use heading and view all blocks",
          defaultValue: false,
        },
        {
          type: "text",
          name: "heading",
          label: "Heading",
          defaultValue: "Articles",
          condition: (data: ArticlesSettings) => !data.useContentBlocks,
        },
        {
          ...headingLevelInput(),
          condition: (data: ArticlesSettings) => !data.useContentBlocks,
        },
        {
          type: "switch",
          name: "showViewAll",
          label: "Show view all link",
          defaultValue: true,
        },
        {
          type: "text",
          name: "viewAllLabel",
          label: "View all link label",
          defaultValue: "View all articles",
          condition: (data: ArticlesSettings) =>
            !data.useContentBlocks && data.showViewAll === true,
        },
        {
          type: "url",
          name: "viewAllUrl",
          label: "View all link URL",
          defaultValue: "",
          helpText:
            "Link to the blog containing your articles, for example /blogs/news.",
          condition: (data: ArticlesSettings) =>
            !data.useContentBlocks && data.showViewAll === true,
        },
      ],
    },
    {
      group: "Article information",
      inputs: [
        headingLevelInput(
          "articleTitleHeadingLevel",
          "Article title heading level",
        ),
        {
          type: "color",
          name: "metadataColor",
          label: "Metadata text color",
          defaultValue: DEFAULT_ARTICLES_METADATA_COLOR,
          condition: (data: ArticlesSettings) => data.layout === "grid",
        },
        {
          type: "switch",
          name: "showDate",
          label: "Show publication date",
          defaultValue: true,
          condition: (data: ArticlesSettings) => data.layout === "grid",
        },
        {
          type: "switch",
          name: "showReadingTime",
          label: "Show estimated reading time",
          defaultValue: true,
          helpText:
            "Calculated automatically from the article content at 200 words per minute.",
          condition: (data: ArticlesSettings) => data.layout === "grid",
        },
        {
          type: "switch",
          name: "showExcerpt",
          label: "Show article summary",
          defaultValue: true,
          condition: (data: ArticlesSettings) => data.layout === "featured",
        },
        {
          type: "text",
          name: "readMoreLabel",
          label: "Read more label",
          defaultValue: "Read More",
        },
      ],
    },
  ],
  presets: {
    layout: "grid",
    articleLimit: 4,
    useContentBlocks: true,
    showViewAll: true,
    showDate: true,
    showReadingTime: true,
    showExcerpt: true,
    readMoreLabel: "Read More",
    children: [
      { type: ARTICLES_BLOCK_TYPES.heading, content: "Articles" },
      {
        type: ARTICLES_BLOCK_TYPES.viewAll,
        label: "View all articles",
        url: "",
      },
      ...ARTICLE_EXAMPLES.grid.map((_, previewIndex) => ({
        type: ARTICLES_BLOCK_TYPES.item,
        articleUrl: "",
        previewIndex,
      })),
    ],
  },
});

export const articlesItemSchema = createSchema({
  type: ARTICLES_BLOCK_TYPES.item,
  title: "Article item",
  limit: 4,
  settings: [
    {
      group: "Article",
      inputs: [
        {
          type: "range",
          name: "previewIndex",
          label: "Preview example",
          defaultValue: 0,
          configs: { min: 0, max: 3, step: 1 },
          condition: () => false,
        },
        {
          type: "url",
          name: "articleUrl",
          label: "Article URL",
          defaultValue: "",
          helpText:
            "Use a Shopify blog article URL or path, for example /blogs/news/your-article. The title, image and content will be fetched from Shopify.",
          shouldRevalidate: true,
        },
      ],
    },
  ],
});

export const articleItemSchema = createSchema({
  ...articlesItemSchema,
  type: "article-item",
  enabled: false,
});

export const articlesHeadingSchema = createSchema({
  type: ARTICLES_BLOCK_TYPES.heading,
  title: "Heading",
  limit: 1,
  settings: [
    {
      group: "Heading",
      inputs: [
        {
          type: "text",
          name: "content",
          label: "Heading",
          defaultValue: "Articles",
        },
        headingLevelInput(),
      ],
    },
  ],
});

export const articlesViewAllSchema = createSchema({
  type: ARTICLES_BLOCK_TYPES.viewAll,
  title: "View all link",
  limit: 1,
  settings: [
    {
      group: "Link",
      inputs: [
        {
          type: "text",
          name: "label",
          label: "Label",
          defaultValue: "View all articles",
        },
        { type: "url", name: "url", label: "URL", defaultValue: "" },
      ],
    },
  ],
});

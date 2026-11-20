import { createSchema } from "@weaverse/hydrogen/next";

type ArticlesSettings = {
  layout?: "grid" | "featured";
  showViewAll?: boolean;
};

export const schema = createSchema({
  type: "articles",
  title: "Articles",
  childTypes: ["article-item"],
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
          type: "text",
          name: "heading",
          label: "Heading",
          defaultValue: "Articles",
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
          condition: (data: ArticlesSettings) => data.showViewAll === true,
        },
        {
          type: "url",
          name: "viewAllUrl",
          label: "View all link URL",
          helpText:
            "Link to the blog containing your articles, for example /blogs/news.",
          condition: (data: ArticlesSettings) => data.showViewAll === true,
        },
      ],
    },
    {
      group: "Article information",
      inputs: [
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
          condition: (data: ArticlesSettings) => data.layout === "featured",
        },
      ],
    },
  ],
  presets: {
    layout: "grid",
    articleLimit: 4,
    heading: "Articles",
    showViewAll: true,
    viewAllLabel: "View all articles",
    showDate: true,
    showReadingTime: true,
    showExcerpt: true,
    readMoreLabel: "Read More",
  },
});

export const articleItemSchema = createSchema({
  type: "article-item",
  title: "Article item",
  limit: 4,
  settings: [
    {
      group: "Article",
      inputs: [
        {
          type: "url",
          name: "articleUrl",
          label: "Article URL",
          helpText:
            "Use a Shopify blog article URL or path, for example /blogs/news/your-article. The title, image and content will be fetched from Shopify.",
          shouldRevalidate: true,
        },
      ],
    },
  ],
});

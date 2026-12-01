import "server-only";

import { gql } from "@shopify/hydrogen";
import { createShopifyReadClient } from "./client";

const ARTICLE_QUERY = gql(`
  query SelectedArticle($blogHandle: String!, $articleHandle: String!) {
    shop {
      primaryDomain { url }
    }
    blog(handle: $blogHandle) {
      handle
      title
      articleByHandle(handle: $articleHandle) {
        id
        handle
        title
        excerpt
        content
        publishedAt
        onlineStoreUrl
        image { url altText width height }
      }
    }
  }
`);

export async function readArticleItem(
  blogHandle: string,
  articleHandle: string,
) {
  let { data, errors } = await createShopifyReadClient().graphql(
    ARTICLE_QUERY,
    {
      variables: { blogHandle, articleHandle },
    },
  );
  let blog = data?.blog;
  let article = blog?.articleByHandle;
  if (errors?.length || !blog || !article) return null;

  return {
    ...article,
    blog: { handle: blog.handle, title: blog.title },
    primaryDomainUrl: data?.shop?.primaryDomain?.url,
  };
}

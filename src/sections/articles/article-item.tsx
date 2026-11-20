"use client";

import Link from "next/link";
import { useContext } from "react";
import { cn } from "@/lib/cn";
import { STATIC_CONTENT } from "@/lib/i18n/static-content";
import { storefrontImageUrl } from "@/lib/storefront/image";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { ARTICLES_CONTEXT } from "./context";
import type { loadArticleItem } from "./loader";

export type ArticleData = NonNullable<
  Awaited<ReturnType<typeof loadArticleItem>>
>;

export default function ArticleItem({
  loaderData,
  className,
  ...rest
}: WeaverseElementProps & { loaderData?: ArticleData | null }) {
  let settings = useContext(ARTICLES_CONTEXT);
  let attributes = elementAttributes(rest);
  if (!loaderData) return <article {...attributes} hidden />;
  let { title, href, image, excerpt, publishedAt, readingMinutes } = loaderData;
  let grid = settings?.layout === "grid";
  let date = new Date(publishedAt);
  let showDate = grid && settings?.showDate && !Number.isNaN(date.getTime());
  let showTime = grid && settings?.showReadingTime && readingMinutes != null;
  return (
    <article
      {...attributes}
      className={cn("soundx-article", className)}
      data-article-ready=""
    >
      <Link href={href} className="soundx-article-link">
        <div className="soundx-article-image">
          {image && (
            // biome-ignore lint/performance/noImgElement: Shopify CDN image sizing is handled explicitly.
            <img
              src={storefrontImageUrl(image.url, 960)}
              alt={image.altText || ""}
              width={image.width ?? undefined}
              height={image.height ?? undefined}
              loading="lazy"
            />
          )}
        </div>
        <div className="soundx-article-info">
          <h3 className="soundx-article-title">{title}</h3>
          {grid ? (
            (showDate || showTime) && (
              <p className="soundx-article-meta">
                {showDate && (
                  <time dateTime={publishedAt}>
                    {new Intl.DateTimeFormat("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                      timeZone: "UTC",
                    }).format(date)}
                  </time>
                )}
                {showDate && showTime && " · "}
                {showTime &&
                  readingMinutes !== null &&
                  STATIC_CONTENT.articles.readingTime(readingMinutes)}
              </p>
            )
          ) : (
            <>
              {settings?.showExcerpt && excerpt && (
                <p className="soundx-article-excerpt">{excerpt}</p>
              )}
              {settings?.readMoreLabel && (
                <span className="soundx-article-more">
                  {settings.readMoreLabel} <span aria-hidden="true">→</span>
                </span>
              )}
            </>
          )}
        </div>
      </Link>
    </article>
  );
}
export { articleItemSchema as schema } from "./schema";

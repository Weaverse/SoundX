"use client";

import Link from "next/link";
import { type Ref, useContext } from "react";
import { cn } from "@/lib/cn";
import { STATIC_CONTENT } from "@/lib/i18n/static-content";
import { storefrontImageUrl } from "@/lib/storefront/image";
import { resolveHeading } from "@/sections/heading-level";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { useArticlesPreview } from "./blocks";
import { ARTICLES_CONTEXT } from "./context";
import type { loadArticleItem } from "./loader";
import { ARTICLE_EXAMPLES } from "./schema";

export type ArticleData = NonNullable<
  Awaited<ReturnType<typeof loadArticleItem>>
>;

export default function ArticleItem({
  loaderData,
  articleUrl,
  previewIndex = 0,
  className,
  ref,
  ...rest
}: WeaverseElementProps & {
  loaderData?: ArticleData | null;
  articleUrl?: string;
  previewIndex?: number;
  ref?: Ref<HTMLElement>;
}) {
  let settings = useContext(ARTICLES_CONTEXT);
  let preview = useArticlesPreview();
  let attributes = elementAttributes(rest);
  let example =
    preview && !articleUrl?.trim()
      ? ARTICLE_EXAMPLES[settings?.layout ?? "grid"][previewIndex]
      : undefined;
  let data =
    loaderData ??
    (example && {
      title: example.title,
      href: "",
      image: { url: example.image, altText: "", width: 1254, height: 1254 },
      excerpt:
        "Designed to amplify your listening experience and tone down our environmental impact.",
      publishedAt: "2026-08-05",
      readingMinutes: 5,
    });
  if (!data)
    return <article {...attributes} ref={ref} className={className} hidden />;
  let { title, href, image, excerpt, publishedAt, readingMinutes } = data;
  let grid = settings?.layout === "grid";
  let date = new Date(publishedAt);
  let showDate = grid && settings?.showDate && !Number.isNaN(date.getTime());
  let showTime = grid && settings?.showReadingTime && readingMinutes != null;
  let defaultTypography = "soundx-article-title-default";
  let { tag: Heading, typography } = resolveHeading(
    settings?.articleTitleHeadingLevel,
    "h3",
    defaultTypography,
  );
  let body = (
    <>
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
        {grid && (
          <div className="soundx-article-overlay" aria-hidden="true">
            {href && settings?.readMoreLabel && (
              <span className="soundx-article-overlay-label">
                {settings.readMoreLabel} <span>→</span>
              </span>
            )}
          </div>
        )}
      </div>
      <div className="soundx-article-info">
        <Heading
          className={cn(
            "soundx-article-title",
            typography,
            typography !== defaultTypography && "font-heading",
          )}
        >
          {title}
        </Heading>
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
            {href && settings?.readMoreLabel && (
              <span className="soundx-article-more">
                {settings.readMoreLabel} <span aria-hidden="true">→</span>
              </span>
            )}
          </>
        )}
      </div>
    </>
  );
  return (
    <article
      {...attributes}
      ref={ref}
      className={cn("soundx-article", className)}
      data-article-ready=""
    >
      {href ? (
        <Link href={href} className="soundx-article-link">
          {body}
        </Link>
      ) : (
        <div className="soundx-article-link">{body}</div>
      )}
    </article>
  );
}
export { articleItemSchema as schema } from "./schema";

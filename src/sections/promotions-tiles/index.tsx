"use client";

import { useItemInstance, type WeaverseImage } from "@weaverse/hydrogen/next";
import type { ReactNode, Ref } from "react";
import { cn } from "@/lib/cn";
import { resolveHeading } from "@/sections/heading-level";
import { SectionAction } from "@/sections/section-action";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import "./promotions-tiles.css";

function safeHref(value?: string) {
  let href = value?.trim();
  if (!href || href.startsWith("//") || /[\s\p{Cc}\\]/u.test(href)) {
    return undefined;
  }
  if (/^[a-z][a-z\d+.-]*:/iu.test(href)) {
    return (/^https?:\/\/[^/]/iu.test(href) ||
      /^(mailto|tel):[^/?#]/iu.test(href)) &&
      URL.canParse(href)
      ? href
      : undefined;
  }
  return URL.canParse(href, "https://soundx.invalid") ? href : undefined;
}

type SectionProps = WeaverseElementProps & {
  children?: ReactNode;
  ref?: Ref<HTMLElement>;
};

export default function PromotionsTiles({
  children,
  className,
  ref,
  ...rest
}: SectionProps) {
  let instance = useItemInstance();
  let canvas =
    instance?.weaverse.isDesignMode || instance?.weaverse.isPreviewMode;
  // SDK child references may include the legacy childIds when children is empty.
  let tiles = instance?.data.children?.length === 0 ? undefined : children;
  if (!tiles && !canvas) return null;

  return (
    <section
      {...elementAttributes(rest)}
      ref={ref}
      className={cn("soundx-promotions-tiles", className)}
      data-promotions-canvas={canvas || undefined}
    >
      {tiles}
    </section>
  );
}

type TileProps = WeaverseElementProps & {
  image?: Partial<WeaverseImage>;
  imagePosition?: string;
  imageAltText?: string;
  heading?: string;
  headingLevel?: string;
  headingColor?: string;
  description?: string;
  descriptionColor?: string;
  ctaLabel?: string;
  ctaUrl?: string;
  ref?: Ref<HTMLDivElement>;
};

export function PromotionsTile({
  image,
  imagePosition,
  imageAltText,
  heading,
  headingLevel,
  headingColor,
  description,
  descriptionColor,
  ctaLabel,
  ctaUrl,
  className,
  ref,
  ...rest
}: TileProps) {
  let weaverse = useItemInstance()?.weaverse;
  let canvas = weaverse?.isDesignMode || weaverse?.isPreviewMode;
  let src = image?.url?.trim();
  let title = heading?.trim();
  let copy = description?.trim();
  let label = ctaLabel?.trim();
  let href = safeHref(ctaUrl);
  let hasAction = label && (href || canvas);
  let hasDetails = copy || hasAction;
  if (!canvas && !src && !title && !hasDetails) return null;

  let { tag: Heading, typography } = resolveHeading(
    headingLevel,
    "h2",
    "text-heading-h4",
  );
  return (
    <div
      {...elementAttributes(rest)}
      ref={ref}
      className={cn("soundx-promotions-tile text-text-inverse", className)}
    >
      {src && (
        // biome-ignore lint/performance/noImgElement: Studio can author image URLs outside the Next optimizer allowlist.
        <img
          className="soundx-promotions-image"
          src={src}
          width={image?.width}
          height={image?.height}
          alt={imageAltText ?? ""}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: imagePosition }}
        />
      )}
      {(title || hasDetails) && (
        <div className="soundx-promotions-copy">
          {title && (
            <Heading
              className={cn("font-heading", typography)}
              style={{ color: headingColor }}
            >
              {title}
            </Heading>
          )}
          {hasDetails && (
            <div className="soundx-promotions-reveal">
              <div className="soundx-promotions-slot">
                <div
                  className={cn(
                    "soundx-promotions-details",
                    title && "soundx-promotions-details-spaced",
                  )}
                >
                  {copy && (
                    <p
                      className="soundx-promotions-description font-sans text-ui-base"
                      style={{ color: descriptionColor }}
                    >
                      {copy}
                    </p>
                  )}
                  {hasAction && (
                    <SectionAction
                      href={href}
                      editableInactive
                      variant="secondary"
                      withBorder={false}
                      className="max-w-full whitespace-normal wrap-break-word duration-[400ms] aria-disabled:cursor-not-allowed"
                    >
                      {label}
                    </SectionAction>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export { schema } from "./schema";

"use client";

import { useItemInstance, type WeaverseImage } from "@weaverse/hydrogen/next";
import Image from "next/image";
import { type CSSProperties, type ReactNode, useContext } from "react";
import { cn } from "@/lib/cn";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { SlideshowButton } from "./blocks";
import { SLIDESHOW_CONTEXT } from "./context";
import { SLIDE_DEFAULTS, SLIDE_IMAGE, type SlidePosition } from "./schema";

export default function SlideshowSlide({
  desktopImage,
  mobileImage,
  contentWidth = "design-default",
  verticalPadding = "design-default",
  contentPosition = "design-default",
  imagePosition = SLIDE_DEFAULTS.imagePosition,
  useDesignOverlay = SLIDE_DEFAULTS.useDesignOverlay,
  overlayOpacity = SLIDE_DEFAULTS.overlayOpacity,
  eyebrow,
  heading,
  description,
  buttonLabel,
  buttonUrl,
  useContentBlocks,
  children,
  className,
  ...rest
}: WeaverseElementProps & {
  desktopImage?: WeaverseImage;
  mobileImage?: WeaverseImage;
  contentWidth?: "design-default" | "full" | "stretch" | "fixed";
  verticalPadding?: "design-default" | "none" | "small" | "medium" | "large";
  contentPosition?: "design-default" | SlidePosition;
  imagePosition?: SlidePosition;
  useDesignOverlay?: boolean;
  overlayOpacity?: number;
  eyebrow?: string;
  heading?: string;
  description?: string;
  buttonLabel?: string;
  buttonUrl?: string;
  useContentBlocks?: boolean;
  children?: ReactNode;
}) {
  let context = useContext(SLIDESHOW_CONTEXT);
  let savedChildren = useItemInstance()?.data.children;
  // The SDK falls back to childIds even for an explicit empty list.
  let blocks =
    Array.isArray(savedChildren) && savedChildren.length === 0
      ? null
      : children;
  let attrs = elementAttributes(rest);
  let id = attrs["data-wv-id"];
  let active = Boolean(id && context?.activeId === id);
  let image = desktopImage?.url
    ? desktopImage
    : mobileImage?.url
      ? mobileImage
      : context?.studio
        ? SLIDE_IMAGE
        : undefined;
  let customLayout =
    contentWidth !== "design-default" ||
    verticalPadding !== "design-default" ||
    contentPosition !== "design-default";
  return (
    <div
      {...attrs}
      className={cn("soundx-slideshow-slide", className)}
      data-active={active}
      data-custom-layout={customLayout || undefined}
      data-content-width={contentWidth}
      data-vertical-padding={verticalPadding}
      data-content-position={contentPosition}
      style={
        useDesignOverlay === false
          ? ({ "--slide-overlay": `${overlayOpacity}%` } as CSSProperties)
          : undefined
      }
      aria-hidden={!active}
      inert={!active}
      hidden={!image?.url}
    >
      {image?.url && (
        <picture style={{ position: "absolute", inset: 0, display: "block" }}>
          {mobileImage?.url && (
            <source media="(width < 768px)" srcSet={mobileImage.url} />
          )}
          <Image
            src={image.url}
            alt={image.altText || ""}
            fill
            unoptimized
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: imagePosition }}
          />
        </picture>
      )}
      <div className="soundx-slideshow-copy">
        {useContentBlocks === true ? (
          blocks
        ) : (
          <>
            {eyebrow && <p className="soundx-slideshow-eyebrow">{eyebrow}</p>}
            {heading && (
              <h2 className="soundx-slideshow-heading font-heading">
                {heading}
              </h2>
            )}
            {description && (
              <p className="soundx-slideshow-description">{description}</p>
            )}
            <SlideshowButton buttonLabel={buttonLabel} buttonUrl={buttonUrl} />
          </>
        )}
      </div>
    </div>
  );
}
export { slideshowSlideSchema as schema } from "./schema";

"use client";

import type { WeaverseImage } from "@weaverse/hydrogen/next";
import Image from "next/image";
import { useContext } from "react";
import { SectionAction } from "@/sections/section-action";
import { cn } from "@/lib/cn";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { SLIDESHOW_CONTEXT } from "./context";
import { SLIDE_IMAGE } from "./schema";

export default function SlideshowSlide({
  desktopImage,
  mobileImage,
  eyebrow,
  heading,
  description,
  buttonLabel,
  buttonUrl,
  className,
  ...rest
}: WeaverseElementProps & {
  desktopImage?: WeaverseImage;
  mobileImage?: WeaverseImage;
  eyebrow?: string;
  heading?: string;
  description?: string;
  buttonLabel?: string;
  buttonUrl?: string;
}) {
  let context = useContext(SLIDESHOW_CONTEXT);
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
  return (
    <div
      {...attrs}
      className={cn("soundx-slideshow-slide", className)}
      data-active={active}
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
          />
        </picture>
      )}
      <div className="soundx-slideshow-copy">
        {eyebrow && <p className="soundx-slideshow-eyebrow">{eyebrow}</p>}
        {heading && (
          <h2 className="soundx-slideshow-heading font-heading">{heading}</h2>
        )}
        {description && (
          <p className="soundx-slideshow-description">{description}</p>
        )}
        {buttonLabel && (
          <SectionAction
            href={buttonUrl}
            className="soundx-slideshow-cta"
            variant={context?.centered ? "secondary" : "primary"}
            withBorder={false}
          >
            {buttonLabel}
          </SectionAction>
        )}
      </div>
    </div>
  );
}
export { slideshowSlideSchema as schema } from "./schema";

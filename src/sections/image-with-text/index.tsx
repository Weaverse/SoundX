import type { WeaverseImage } from "@weaverse/hydrogen/next";
import type { CSSProperties } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { IMAGE_WITH_TEXT_DEFAULTS } from "./schema";
import "./image-with-text.css";

type ImageWithTextProps = WeaverseElementProps & {
  desktopImage?: Partial<WeaverseImage>;
  mobileImage?: Partial<WeaverseImage>;
  imageAltText?: string;
  eyebrow?: string;
  heading?: string;
  description?: string;
  buttonLabel?: string;
  buttonUrl?: string;
  enableDesktopRadius?: boolean;
  desktopRadius?: number;
  enableMobileRadius?: boolean;
  mobileRadius?: number;
};

export default function ImageWithText({
  desktopImage = IMAGE_WITH_TEXT_DEFAULTS.desktopImage,
  mobileImage = IMAGE_WITH_TEXT_DEFAULTS.mobileImage,
  imageAltText = IMAGE_WITH_TEXT_DEFAULTS.imageAltText,
  eyebrow = IMAGE_WITH_TEXT_DEFAULTS.eyebrow,
  heading = IMAGE_WITH_TEXT_DEFAULTS.heading,
  description = IMAGE_WITH_TEXT_DEFAULTS.description,
  buttonLabel = IMAGE_WITH_TEXT_DEFAULTS.buttonLabel,
  buttonUrl = IMAGE_WITH_TEXT_DEFAULTS.buttonUrl,
  enableDesktopRadius = IMAGE_WITH_TEXT_DEFAULTS.enableDesktopRadius,
  desktopRadius = IMAGE_WITH_TEXT_DEFAULTS.desktopRadius,
  enableMobileRadius = IMAGE_WITH_TEXT_DEFAULTS.enableMobileRadius,
  mobileRadius = IMAGE_WITH_TEXT_DEFAULTS.mobileRadius,
  className,
  ...rest
}: ImageWithTextProps) {
  let image = desktopImage?.url ? desktopImage : mobileImage;
  let label = buttonLabel?.trim();
  let href = buttonUrl?.trim();
  let radii = {
    "--image-with-text-desktop-radius": enableDesktopRadius
      ? `${desktopRadius}px`
      : "0px",
    "--image-with-text-mobile-radius": enableMobileRadius
      ? `${mobileRadius}px`
      : "0px",
  } as CSSProperties;

  return (
    <section
      {...elementAttributes(rest)}
      className={cn("soundx-image-with-text", className)}
      style={radii}
    >
      <div
        className="soundx-image-with-text-row"
        data-has-image={Boolean(image?.url)}
      >
        <div className="soundx-image-with-text-info">
          {(eyebrow || heading) && (
            <div className="soundx-image-with-text-heading">
              {eyebrow && (
                <p className="font-sans text-ui-base text-text-subtle">
                  {eyebrow}
                </p>
              )}
              {heading && (
                <h2 className="font-heading text-heading-h4 min-[1024px]:text-heading-h3">
                  {heading}
                </h2>
              )}
            </div>
          )}
          {description && <p className="font-body text-base">{description}</p>}
          {label && href && (
            <Button href={href} className="max-w-full whitespace-normal">
              {label}
            </Button>
          )}
        </div>
        {image?.url && (
          <picture className="soundx-image-with-text-media">
            {mobileImage?.url && image !== mobileImage && (
              <source media="(width < 1024px)" srcSet={mobileImage.url} />
            )}
            <img
              src={image.url}
              alt={imageAltText?.trim() || image.altText || ""}
              width={image.width}
              height={image.height}
              loading="lazy"
              decoding="async"
            />
          </picture>
        )}
      </div>
    </section>
  );
}

export { schema } from "./schema";

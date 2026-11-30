import { useItemInstance, type WeaverseImage } from "@weaverse/hydrogen/next";
import Image from "next/image";
import type { CSSProperties, ReactNode, Ref } from "react";
import { cn } from "@/lib/cn";
import { resolveHeading } from "@/sections/heading-level";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { PRODUCT_SLIDER_DEFAULTS } from "./schema";

type BannerProps = WeaverseElementProps & {
  image?: Partial<WeaverseImage> | null;
  altText?: string;
  textColor?: string;
  overlay?: number;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
};

export function ProductSliderBanner({
  image = PRODUCT_SLIDER_DEFAULTS.image,
  altText,
  textColor = PRODUCT_SLIDER_DEFAULTS.textColor,
  overlay = PRODUCT_SLIDER_DEFAULTS.overlay,
  children,
  className,
  ref,
  ...rest
}: BannerProps) {
  let instance = useItemInstance();
  let opacity = Math.min(100, Math.max(0, overlay)) / 100;
  return (
    <div
      {...elementAttributes(rest)}
      className={cn("soundx-product-slider-banner", className)}
      ref={ref}
      style={
        {
          color: textColor?.trim() || PRODUCT_SLIDER_DEFAULTS.textColor,
          "--product-slider-overlay": opacity,
        } as CSSProperties
      }
    >
      {image?.url && (
        <Image
          src={image.url}
          alt={
            altText?.trim() || ("altText" in image ? image.altText : "") || ""
          }
          fill
          unoptimized
          sizes="(min-width: 768px) 50vw, 100vw"
          className="soundx-product-slider-banner-image object-cover"
        />
      )}
      {instance?.data.children?.length !== 0 && children}
    </div>
  );
}

type BannerTextProps = WeaverseElementProps & {
  text?: string;
  ref?: Ref<HTMLParagraphElement>;
};

export function ProductSliderEyebrow({
  text,
  className,
  ref,
  ...rest
}: BannerTextProps) {
  return (
    <p
      {...elementAttributes(rest)}
      ref={ref}
      className={cn(
        "soundx-product-slider-eyebrow font-sans text-ui-base-medium",
        className,
      )}
    >
      {text}
    </p>
  );
}

type BannerHeadingProps = WeaverseElementProps & {
  text?: string;
  headingLevel?: string;
  ref?: Ref<HTMLHeadingElement>;
};

export function ProductSliderHeading({
  text,
  headingLevel,
  className,
  ref,
  ...rest
}: BannerHeadingProps) {
  let { tag: Heading, typography } = resolveHeading(
    headingLevel,
    "h2",
    "text-heading-h5 md:text-heading-h4",
  );
  return (
    <Heading
      {...elementAttributes(rest)}
      ref={ref}
      className={cn(
        "soundx-product-slider-heading font-heading",
        typography,
        className,
      )}
    >
      {text}
    </Heading>
  );
}

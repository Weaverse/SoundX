import type { WeaverseImage } from "@weaverse/hydrogen/next";
import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";

export function FeaturedProductImage({
  image,
  altText,
  className,
  ...rest
}: WeaverseElementProps & { image?: WeaverseImage; altText?: string }) {
  return (
    <div
      {...elementAttributes(rest)}
      className={cn("soundx-featured-media", className)}
      hidden={!image?.url}
      data-gallery-image={image?.url ? "" : undefined}
    >
      {image?.url && (
        <Image
          src={image.url}
          alt={altText || image.altText || ""}
          fill
          unoptimized
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
      )}
    </div>
  );
}

export function FeaturedProductSpecGroup({
  heading,
  children,
  className,
  ...rest
}: WeaverseElementProps & { heading?: string; children?: ReactNode }) {
  return (
    <section
      {...elementAttributes(rest)}
      className={cn("soundx-featured-group", className)}
    >
      {heading && <h3>{heading}</h3>}
      <dl>{children}</dl>
    </section>
  );
}

export function FeaturedProductSpecRow({
  label,
  value,
  className,
  ...rest
}: WeaverseElementProps & { label?: string; value?: string }) {
  return (
    <div
      {...elementAttributes(rest)}
      className={cn("soundx-featured-row", className)}
    >
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

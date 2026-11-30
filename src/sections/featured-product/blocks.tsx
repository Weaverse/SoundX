import type { WeaverseImage } from "@weaverse/hydrogen/next";
import Image from "next/image";
import { createContext, type ReactNode, type Ref, useContext } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { resolveHeading } from "@/sections/heading-level";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";

export const FEATURED_PRODUCT_HREF = createContext<string | undefined>(
  undefined,
);

type TextProps<T> = WeaverseElementProps & {
  content?: string;
  ref?: Ref<T>;
};

export function FeaturedProductShipping({
  content,
  className,
  ref,
  ...rest
}: TextProps<HTMLParagraphElement>) {
  if (!content?.trim()) return null;
  return (
    <p
      {...elementAttributes(rest)}
      ref={ref}
      className={cn("soundx-featured-shipping", className)}
    >
      <Image
        src="/icons/featured-product/package.svg"
        alt=""
        width={16}
        height={16}
        unoptimized
      />
      <span>{content}</span>
    </p>
  );
}

export function FeaturedProductHeading({
  content,
  headingLevel,
  className,
  ref,
  ...rest
}: TextProps<HTMLHeadingElement> & { headingLevel?: string }) {
  let { tag: Heading, typography } = resolveHeading(
    headingLevel,
    "h2",
    "text-heading-h4",
  );
  if (!content) return null;
  return (
    <Heading
      {...elementAttributes(rest)}
      ref={ref}
      className={cn("font-heading", typography, className)}
    >
      {content}
    </Heading>
  );
}

export function FeaturedProductDescription({
  content,
  className,
  ref,
  ...rest
}: TextProps<HTMLParagraphElement>) {
  if (!content) return null;
  return (
    <p {...elementAttributes(rest)} ref={ref} className={className}>
      {content}
    </p>
  );
}

export function FeaturedProductShopNow({
  label,
  className,
  ref,
  ...rest
}: WeaverseElementProps & {
  label?: string;
  ref?: Ref<HTMLAnchorElement | HTMLButtonElement>;
}) {
  let href = useContext(FEATURED_PRODUCT_HREF);
  if (!label) return null;
  let attributes = elementAttributes(rest);
  return href ? (
    <Button
      {...attributes}
      ref={ref as Ref<HTMLAnchorElement>}
      href={href}
      size="sm"
      className={className}
    >
      {label}
    </Button>
  ) : (
    <Button
      {...attributes}
      ref={ref as Ref<HTMLButtonElement>}
      disabled
      size="sm"
      className={className}
    >
      {label}
    </Button>
  );
}

export function FeaturedProductNote({
  content,
  className,
  ref,
  ...rest
}: TextProps<HTMLParagraphElement>) {
  if (!content) return null;
  return (
    <p
      {...elementAttributes(rest)}
      ref={ref}
      className={cn("soundx-featured-note", className)}
    >
      <Image
        src="/icons/featured-product/shield-check.svg"
        alt=""
        width={20}
        height={20}
      />
      <span>{content}</span>
    </p>
  );
}

export function FeaturedProductImage({
  image,
  altText,
  className,
  ref,
  ...rest
}: WeaverseElementProps & {
  image?: WeaverseImage;
  altText?: string;
  ref?: Ref<HTMLDivElement>;
}) {
  return (
    <div
      {...elementAttributes(rest)}
      ref={ref}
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

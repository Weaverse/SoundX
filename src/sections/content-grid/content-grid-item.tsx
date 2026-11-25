import type { WeaverseImage } from "@weaverse/hydrogen/next";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";

type ContentGridItemProps = WeaverseElementProps & {
  image?: WeaverseImage;
  mobileImage?: WeaverseImage;
  altText?: string;
  heading?: string;
  linkUrl?: string;
};

export default function ContentGridItem({
  image,
  mobileImage,
  altText,
  heading,
  linkUrl,
  className,
  ...rest
}: ContentGridItemProps) {
  let fallbackImage = image?.url ? image : mobileImage;
  let content = (
    <>
      {fallbackImage?.url && (
        <picture style={{ position: "absolute", inset: 0, display: "block" }}>
          {mobileImage?.url && (
            <source media="(width < 1024px)" srcSet={mobileImage.url} />
          )}
          <Image
            src={fallbackImage.url}
            alt={altText?.trim() || fallbackImage.altText || ""}
            fill
            unoptimized
            className="soundx-content-grid-item-image object-cover"
            loading="lazy"
          />
        </picture>
      )}
      {heading && (
        <h3 className="soundx-content-grid-item-heading font-heading text-heading-h4">
          {heading}
        </h3>
      )}
    </>
  );
  let attributes = elementAttributes(rest);
  let classes = cn("soundx-content-grid-item", className);

  return linkUrl ? (
    <Link
      {...attributes}
      href={linkUrl}
      className={classes}
      aria-label={heading || altText || fallbackImage?.altText || undefined}
    >
      {content}
    </Link>
  ) : (
    <div {...attributes} className={classes}>
      {content}
    </div>
  );
}

export { contentGridItemSchema as schema } from "./schema";

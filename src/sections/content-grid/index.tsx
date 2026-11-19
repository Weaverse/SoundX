import type { WeaverseImage } from "@weaverse/hydrogen/next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import "./content-grid.css";

type ContentGridProps = WeaverseElementProps & {
  heading?: string;
  linkLabel?: string;
  linkUrl?: string;
  enableZoom?: boolean;
  animationDuration?: number;
  showBanner?: boolean;
  bannerImage?: WeaverseImage;
  bannerAltText?: string;
  bannerHeading?: string;
  bannerDescription?: string;
  bannerButtonLabel?: string;
  bannerButtonUrl?: string;
  children?: ReactNode;
};

export default function ContentGrid({
  heading,
  linkLabel,
  linkUrl,
  enableZoom,
  animationDuration,
  showBanner,
  bannerImage,
  bannerAltText,
  bannerHeading,
  bannerDescription,
  bannerButtonLabel,
  bannerButtonUrl,
  children,
  className,
  ...rest
}: ContentGridProps) {
  let duration =
    typeof animationDuration === "number" && Number.isFinite(animationDuration)
      ? Math.max(200, Math.min(1000, animationDuration))
      : undefined;

  return (
    <section
      {...elementAttributes(rest)}
      className={cn("soundx-content-grid", className)}
      data-zoom={enableZoom === true}
      data-banner={showBanner === true}
      style={
        {
          "--content-grid-duration":
            duration === undefined ? undefined : `${duration}ms`,
        } as CSSProperties
      }
    >
      <div className="soundx-content-grid-container">
        <div className="soundx-content-grid-layout">
          <header className="soundx-content-grid-heading">
            {heading && (
              <h2 className="font-heading text-heading-h4 lg:text-heading-h2">
                {heading}
              </h2>
            )}
            {linkLabel && linkUrl && (
              <Link
                href={linkUrl}
                className="font-sans text-ui-base-medium underline-offset-4 hover:underline"
              >
                {linkLabel}
              </Link>
            )}
          </header>
          {children}
          {showBanner && (
            <aside className="soundx-content-grid-banner">
              {bannerImage?.url && (
                <Image
                  src={bannerImage.url}
                  alt={bannerAltText?.trim() || bannerImage.altText || ""}
                  width={bannerImage.width}
                  height={bannerImage.height}
                  unoptimized
                  className="soundx-content-grid-banner-image"
                />
              )}
              <div className="soundx-content-grid-banner-content">
                {bannerHeading && (
                  <h3 className="font-heading text-heading-h5">
                    {bannerHeading}
                  </h3>
                )}
                {bannerDescription && (
                  <p className="font-sans text-ui-base">{bannerDescription}</p>
                )}
                {bannerButtonLabel &&
                  (bannerButtonUrl ? (
                    <Button href={bannerButtonUrl}>{bannerButtonLabel}</Button>
                  ) : (
                    <Button disabled>{bannerButtonLabel}</Button>
                  ))}
              </div>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}

export { schema } from "./schema";

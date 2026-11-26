import type { WeaverseImage } from "@weaverse/hydrogen/next";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

import { cn } from "@/lib/cn";
import { SectionAction } from "@/sections/section-action";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import "./content-grid.css";

type ContentGridProps = WeaverseElementProps & {
  contentWidth?: "design-default" | "full" | "stretch" | "fixed";
  verticalPadding?: "design-default" | "none" | "small" | "medium" | "large";
  heading?: string;
  linkLabel?: string;
  linkUrl?: string;
  enableZoom?: boolean;
  animationDuration?: number;
  showBanner?: boolean;
  bannerImage?: WeaverseImage;
  bannerAltText?: string;
  bannerImagePosition?: CSSProperties["objectPosition"];
  bannerOverlayOpacity?: number;
  bannerHeading?: string;
  bannerDescription?: string;
  bannerButtonLabel?: string;
  bannerButtonUrl?: string;
  children?: ReactNode;
};

export default function ContentGrid({
  contentWidth = "design-default",
  verticalPadding = "design-default",
  heading,
  linkLabel,
  linkUrl,
  enableZoom,
  animationDuration,
  showBanner,
  bannerImage,
  bannerAltText,
  bannerImagePosition = "center center",
  bannerOverlayOpacity = 0,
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
      data-vertical-padding={verticalPadding}
      style={
        {
          "--content-grid-duration":
            duration === undefined ? undefined : `${duration}ms`,
        } as CSSProperties
      }
    >
      <div
        className={cn(
          "soundx-content-grid-container",
          (contentWidth === "design-default" || contentWidth === "fixed") &&
            "max-w-page",
        )}
        data-content-width={contentWidth}
      >
        <div className="soundx-content-grid-layout">
          <header className="soundx-content-grid-heading">
            {heading && (
              <h2 className="font-heading text-heading-h4">{heading}</h2>
            )}
            {linkLabel && (
              <SectionAction
                href={linkUrl}
                textLink
                className="font-sans text-ui-base-medium underline-offset-4 hover:underline"
              >
                {linkLabel}
              </SectionAction>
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
                  style={{ objectPosition: bannerImagePosition }}
                />
              )}
              {bannerImage?.url && bannerOverlayOpacity > 0 && (
                <span
                  aria-hidden="true"
                  className="soundx-content-grid-overlay"
                  style={{ opacity: bannerOverlayOpacity / 100 }}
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
                {bannerButtonLabel && (
                  <SectionAction
                    href={bannerButtonUrl}
                    className="soundx-content-grid-banner-action"
                    showInactive
                  >
                    {bannerButtonLabel}
                  </SectionAction>
                )}
              </div>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}

export { schema } from "./schema";

import { useWeaverse } from "@weaverse/hydrogen/next";
import type { Ref } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { resolveHeading } from "@/sections/heading-level";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";

import { AdDiamond } from "./diamond";
import type { AdsBackground } from "./schema";

type BannerProps = WeaverseElementProps & {
  background?: AdsBackground;
  image?: { url?: string } | null;
  imagePosition?: string;
  overlayOpacity?: number;
  title?: string;
  headingLevel?: string;
  description?: string;
  ctaLabel?: string;
  loaderData?: { handle: string } | null;
  ref?: Ref<HTMLDivElement>;
};

export default function AdBanner({
  background,
  image,
  imagePosition,
  overlayOpacity,
  title,
  headingLevel,
  description,
  ctaLabel,
  loaderData,
  className,
  ref,
  ...rest
}: BannerProps) {
  let weaverse = useWeaverse();
  let showInertCta = weaverse?.isDesignMode || weaverse?.isPreviewMode;
  let href = loaderData?.handle
    ? `/collections/${encodeURIComponent(loaderData.handle)}`
    : null;
  let { tag: Heading, typography } = resolveHeading(
    headingLevel,
    "h2",
    "text-heading-h5",
  );
  let diamond =
    background === "blue-diamond" || background === "beige-diamond"
      ? background
      : undefined;
  let imageUrl = diamond ? undefined : image?.url;

  return (
    <div
      {...elementAttributes(rest)}
      ref={ref}
      className={cn(
        "soundx-ads__banner rounded-md text-text-inverse",
        !diamond && "bg-header-background",
        className,
      )}
    >
      {diamond && <AdDiamond paint={diamond} />}
      {imageUrl && (
        <>
          {/* biome-ignore lint/performance/noImgElement: Studio controls the decorative media URL and crop. */}
          <img
            className="soundx-ads__background soundx-ads__image soundx-ads__media"
            src={imageUrl}
            alt=""
            style={{ objectPosition: imagePosition }}
          />
          <span
            aria-hidden="true"
            className="soundx-ads__background soundx-ads__overlay"
            style={{
              opacity:
                typeof overlayOpacity === "number"
                  ? overlayOpacity / 100
                  : undefined,
            }}
          />
        </>
      )}
      <div className="soundx-ads__content">
        {title && (
          <Heading className={cn("font-heading", typography)}>{title}</Heading>
        )}
        {description && <p className="font-sans text-ui-base">{description}</p>}
        {ctaLabel && href && (
          <Button
            className="soundx-ads__cta focus-visible:outline-text-inverse"
            href={href}
            prefetch={false}
          >
            {ctaLabel}
          </Button>
        )}
        {ctaLabel && !href && showInertCta && (
          <Button className="soundx-ads__cta" disabled>
            {ctaLabel}
          </Button>
        )}
      </div>
    </div>
  );
}

export { bannerSchema as schema } from "./schema";

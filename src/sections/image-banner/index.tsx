import type { WeaverseImage } from "@weaverse/hydrogen/next";
import { SectionAction } from "@/sections/section-action";
import { cn } from "@/lib/cn";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { IMAGE_BANNER_DEFAULTS, IMAGE_BANNER_MEDIA } from "./schema";
import "./image-banner.css";

const PAGE_GUTTERS =
  "px-page-mobile md:max-[1024px]:px-page-tablet min-[1024px]:px-page-desktop";

const CONTENT_WIDTH_CLASSES = {
  full: "",
  stretch: PAGE_GUTTERS,
  fixed: `mx-auto max-w-page ${PAGE_GUTTERS}`,
};

const VERTICAL_PADDING_CLASSES = {
  none: "py-0",
  small: "py-4 md:max-[1024px]:py-6 min-[1024px]:py-8",
  medium: "py-8 md:max-[1024px]:py-12 min-[1024px]:py-16",
  large: "py-12 md:max-[1024px]:py-24 min-[1024px]:py-32",
};

type ImageBannerProps = WeaverseElementProps & {
  layout?: "bottom-split" | "centered";
  contentWidth?: "design-default" | keyof typeof CONTENT_WIDTH_CLASSES;
  verticalPadding?: "design-default" | keyof typeof VERTICAL_PADDING_CLASSES;
  image?: WeaverseImage;
  mobileImage?: WeaverseImage;
  imagePosition?: `${"top" | "center" | "bottom"} ${"left" | "center" | "right"}`;
  useDesignOverlay?: boolean;
  overlayOpacity?: number;
  heading?: string;
  buttonLabel?: string;
  buttonLink?: string;

  // Bottom split
  description?: string;

  // Centered
  eyebrow?: string;
  scrollingText?: string;
  secondaryButtonLabel?: string;
  secondaryButtonLink?: string;
};

export default function ImageBanner({
  layout,
  contentWidth = "design-default",
  verticalPadding = "design-default",
  image,
  mobileImage,
  imagePosition = IMAGE_BANNER_DEFAULTS.imagePosition,
  useDesignOverlay = IMAGE_BANNER_DEFAULTS.useDesignOverlay,
  overlayOpacity = IMAGE_BANNER_DEFAULTS.overlayOpacity,
  heading,
  description,
  buttonLabel,
  buttonLink,
  eyebrow,
  scrollingText,
  secondaryButtonLabel,
  secondaryButtonLink,
  className,
  ...rest
}: ImageBannerProps) {
  let centered = layout === "centered";
  let manualOverlay = useDesignOverlay === false;
  let contentWidthClass =
    contentWidth === "design-default"
      ? centered
        ? "mx-auto max-w-[1480px] px-5 md:px-8"
        : `mx-auto max-w-[1400px] ${PAGE_GUTTERS}`
      : CONTENT_WIDTH_CLASSES[contentWidth];
  let defaultMedia = IMAGE_BANNER_MEDIA[centered ? "centered" : "bottom-split"];
  let hasAuthoredImage = Boolean(image?.url || mobileImage?.url);
  let backgroundImage = image?.url
    ? image
    : mobileImage?.url
      ? mobileImage
      : defaultMedia.desktop;
  let responsiveImage = hasAuthoredImage ? mobileImage : defaultMedia.mobile;
  let label = buttonLabel?.trim();
  let href = buttonLink?.trim();
  let secondaryLabel = secondaryButtonLabel?.trim();
  let secondaryHref = secondaryButtonLink?.trim();
  let marqueeText = scrollingText?.trim();
  let primaryCTA = label && (
    <SectionAction
      href={href}
      variant="secondary"
      withBorder={false}
      style={{ transitionDuration: "300ms" }}
    >
      {label}
    </SectionAction>
  );

  return (
    <section
      {...elementAttributes(rest)}
      className={cn(
        "relative isolate flex w-full flex-col bg-text-main text-text-inverse",
        centered
          ? "min-h-[720px] justify-center overflow-hidden md:min-h-[972px]"
          : "min-h-[75vw] justify-end md:min-h-[min(56.25vw,972px)]",
        verticalPadding === "design-default"
          ? centered
            ? "py-10"
            : "py-8 min-[1024px]:py-20"
          : VERTICAL_PADDING_CLASSES[verticalPadding],
        className,
      )}
    >
      {backgroundImage?.url && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <picture>
            {responsiveImage?.url && (
              <source media="(width < 768px)" srcSet={responsiveImage.url} />
            )}
            <img
              src={backgroundImage.url}
              alt=""
              width={backgroundImage.width}
              height={backgroundImage.height}
              className="absolute inset-0 size-full object-cover"
              style={{ objectPosition: imagePosition }}
            />
          </picture>
          <div
            className={cn(
              "absolute inset-0",
              !manualOverlay &&
                (centered
                  ? "bg-media-overlay/19"
                  : "bg-media-overlay/20 min-[1024px]:hidden"),
            )}
            style={
              manualOverlay
                ? {
                    backgroundColor: `color-mix(in srgb, var(--color-media-overlay) ${overlayOpacity}%, transparent)`,
                  }
                : undefined
            }
          />
        </div>
      )}

      {centered ? (
        <>
          <div
            className={cn(
              "relative z-10 flex w-full flex-col items-center gap-8 text-center",
              contentWidthClass,
            )}
          >
            {eyebrow && (
              <p className="font-body text-body-semibold">{eyebrow}</p>
            )}
            {heading && (
              <h2 className="max-w-full wrap-break-word font-heading text-heading-h3 [font-optical-sizing:none]">
                {heading}
              </h2>
            )}
            {(primaryCTA || secondaryLabel) && (
              <div className="flex max-w-full flex-col items-center justify-center gap-3 md:flex-row md:flex-wrap md:gap-5">
                {primaryCTA}
                {secondaryLabel && (
                  <SectionAction
                    href={secondaryHref}
                    style={{ transitionDuration: "300ms" }}
                  >
                    {secondaryLabel}
                  </SectionAction>
                )}
              </div>
            )}
          </div>
          {marqueeText && (
            <div className="pointer-events-none absolute inset-x-0 bottom-[19px] overflow-hidden py-3 md:bottom-[60px]">
              <span className="sr-only">{marqueeText}</span>
              <div
                aria-hidden="true"
                className="soundx-image-banner-track -ms-[554.5px] flex w-max whitespace-nowrap font-heading text-[72px]/[1.1] font-semibold [font-optical-sizing:none] md:-ms-[154px] md:text-[96px]/[1.1]"
              >
                {[0, 1].map((copy) => (
                  <div
                    key={copy}
                    className="flex min-w-[calc(100vw+554.5px)] shrink-0 justify-around gap-[1em] pr-[1em] md:min-w-[calc(100vw+154px)]"
                  >
                    <span>{marqueeText}</span>
                    <span>{marqueeText}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        <div
          className={cn(
            "relative grid w-full grid-cols-1 gap-2 [font-optical-sizing:none] md:grid-cols-2",
            contentWidthClass,
          )}
        >
          {heading && (
            <h2 className="m-0 wrap-break-word font-heading text-heading-h4">
              {heading}
            </h2>
          )}

          {(description || primaryCTA) && (
            <div className="flex min-w-0 flex-col items-start gap-5 md:col-start-2">
              {description && (
                <p className="m-0 wrap-break-word font-sans text-ui-base">
                  {description}
                </p>
              )}
              {primaryCTA}
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export { schema } from "./schema";

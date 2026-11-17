import type { WeaverseImage } from "@weaverse/hydrogen/next";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import "./image-banner.css";

type ImageBannerProps = WeaverseElementProps & {
  layout?: "bottom-split" | "centered";
  image?: WeaverseImage;
  mobileImage?: WeaverseImage;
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
  image,
  mobileImage,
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
  let backgroundImage = image?.url ? image : mobileImage;
  let label = buttonLabel?.trim();
  let href = buttonLink?.trim();
  let secondaryLabel = secondaryButtonLabel?.trim();
  let secondaryHref = secondaryButtonLink?.trim();
  let marqueeText = scrollingText?.trim();
  let primaryCTA = label && href && (
    <Button
      href={href}
      variant="secondary"
      withBorder={false}
      style={{ transitionDuration: "300ms" }}
    >
      {label}
    </Button>
  );

  return (
    <section
      {...elementAttributes(rest)}
      className={cn(
        "relative isolate flex w-full flex-col bg-text-main text-text-inverse",
        centered
          ? "min-h-[720px] justify-center overflow-hidden py-10 md:min-h-[972px]"
          : "min-h-[100vw] justify-end py-8 md:min-h-[min(61.86vw,1069px)] md:py-20",
        className,
      )}
    >
      {backgroundImage?.url && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <picture>
            {image?.url && mobileImage?.url && (
              <source media="(width < 768px)" srcSet={mobileImage.url} />
            )}
            <img
              src={backgroundImage.url}
              alt=""
              width={backgroundImage.width}
              height={backgroundImage.height}
              className="absolute inset-0 size-full object-cover"
            />
          </picture>
          <div
            className={cn(
              "absolute inset-0",
              centered ? "bg-black/19" : "bg-black/20",
            )}
          />
        </div>
      )}

      {centered ? (
        <>
          <div className="relative z-10 mx-auto flex w-full max-w-[1480px] flex-col items-center gap-8 px-5 text-center md:px-8">
            {eyebrow && (
              <p className="font-body text-body-semibold">{eyebrow}</p>
            )}
            {heading && (
              <h2 className="max-w-full wrap-break-word font-heading text-heading-h3 [font-optical-sizing:none]">
                {heading}
              </h2>
            )}
            {(primaryCTA || (secondaryLabel && secondaryHref)) && (
              <div className="flex max-w-full flex-col items-center justify-center gap-3 md:flex-row md:flex-wrap md:gap-5">
                {primaryCTA}
                {secondaryLabel && secondaryHref && (
                  <Button
                    href={secondaryHref}
                    style={{ transitionDuration: "300ms" }}
                  >
                    {secondaryLabel}
                  </Button>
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
        <div className="relative mx-auto grid w-full max-w-[1480px] grid-cols-1 gap-2 px-5 md:grid-cols-2 md:px-8">
          {heading && (
            <h2 className="m-0 wrap-break-word font-heading text-heading-h4 max-md:[font-optical-sizing:none]">
              {heading}
            </h2>
          )}

          {(description || (label && href)) && (
            <div className="flex min-w-0 flex-col items-start gap-5 md:col-start-2">
              {description && (
                <p className="m-0 wrap-break-word font-sans text-ui-sm md:text-ui-base">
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

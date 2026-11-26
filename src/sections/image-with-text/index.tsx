import type { WeaverseImage } from "@weaverse/hydrogen/next";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { SectionAction } from "@/sections/section-action";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import {
  DEFAULT_IMAGE_WITH_TEXT_POSITION,
  IMAGE_WITH_TEXT_DEFAULTS,
  IMAGE_WITH_TEXT_STORY_DEFAULTS,
  type ImageWithTextVerticalPadding,
  type ImageWithTextWidth,
} from "./schema";
import "./image-with-text.css";

const PAGE_GUTTERS =
  "px-page-mobile min-[768px]:px-page-tablet min-[1024px]:px-page-desktop";

// Pilot uses 48em and 64em; SoundX's `lg` starts at 1440px.
const VERTICAL_PADDING_CLASSES: Record<ImageWithTextVerticalPadding, string> = {
  "design-default": "",
  none: "py-0",
  small: "py-4 min-[48em]:py-6 min-[64em]:py-8",
  medium: "py-8 min-[48em]:py-12 min-[64em]:py-16",
  large: "py-12 min-[48em]:py-24 min-[64em]:py-32",
};

type StoryProps = WeaverseElementProps & {
  desktopImage?: Partial<WeaverseImage>;
  mobileImage?: Partial<WeaverseImage>;
  imagePosition?: `${"top" | "center" | "bottom"} ${"left" | "center" | "right"}`;
  imageAltText?: string;
  eyebrow?: string;
  heading?: string;
  description?: string;
  buttonLabel?: string;
  buttonUrl?: string;
};

type ImageWithTextProps = StoryProps & {
  children?: ReactNode;
  width?: ImageWithTextWidth;
  verticalPadding?: ImageWithTextVerticalPadding;
  enableDesktopRadius?: boolean;
  desktopRadius?: number;
  enableMobileRadius?: boolean;
  mobileRadius?: number;
};

function ImageWithTextRow({
  desktopImage,
  mobileImage,
  imagePosition = DEFAULT_IMAGE_WITH_TEXT_POSITION,
  imageAltText,
  eyebrow,
  heading,
  description,
  buttonLabel,
  buttonUrl,
  className,
  ...rest
}: StoryProps) {
  let image = desktopImage?.url ? desktopImage : mobileImage;
  let label = buttonLabel?.trim();
  let href = buttonUrl?.trim();
  return (
    <div
      {...elementAttributes(rest)}
      className={cn("soundx-image-with-text-row", className)}
      data-has-image={Boolean(image?.url)}
    >
      <div className="soundx-image-with-text-info">
        {(eyebrow || heading) && (
          <div className="soundx-image-with-text-heading">
            {eyebrow && (
              <p className="font-sans text-ui-base-medium">{eyebrow}</p>
            )}
            {heading && (
              <h2 className="font-heading text-heading-h6 md:max-[1024px]:text-heading-h4 min-[1024px]:text-heading-h2">
                {heading}
              </h2>
            )}
          </div>
        )}
        {description && <p className="font-body text-base">{description}</p>}
        {label && (
          <SectionAction href={href} className="max-w-full whitespace-normal">
            {label}
          </SectionAction>
        )}
      </div>
      {image?.url && (
        <div className="soundx-image-with-text-media-frame">
          <picture className="soundx-image-with-text-media">
            {mobileImage?.url && image !== mobileImage && (
              <source media="(width < 768px)" srcSet={mobileImage.url} />
            )}
            <img
              src={image.url}
              alt={imageAltText?.trim() || image.altText || ""}
              width={image.width}
              height={image.height}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: imagePosition }}
            />
          </picture>
        </div>
      )}
    </div>
  );
}

export function ImageWithTextStory({ className, ...props }: StoryProps) {
  return (
    <ImageWithTextRow
      {...IMAGE_WITH_TEXT_STORY_DEFAULTS}
      {...props}
      className={cn("soundx-image-with-text-story", className)}
    />
  );
}

export default function ImageWithText({
  width = IMAGE_WITH_TEXT_DEFAULTS.width,
  verticalPadding = IMAGE_WITH_TEXT_DEFAULTS.verticalPadding,
  enableDesktopRadius = IMAGE_WITH_TEXT_DEFAULTS.enableDesktopRadius,
  desktopRadius = IMAGE_WITH_TEXT_DEFAULTS.desktopRadius,
  enableMobileRadius = IMAGE_WITH_TEXT_DEFAULTS.enableMobileRadius,
  mobileRadius = IMAGE_WITH_TEXT_DEFAULTS.mobileRadius,
  children,
  className,
  ...rest
}: ImageWithTextProps) {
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
      className={cn(
        "soundx-image-with-text w-full",
        (width === "fixed" || width === "stretch") && PAGE_GUTTERS,
        width === "fixed" && "mx-auto max-w-page",
        VERTICAL_PADDING_CLASSES[verticalPadding],
        className,
      )}
      data-content-width={width}
      data-vertical-padding={verticalPadding}
      style={radii}
    >
      <div className="soundx-image-with-text-stories">
        <ImageWithTextRow
          desktopImage={
            rest.desktopImage ?? IMAGE_WITH_TEXT_DEFAULTS.desktopImage
          }
          mobileImage={rest.mobileImage ?? IMAGE_WITH_TEXT_DEFAULTS.mobileImage}
          imagePosition={rest.imagePosition}
          imageAltText={
            rest.imageAltText ?? IMAGE_WITH_TEXT_DEFAULTS.imageAltText
          }
          eyebrow={rest.eyebrow ?? IMAGE_WITH_TEXT_DEFAULTS.eyebrow}
          heading={rest.heading ?? IMAGE_WITH_TEXT_DEFAULTS.heading}
          description={rest.description ?? IMAGE_WITH_TEXT_DEFAULTS.description}
          buttonLabel={rest.buttonLabel ?? IMAGE_WITH_TEXT_DEFAULTS.buttonLabel}
          buttonUrl={rest.buttonUrl ?? IMAGE_WITH_TEXT_DEFAULTS.buttonUrl}
        />
        {children}
      </div>
    </section>
  );
}

export { schema } from "./schema";

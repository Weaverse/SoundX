"use client";

import { useItemInstance, type WeaverseImage } from "@weaverse/hydrogen/next";
import {
  Children,
  createContext,
  type CSSProperties,
  isValidElement,
  type ReactNode,
  type Ref,
  useContext,
} from "react";
import { cn } from "@/lib/cn";
import { type HeadingTag, resolveHeading } from "@/sections/heading-level";
import PromotionsTiles, { PromotionsTile } from "@/sections/promotions-tiles";
import { PROMOTIONS_TILE_TYPE } from "@/sections/promotions-tiles/schema";
import { SectionAction } from "@/sections/section-action";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import {
  DEFAULT_IMAGE_WITH_TEXT_LAYOUT,
  DEFAULT_IMAGE_WITH_TEXT_POSITION,
  IMAGE_WITH_TEXT_BLOCK_TYPES,
  IMAGE_WITH_TEXT_DEFAULTS,
  IMAGE_WITH_TEXT_STORY_DEFAULTS,
  type ImageWithTextLayout,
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

const STORY_BLOCKS = createContext(false);
const HEADING_CLASS =
  "text-heading-h6 md:max-[1024px]:text-heading-h4 min-[1024px]:text-heading-h2";
const ACTION_CLASS = "max-w-full whitespace-normal";

type RowElementProps = WeaverseElementProps & { ref?: Ref<HTMLDivElement> };

type ImageSettings = {
  desktopImage?: Partial<WeaverseImage>;
  mobileImage?: Partial<WeaverseImage>;
  imagePosition?: `${"top" | "center" | "bottom"} ${"left" | "center" | "right"}`;
  imageAltText?: string;
};

type StorySettings = ImageSettings & {
  eyebrow?: string;
  heading?: string;
  headingLevel?: string;
  description?: string;
  buttonLabel?: string;
  buttonUrl?: string;
};

type StoryProps = StorySettings & RowElementProps;

type ImageWithTextProps = StorySettings &
  WeaverseElementProps & {
    children?: ReactNode;
    ref?: Ref<HTMLElement>;
    layout?: ImageWithTextLayout;
    useStoryBlocks?: boolean;
    width?: ImageWithTextWidth;
    verticalPadding?: ImageWithTextVerticalPadding;
    enableDesktopRadius?: boolean;
    desktopRadius?: number;
    enableMobileRadius?: boolean;
    mobileRadius?: number;
  };

export function ImageWithTextImage({
  desktopImage,
  mobileImage,
  imagePosition = DEFAULT_IMAGE_WITH_TEXT_POSITION,
  imageAltText,
  className,
  ref,
  ...rest
}: ImageSettings & RowElementProps) {
  let studio = useItemInstance()?.weaverse.isDesignMode;
  let image = desktopImage?.url ? desktopImage : mobileImage;
  if (!image?.url && !studio) return null;

  return (
    <div
      {...elementAttributes(rest)}
      ref={ref}
      className={cn("soundx-image-with-text-media-frame", className)}
      data-empty-leaf={!image?.url || undefined}
    >
      {image?.url && (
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
      )}
    </div>
  );
}

function ImageWithTextRow({
  desktopImage,
  mobileImage,
  imagePosition,
  imageAltText,
  eyebrow,
  heading,
  headingLevel,
  description,
  buttonLabel,
  buttonUrl,
  className,
  ref,
  ...rest
}: StoryProps) {
  let image = desktopImage?.url ? desktopImage : mobileImage;
  let label = buttonLabel?.trim();
  let href = buttonUrl?.trim();
  let { tag: Heading, typography } = resolveHeading(
    headingLevel,
    "h2",
    HEADING_CLASS,
  );
  return (
    <div
      {...elementAttributes(rest)}
      ref={ref}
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
              <Heading className={cn("font-heading", typography)}>
                {heading}
              </Heading>
            )}
          </div>
        )}
        {description && <p className="font-body text-base">{description}</p>}
        {label && (
          <SectionAction href={href} className={ACTION_CLASS}>
            {label}
          </SectionAction>
        )}
      </div>
      {image?.url && (
        <ImageWithTextImage
          desktopImage={desktopImage}
          mobileImage={mobileImage}
          imagePosition={imagePosition}
          imageAltText={imageAltText}
        />
      )}
    </div>
  );
}

export function ImageWithTextStory({
  children,
  className,
  useStoryBlocks,
  ...props
}: StoryProps & { children?: ReactNode; useStoryBlocks?: boolean }) {
  let sectionUsesBlocks = useContext(STORY_BLOCKS);
  let instance = useItemInstance();
  let rowClass = cn("soundx-image-with-text-story", className);
  if (!sectionUsesBlocks && useStoryBlocks !== true) {
    return (
      <ImageWithTextRow
        {...IMAGE_WITH_TEXT_STORY_DEFAULTS}
        {...props}
        className={rowClass}
      />
    );
  }

  let media: ReactNode[] = [];
  let content: ReactNode[] = [];
  // The SDK renders each child as an item reference, carrying its id as a prop.
  let storyChildren = instance?.data.children?.length === 0 ? null : children;
  Children.forEach(storyChildren, (child) => {
    let id = isValidElement<{ id?: string }>(child)
      ? child.props.id
      : undefined;
    let type = id && instance?.weaverse.itemInstances.get(id)?.data.type;
    (type === IMAGE_WITH_TEXT_BLOCK_TYPES.image ? media : content).push(child);
  });

  return (
    <div
      {...elementAttributes(props)}
      ref={props.ref}
      className={cn("soundx-image-with-text-row", rowClass)}
    >
      <div className="soundx-image-with-text-info">{content}</div>
      {media}
    </div>
  );
}

function StoryText({
  as: Text,
  content,
  className,
  ref,
  ...rest
}: StoryTextProps & { as: "p" | HeadingTag; content?: string }) {
  let studio = useItemInstance()?.weaverse.isDesignMode;
  if (!content && !studio) return null;
  return (
    <Text
      {...elementAttributes(rest)}
      ref={ref}
      className={className}
      data-empty-leaf={!content || undefined}
    >
      {content}
    </Text>
  );
}

type StoryTextProps = WeaverseElementProps & {
  ref?: Ref<HTMLParagraphElement>;
};

export function ImageWithTextSubheading({
  eyebrow,
  className,
  ...rest
}: StoryTextProps & { eyebrow?: string }) {
  return (
    <StoryText
      {...rest}
      as="p"
      content={eyebrow}
      className={cn("font-sans text-ui-base-medium", className)}
    />
  );
}

export function ImageWithTextHeading({
  heading,
  headingLevel,
  className,
  ...rest
}: StoryTextProps & { heading?: string; headingLevel?: string }) {
  let { tag, typography } = resolveHeading(headingLevel, "h2", HEADING_CLASS);
  return (
    <StoryText
      {...rest}
      as={tag}
      content={heading}
      className={cn("font-heading", typography, className)}
    />
  );
}

export function ImageWithTextParagraph({
  description,
  className,
  ...rest
}: StoryTextProps & { description?: string }) {
  return (
    <StoryText
      {...rest}
      as="p"
      content={description}
      className={cn("font-body text-base", className)}
    />
  );
}

export function ImageWithTextButton({
  buttonLabel,
  buttonUrl,
  className,
  ref,
  ...rest
}: RowElementProps & { buttonLabel?: string; buttonUrl?: string }) {
  let studio = useItemInstance()?.weaverse.isDesignMode;
  let label = buttonLabel?.trim();
  let href = buttonUrl?.trim();
  if ((!label || !href) && !studio) return null;

  return (
    <div
      {...elementAttributes(rest)}
      ref={ref}
      className={cn("inline-flex max-w-full", className)}
      data-empty-leaf={!label || undefined}
    >
      {label && (
        <SectionAction href={href} className={ACTION_CLASS}>
          {label}
        </SectionAction>
      )}
    </div>
  );
}

export default function ImageWithText({
  layout = DEFAULT_IMAGE_WITH_TEXT_LAYOUT,
  width = IMAGE_WITH_TEXT_DEFAULTS.width,
  verticalPadding = IMAGE_WITH_TEXT_DEFAULTS.verticalPadding,
  enableDesktopRadius = IMAGE_WITH_TEXT_DEFAULTS.enableDesktopRadius,
  desktopRadius = IMAGE_WITH_TEXT_DEFAULTS.desktopRadius,
  enableMobileRadius = IMAGE_WITH_TEXT_DEFAULTS.enableMobileRadius,
  mobileRadius = IMAGE_WITH_TEXT_DEFAULTS.mobileRadius,
  useStoryBlocks = false,
  children,
  className,
  ref,
  ...rest
}: ImageWithTextProps) {
  let instance = useItemInstance();
  let tilesLayout = layout === "tiles";
  let activeType = tilesLayout
    ? PROMOTIONS_TILE_TYPE
    : IMAGE_WITH_TEXT_BLOCK_TYPES.story;
  let directType = tilesLayout ? PromotionsTile : ImageWithTextStory;
  // SDK wrappers carry the saved item ID, while direct children carry the
  // renderer as their element type. Keep the original wrappers and keys.
  let activeChildren: ReactNode[] = [];
  Children.forEach(
    instance?.data.children?.length === 0 ? null : children,
    (child) => {
      if (!isValidElement<{ id?: string }>(child)) return;
      let id = child.props.id;
      let storedType =
        id && instance?.weaverse.itemInstances.get(id)?.data.type;
      if (instance ? storedType === activeType : child.type === directType)
        activeChildren.push(child);
    },
  );

  if (tilesLayout) {
    return (
      <PromotionsTiles
        {...elementAttributes(rest)}
        className={className}
        ref={ref}
      >
        {activeChildren.length ? activeChildren : undefined}
      </PromotionsTiles>
    );
  }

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
      ref={ref}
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
      <div
        className="soundx-image-with-text-stories"
        data-story-blocks={useStoryBlocks === true || undefined}
      >
        {useStoryBlocks !== true && (
          <ImageWithTextRow
            desktopImage={
              rest.desktopImage ?? IMAGE_WITH_TEXT_DEFAULTS.desktopImage
            }
            mobileImage={
              rest.mobileImage ?? IMAGE_WITH_TEXT_DEFAULTS.mobileImage
            }
            imagePosition={rest.imagePosition}
            imageAltText={
              rest.imageAltText ?? IMAGE_WITH_TEXT_DEFAULTS.imageAltText
            }
            eyebrow={rest.eyebrow ?? IMAGE_WITH_TEXT_DEFAULTS.eyebrow}
            heading={rest.heading ?? IMAGE_WITH_TEXT_DEFAULTS.heading}
            headingLevel={rest.headingLevel}
            description={
              rest.description ?? IMAGE_WITH_TEXT_DEFAULTS.description
            }
            buttonLabel={
              rest.buttonLabel ?? IMAGE_WITH_TEXT_DEFAULTS.buttonLabel
            }
            buttonUrl={rest.buttonUrl ?? IMAGE_WITH_TEXT_DEFAULTS.buttonUrl}
          />
        )}
        <STORY_BLOCKS.Provider value={useStoryBlocks === true}>
          {activeChildren}
        </STORY_BLOCKS.Provider>
      </div>
    </section>
  );
}

export { schema } from "./schema";

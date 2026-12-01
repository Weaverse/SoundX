"use client";

import { useItemInstance, type WeaverseImage } from "@weaverse/hydrogen/next";
import Image from "next/image";
import {
  Children,
  type CSSProperties,
  isValidElement,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "@/lib/cn";
import {
  SECTION_VERTICAL_PADDING,
  type SectionLayoutProps,
} from "@/sections/section-layout";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import {
  ScrollingTextIconItem,
  ScrollingTextPhrase,
  useScrollingTextEditor,
} from "./blocks";
import {
  SCROLLING_TEXT_COLORS,
  SCROLLING_TEXT_TYPES,
  type ScrollingTextLayout,
} from "./schema";
import { ScrollingTextTrack } from "./track";
import "./scrolling-text.css";

type ScrollingTextProps = WeaverseElementProps &
  Pick<SectionLayoutProps, "verticalPadding"> & {
    layout?: ScrollingTextLayout;
    backgroundImage?: WeaverseImage;
    backgroundAlt?: string;
    backgroundPosition?: string;
    foregroundImage?: WeaverseImage;
    foregroundAlt?: string;
    foregroundPosition?: string;
    backgroundColor?: string;
    textColor?: string;
    overlayColor?: string;
    children?: ReactNode;
    ref?: Ref<HTMLElement>;
  };

function Photo({
  image,
  alt,
  position,
  layer,
}: {
  image?: WeaverseImage;
  alt?: string;
  position?: string;
  layer: "background" | "foreground";
}) {
  let src = image?.url?.trim();
  if (!src) return null;

  return (
    <div
      className={`soundx-scrolling-text-${layer}`}
      data-design-position={
        !position || position === "center center" || undefined
      }
    >
      <Image
        src={src}
        alt={alt ?? image?.altText ?? ""}
        width={image?.width || (layer === "background" ? 1672 : 1448)}
        height={image?.height || (layer === "background" ? 941 : 1086)}
        unoptimized
        style={{ objectPosition: position }}
      />
    </div>
  );
}

export default function ScrollingText({
  layout = "m1",
  verticalPadding = "design-default",
  backgroundImage,
  backgroundAlt,
  backgroundPosition,
  foregroundImage,
  foregroundAlt,
  foregroundPosition,
  backgroundColor,
  textColor,
  overlayColor,
  children,
  className,
  ref,
  ...rest
}: ScrollingTextProps) {
  let instance = useItemInstance();
  let savedChildren = instance?.getSnapShot().children;
  let editable = useScrollingTextEditor();
  let iconLayout = layout === "m3";
  let expectedType = iconLayout
    ? SCROLLING_TEXT_TYPES.iconItem
    : SCROLLING_TEXT_TYPES.phrase;
  let blocks = Children.toArray(
    Array.isArray(savedChildren) && !savedChildren.length ? null : children,
  ).filter((child) => {
    if (!isValidElement<{ id?: string }>(child)) return false;
    let id = child.props.id;
    return instance
      ? Boolean(
          id &&
            instance.weaverse.itemInstances.get(id)?.data.type === expectedType,
        )
      : child.type ===
          (iconLayout ? ScrollingTextIconItem : ScrollingTextPhrase);
  });

  return (
    <section
      {...elementAttributes(rest)}
      ref={ref}
      data-layout={layout}
      className={cn(
        "soundx-scrolling-text",
        layout !== "m1" && SECTION_VERTICAL_PADDING[verticalPadding],
        className,
      )}
      style={
        {
          "--scrolling-background":
            backgroundColor?.trim() || SCROLLING_TEXT_COLORS.background,
          "--scrolling-text": textColor?.trim() || SCROLLING_TEXT_COLORS.text,
          "--scrolling-overlay":
            overlayColor?.trim() || SCROLLING_TEXT_COLORS.overlay,
        } as CSSProperties
      }
    >
      {layout === "m1" && (
        <>
          <Photo
            layer="background"
            image={backgroundImage}
            alt={backgroundAlt}
            position={backgroundPosition}
          />
          <Photo
            layer="foreground"
            image={foregroundImage}
            alt={foregroundAlt}
            position={foregroundPosition}
          />
        </>
      )}
      <ScrollingTextTrack key={layout} layout={layout} editable={editable}>
        {blocks}
      </ScrollingTextTrack>
    </section>
  );
}

export { schema } from "./schema";

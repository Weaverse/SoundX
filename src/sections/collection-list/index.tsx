"use client";

import {
  createContext,
  type CSSProperties,
  type ReactNode,
  useState,
} from "react";
import { cn } from "@/lib/cn";
import {
  isSectionTablet,
  trackSectionHoverInput,
} from "@/sections/interaction";
import { SectionAction } from "@/sections/section-action";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { CollectionMarquee } from "./collection-marquee";
import { DEFAULT_COLLECTION_OVERLAY_OPACITY } from "./schema";
import "./collection-list.css";

type Layout =
  | "hover-preview"
  | "image-cards"
  | "background-switch"
  | "scrolling-collections";

const PAGE_GUTTERS =
  "px-page-mobile md:max-[1024px]:px-page-tablet min-[1024px]:px-page-desktop";

const CONTENT_WIDTH_CLASSES = {
  full: "",
  stretch: PAGE_GUTTERS,
  fixed: `mx-auto max-w-page ${PAGE_GUTTERS}`,
};

export const COLLECTION_LIST_CONTEXT = createContext<{
  layout: Layout;
  activeId?: string;
  setActiveId: (id?: string) => void;
  eyebrow?: string;
} | null>(null);

type CollectionListProps = WeaverseElementProps & {
  layout?: Layout;
  contentWidth?: "design-default" | keyof typeof CONTENT_WIDTH_CLASSES;
  verticalPadding?: "design-default" | "none" | "small" | "medium" | "large";
  heading?: string;
  linkLabel?: string;
  linkUrl?: string;
  eyebrow?: string;
  enableDesktopZoom?: boolean;
  overlayOpacity?: number;
  children?: ReactNode;
};

export default function CollectionList({
  layout = "hover-preview",
  contentWidth = "design-default",
  verticalPadding = "design-default",
  heading,
  linkLabel,
  linkUrl,
  eyebrow,
  enableDesktopZoom = true,
  overlayOpacity = DEFAULT_COLLECTION_OVERLAY_OPACITY,
  children,
  className,
  ...rest
}: CollectionListProps) {
  let [activeId, setActiveId] = useState<string>();
  let background = layout === "background-switch";
  let backgroundStyle = background
    ? ({
        "--collection-overlay-opacity": `${overlayOpacity}%`,
      } as CSSProperties)
    : undefined;
  let cards = layout === "image-cards";
  let widthClass =
    contentWidth === "design-default"
      ? undefined
      : CONTENT_WIDTH_CLASSES[contentWidth];
  let padding =
    verticalPadding === "design-default" ? undefined : verticalPadding;
  if (layout === "scrolling-collections") {
    let marquee = (
      <CollectionMarquee clip={contentWidth !== "design-default"}>
        {children}
      </CollectionMarquee>
    );
    return (
      <section
        {...elementAttributes(rest)}
        data-collection-layout={layout}
        data-collection-padding={padding}
        onPointerOver={trackSectionHoverInput}
        className={cn(
          "soundx-collection-list soundx-collection-marquee",
          className,
        )}
      >
        {widthClass ? <div className={widthClass}>{marquee}</div> : marquee}
      </section>
    );
  }

  return (
    <section
      {...elementAttributes(rest)}
      data-collection-layout={layout}
      data-collection-padding={padding}
      data-collection-zoom={cards && enableDesktopZoom ? "" : undefined}
      style={backgroundStyle}
      onPointerOver={cards ? trackSectionHoverInput : undefined}
      className={cn(
        "soundx-collection-list",
        background
          ? "relative isolate overflow-hidden bg-text-main"
          : "bg-background",
        !background &&
          !padding &&
          "py-12 md:max-[1024px]:py-14 min-[1024px]:py-section-wide",
        className,
      )}
    >
      <div
        className={cn(
          "flex w-full flex-col",
          widthClass ??
            (background
              ? "mx-auto max-w-[1480px] px-page-mobile md:px-page-tablet"
              : `mx-auto max-w-page ${PAGE_GUTTERS}`),
          !background && "gap-10",
          !background && (cards ? "min-[1024px]:gap-16" : "md:gap-16"),
        )}
      >
        {!background && (heading || linkLabel) && (
          <header
            className={cn(
              "flex gap-2",
              cards
                ? "flex-col items-start"
                : "max-md:flex-col max-md:items-start md:flex-wrap md:items-center md:justify-between",
            )}
          >
            {heading && (
              <h2 className="font-heading text-heading-h4 text-text-main">
                {heading}
              </h2>
            )}
            {linkLabel && (
              <SectionAction
                href={linkUrl}
                textLink
                className="font-sans text-ui-base-medium"
              >
                {linkLabel}
              </SectionAction>
            )}
          </header>
        )}
        <COLLECTION_LIST_CONTEXT.Provider
          value={{ layout, activeId, setActiveId, eyebrow }}
        >
          <ul
            className="soundx-collection-items"
            onPointerLeave={
              background
                ? (event) => {
                    if (event.pointerType !== "touch" || !isSectionTablet())
                      setActiveId(undefined);
                  }
                : undefined
            }
            onBlur={(event) => {
              if (
                !cards &&
                !event.currentTarget.contains(event.relatedTarget)
              ) {
                setActiveId(undefined);
              }
            }}
          >
            {children}
          </ul>
        </COLLECTION_LIST_CONTEXT.Provider>
      </div>
    </section>
  );
}

export { schema } from "./schema";

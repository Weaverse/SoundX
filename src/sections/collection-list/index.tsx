"use client";

import { createContext, type ReactNode, useState } from "react";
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
import "./collection-list.css";

type Layout =
  | "hover-preview"
  | "image-cards"
  | "background-switch"
  | "scrolling-collections";

export const COLLECTION_LIST_CONTEXT = createContext<{
  layout: Layout;
  activeId?: string;
  setActiveId: (id?: string) => void;
  eyebrow?: string;
} | null>(null);

type CollectionListProps = WeaverseElementProps & {
  layout?: Layout;
  heading?: string;
  linkLabel?: string;
  linkUrl?: string;
  eyebrow?: string;
  enableDesktopZoom?: boolean;
  children?: ReactNode;
};

export default function CollectionList({
  layout = "hover-preview",
  heading,
  linkLabel,
  linkUrl,
  eyebrow,
  enableDesktopZoom = true,
  children,
  className,
  ...rest
}: CollectionListProps) {
  let [activeId, setActiveId] = useState<string>();
  let background = layout === "background-switch";
  let cards = layout === "image-cards";
  if (layout === "scrolling-collections") {
    return (
      <section
        {...elementAttributes(rest)}
        data-collection-layout={layout}
        onPointerOver={trackSectionHoverInput}
        className={cn(
          "soundx-collection-list soundx-collection-marquee",
          className,
        )}
      >
        <CollectionMarquee>{children}</CollectionMarquee>
      </section>
    );
  }

  return (
    <section
      {...elementAttributes(rest)}
      data-collection-layout={layout}
      data-collection-zoom={cards && enableDesktopZoom ? "" : undefined}
      onPointerOver={cards ? trackSectionHoverInput : undefined}
      className={cn(
        "soundx-collection-list",
        background
          ? "relative isolate overflow-hidden bg-text-main"
          : "bg-background py-12 md:max-[1024px]:py-14 min-[1024px]:py-section-wide",
        className,
      )}
    >
      <div
        className={cn(
          "mx-auto flex w-full flex-col px-page-mobile",
          background
            ? "max-w-[1480px] md:px-page-tablet"
            : "max-w-page gap-10 md:max-[1024px]:px-page-tablet min-[1024px]:px-page-desktop",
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

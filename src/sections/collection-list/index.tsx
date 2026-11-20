"use client";

import Link from "next/link";
import { createContext, type ReactNode, useState } from "react";
import { cn } from "@/lib/cn";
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
      className={cn(
        "soundx-collection-list",
        background
          ? "relative isolate overflow-hidden bg-text-main"
          : "bg-background py-10 md:py-20",
        className,
      )}
    >
      <div className="mx-auto flex w-full max-w-[1480px] flex-col gap-8 px-5 md:gap-16 md:px-8">
        {!background && (heading || (linkLabel && linkUrl)) && (
          <header
            className={cn(
              "flex gap-2",
              cards
                ? "flex-col items-start"
                : "flex-wrap items-center justify-between",
            )}
          >
            {heading && (
              <h2
                className={cn(
                  "font-heading text-text-main",
                  cards ? "text-heading-h3" : "text-heading-h4",
                )}
              >
                {heading}
              </h2>
            )}
            {linkLabel && linkUrl && (
              <Link href={linkUrl} className="font-sans text-ui-base-medium">
                {linkLabel}
              </Link>
            )}
          </header>
        )}
        <COLLECTION_LIST_CONTEXT.Provider
          value={{ layout, activeId, setActiveId, eyebrow }}
        >
          <ul
            className="soundx-collection-items"
            onPointerLeave={
              background ? () => setActiveId(undefined) : undefined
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

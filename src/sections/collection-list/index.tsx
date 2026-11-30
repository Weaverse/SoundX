"use client";

import { useItemInstance } from "@weaverse/hydrogen/next";
import {
  Children,
  createContext,
  type CSSProperties,
  isValidElement,
  type ReactNode,
  useState,
  useSyncExternalStore,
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
import { CollectionListHeading, SHARED_EYEBROW_SLOT } from "./blocks";
import {
  type CollectionContent,
  CollectionMarquee,
} from "./collection-marquee";
import {
  COLLECTION_LIST_BLOCK_TYPES,
  COLLECTION_LIST_EXAMPLES,
  DEFAULT_COLLECTION_OVERLAY_OPACITY,
} from "./schema";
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
  eyebrowAnchorId?: string;
  eyebrowAnchor?: ReactNode;
} | null>(null);

type CollectionListProps = WeaverseElementProps & {
  layout?: Layout;
  contentWidth?: "design-default" | keyof typeof CONTENT_WIDTH_CLASSES;
  verticalPadding?: "design-default" | "none" | "small" | "medium" | "large";
  heading?: string;
  headingLevel?: string;
  linkLabel?: string;
  linkUrl?: string;
  eyebrow?: string;
  useContentBlocks?: boolean;
  enableDesktopZoom?: boolean;
  overlayOpacity?: number;
  children?: ReactNode;
};

export default function CollectionList({
  layout = "hover-preview",
  contentWidth = "design-default",
  verticalPadding = "design-default",
  heading,
  headingLevel,
  linkLabel,
  linkUrl,
  eyebrow,
  useContentBlocks = false,
  enableDesktopZoom = true,
  overlayOpacity = DEFAULT_COLLECTION_OVERLAY_OPACITY,
  children,
  className,
  ...rest
}: CollectionListProps) {
  let instance = useItemInstance();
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
  let itemNodes: ReactNode[] = [];
  let itemInstances: NonNullable<typeof instance>[] = [];
  let blocks = new Map<
    string,
    { node: ReactNode; instance: NonNullable<typeof instance> }
  >();
  // An authored empty list takes precedence over old childIds.
  Children.forEach(children, (child) => {
    if (
      !instance ||
      instance.data.children?.length === 0 ||
      !isValidElement<{ id?: string }>(child) ||
      !child.props.id
    ) {
      return;
    }
    let block = instance.weaverse.itemInstances.get(child.props.id);
    if (block?.data.type === "collection-list-item") {
      itemNodes.push(child);
      itemInstances.push(block);
    } else if (block && useContentBlocks && !blocks.has(block.data.type)) {
      blocks.set(block.data.type, { node: child, instance: block });
    }
  });
  let items = instance ? itemNodes : children;
  let shared = background
    ? blocks.get(COLLECTION_LIST_BLOCK_TYPES.eyebrow)
    : undefined;
  // Placement depends on live child visibility and per-item overrides. The
  // shared leaf itself supplies its SDK-resolved text to the list.
  function getEyebrowAnchorId() {
    if (!shared || shared.instance.getSnapShot().__hidden) return null;
    for (let block of itemInstances) {
      let item = block.getSnapShot() as {
        id: string;
        __hidden?: boolean;
        eyebrow?: string;
        previewIndex?: number;
        loaderData?: CollectionContent | null;
      };
      let content =
        item.loaderData ??
        (instance?.weaverse.isDesignMode
          ? COLLECTION_LIST_EXAMPLES[item.previewIndex ?? 0]
          : null);
      if (!item.__hidden && content && !item.eyebrow?.trim()) return item.id;
    }
    return "";
  }
  let anchorId = useSyncExternalStore(
    (notify) => {
      if (!shared) return () => {};
      let unsubscribe = [shared.instance, ...itemInstances].map((block) =>
        block.subscribe(notify),
      );
      return () => {
        for (let off of unsubscribe) off();
      };
    },
    getEyebrowAnchorId,
    getEyebrowAnchorId,
  );
  if (layout === "scrolling-collections") {
    let marquee = (
      <CollectionMarquee clip={contentWidth !== "design-default"}>
        {items}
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

  function renderItems(text?: string, anchor?: ReactNode) {
    return (
      <COLLECTION_LIST_CONTEXT.Provider
        value={{
          layout,
          activeId,
          setActiveId,
          eyebrow: text,
          eyebrowAnchorId: anchorId || undefined,
          eyebrowAnchor: anchor,
        }}
      >
        {!anchorId && instance?.weaverse.isDesignMode && anchor && (
          <span hidden>{anchor}</span>
        )}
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
            if (!cards && !event.currentTarget.contains(event.relatedTarget)) {
              setActiveId(undefined);
            }
          }}
        >
          {items}
        </ul>
      </COLLECTION_LIST_CONTEXT.Provider>
    );
  }

  let blockHeading = blocks.get(COLLECTION_LIST_BLOCK_TYPES.heading)?.node;
  let blockLink = blocks.get(COLLECTION_LIST_BLOCK_TYPES.link)?.node;
  let hasHeader = useContentBlocks
    ? blockHeading || blockLink
    : heading || linkLabel;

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
        {!background && hasHeader && (
          <header
            className={cn(
              "flex gap-2",
              useContentBlocks && "empty:hidden",
              cards
                ? "flex-col items-start"
                : "max-md:flex-col max-md:items-start md:flex-wrap md:items-center md:justify-between",
            )}
          >
            {useContentBlocks ? (
              blockHeading
            ) : (
              <CollectionListHeading
                content={heading}
                headingLevel={headingLevel}
              />
            )}
            {useContentBlocks
              ? blockLink
              : linkLabel && (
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
        {anchorId !== null ? (
          <SHARED_EYEBROW_SLOT.Provider value={renderItems}>
            {shared?.node}
          </SHARED_EYEBROW_SLOT.Provider>
        ) : (
          renderItems(useContentBlocks ? undefined : eyebrow)
        )}
      </div>
    </section>
  );
}

export { schema } from "./schema";

"use client";

import { useItemInstance, type WeaverseImage } from "@weaverse/hydrogen/next";
import { useContext, useId } from "react";
import { cn } from "@/lib/cn";
import { isSectionTablet, supportsSectionHover } from "@/sections/interaction";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { COLLECTION_LIST_CONTEXT } from "./index";
import {
  CollectionMarqueeEntry,
  COLLECTION_MARQUEE_CONTEXT,
} from "./collection-marquee";
import { COLLECTION_LIST_EXAMPLES } from "./schema";

type CollectionItemProps = WeaverseElementProps & {
  image?: WeaverseImage;
  eyebrow?: string;
  previewIndex?: number;
  loaderData?: {
    title: string;
    href?: string;
    imageUrl?: string;
    productCount?: number;
  } | null;
};

export default function CollectionItem({
  image,
  eyebrow: customEyebrow,
  loaderData,
  previewIndex = 0,
  className,
  ...rest
}: CollectionItemProps) {
  let context = useContext(COLLECTION_LIST_CONTEXT);
  let marquee = useContext(COLLECTION_MARQUEE_CONTEXT);
  let id = useId();
  let attrs = elementAttributes(rest);
  let studio = useItemInstance()?.weaverse.isDesignMode;
  let content: CollectionItemProps["loaderData"] =
    loaderData ?? (studio ? COLLECTION_LIST_EXAMPLES[previewIndex] : null);

  if (marquee) {
    if (!content) return <li {...attrs} hidden />;
    return (
      <CollectionMarqueeEntry
        {...attrs}
        className={className}
        item={{ ...content, imageUrl: image?.url || content.imageUrl }}
      />
    );
  }
  if (!context || !content) return <li {...attrs} hidden />;

  let { layout, activeId, setActiveId, eyebrow } = context;
  let { title, href, imageUrl, productCount } = content;
  let src = image?.url || imageUrl;
  let cards = layout === "image-cards";
  let background = layout === "background-switch";
  let itemEyebrow = customEyebrow?.trim() || eyebrow;
  let name = (
    <span className="flex items-start gap-2">
      <span>{title}</span>
      {!cards && productCount !== undefined && (
        <span className="font-sans text-ui-base">({productCount})</span>
      )}
    </span>
  );

  return (
    <li
      {...attrs}
      className={cn("soundx-collection-item", className)}
      data-collection-ready=""
      data-collection-active={activeId === id ? "" : undefined}
    >
      <a
        href={href}
        tabIndex={!href && !cards ? 0 : undefined}
        className="soundx-collection-link font-heading"
        onPointerEnter={(event) => {
          if (!cards && supportsSectionHover(event.pointerType)) {
            setActiveId(id);
          }
        }}
        onPointerLeave={
          !cards
            ? (event) => {
                if (supportsSectionHover(event.pointerType)) {
                  setActiveId(undefined);
                }
              }
            : undefined
        }
        onFocus={
          cards
            ? undefined
            : (event) => {
                if (
                  !isSectionTablet() ||
                  event.currentTarget.matches(":focus-visible")
                )
                  setActiveId(id);
              }
        }
        onPointerDown={
          background
            ? () => {
                if (!isSectionTablet()) setActiveId(id);
              }
            : undefined
        }
        onPointerCancel={
          background
            ? () => {
                if (!isSectionTablet()) setActiveId(undefined);
              }
            : undefined
        }
      >
        {src && (
          <span aria-hidden="true" className="soundx-collection-image">
            {/* biome-ignore lint/performance/noImgElement: Studio and Shopify can supply merchant-owned image hosts. */}
            <img src={src} alt="" className="size-full object-cover" />
          </span>
        )}
        {background && itemEyebrow && (
          <span className="font-sans text-ui-base">{itemEyebrow}</span>
        )}
        <span className="soundx-collection-title">
          <span>{name}</span>
          {!cards && !background && (
            <span aria-hidden="true" className="soundx-collection-title-active">
              {name}
            </span>
          )}
        </span>
      </a>
    </li>
  );
}

export { collectionItemSchema as schema } from "./schema";

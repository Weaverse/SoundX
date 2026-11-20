"use client";

import type { WeaverseImage } from "@weaverse/hydrogen/next";
import { useContext, useId } from "react";
import { cn } from "@/lib/cn";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { COLLECTION_LIST_CONTEXT } from "./index";
import {
  CollectionMarqueeEntry,
  COLLECTION_MARQUEE_CONTEXT,
} from "./collection-marquee";

type CollectionItemProps = WeaverseElementProps & {
  image?: WeaverseImage;
  eyebrow?: string;
  loaderData?: {
    title: string;
    href?: string;
    imageUrl?: string;
    productCount?: number;
  } | null;
};

const DESKTOP_HOVER =
  "(min-width: 1024px) and (hover: hover) and (pointer: fine)";

export default function CollectionItem({
  image,
  eyebrow: customEyebrow,
  loaderData,
  className,
  ...rest
}: CollectionItemProps) {
  let context = useContext(COLLECTION_LIST_CONTEXT);
  let marquee = useContext(COLLECTION_MARQUEE_CONTEXT);
  let id = useId();
  let attrs = elementAttributes(rest);

  if (marquee) {
    if (!loaderData) return <li {...attrs} hidden />;
    return (
      <CollectionMarqueeEntry
        {...attrs}
        className={className}
        item={{ ...loaderData, imageUrl: image?.url || loaderData.imageUrl }}
      />
    );
  }
  if (!context || !loaderData) return <li {...attrs} hidden />;

  let { layout, activeId, setActiveId, eyebrow } = context;
  let { title, href, imageUrl, productCount } = loaderData;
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
          if (
            !cards &&
            event.pointerType !== "touch" &&
            window.matchMedia(DESKTOP_HOVER).matches
          ) {
            setActiveId(id);
          }
        }}
        onPointerLeave={
          !cards
            ? (event) => {
                if (
                  event.pointerType !== "touch" &&
                  window.matchMedia(DESKTOP_HOVER).matches
                ) {
                  setActiveId(undefined);
                }
              }
            : undefined
        }
        onFocus={cards ? undefined : () => setActiveId(id)}
        onPointerDown={background ? () => setActiveId(id) : undefined}
        onPointerCancel={background ? () => setActiveId(undefined) : undefined}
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

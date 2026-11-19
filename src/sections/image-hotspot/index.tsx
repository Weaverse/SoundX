"use client";
import { useItemInstance, type WeaverseImage } from "@weaverse/hydrogen/next";
import Image from "next/image";
import { type ReactNode, useRef, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";
import { STATIC_CONTENT } from "@/lib/i18n/static-content";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { IMAGE_HOTSPOT_CONTEXT } from "./context";
import type { HotspotProduct } from "./image-hotspot-item";
import { HotspotProductCard } from "./product";
import "./image-hotspot.css";

type ImageHotspotProps = WeaverseElementProps & {
  layout?: "image-only" | "product-slider";
  heading?: string;
  enableRadius?: boolean;
  image?: WeaverseImage;
  mobileImage?: WeaverseImage;
  altText?: string;
  showBadge?: boolean;
  badgeLabel?: string;
  children?: ReactNode;
};

export default function ImageHotspot({
  layout,
  heading,
  enableRadius,
  image,
  mobileImage,
  altText,
  showBadge,
  badgeLabel,
  children,
  className,
  ...rest
}: ImageHotspotProps) {
  let instance = useItemInstance();
  let data = instance?.data;
  let ids: string[] = data?.children?.length
    ? data.children.map((child: { id: string }) => child.id)
    : (data?.childIds ?? []);
  let blocks: NonNullable<ReturnType<typeof useItemInstance>>[] = ids
    .map((id) => instance?.weaverse.itemInstances.get(id))
    .filter(Boolean);
  let snapshot = () =>
    JSON.stringify(blocks.map((block) => block.getSnapShot()));
  let serialized = useSyncExternalStore(
    (notify) => {
      let unsubscribe = blocks.map((block) => block.subscribe(notify));
      return () => {
        for (let off of unsubscribe) off();
      };
    },
    snapshot,
    snapshot,
  );
  let items = (
    JSON.parse(serialized) as {
      id: string;
      type: string;
      __hidden?: boolean;
      loaderData?: HotspotProduct | null;
    }[]
  ).filter(
    (item) =>
      item.type === "image-hotspot-item" && !item.__hidden && item.loaderData,
  );
  let [selectedId, setSelectedId] = useState<string>();
  let active = items.find((item) => item.id === selectedId) ?? items[0];
  let slider = layout === "product-slider";
  let swipeStart = useRef<number | null>(null);
  let suppressClick = useRef(false);
  let selectAdjacent = (direction: number) => {
    let index = items.findIndex((item) => item.id === active?.id);
    let next = items[index + direction];
    if (next) setSelectedId(next.id);
  };
  let fallbackImage = image?.url ? image : mobileImage;
  return (
    <section
      {...elementAttributes(rest)}
      className={cn("soundx-image-hotspot", className)}
      data-layout={layout}
      data-radius={enableRadius === true}
    >
      {heading && (
        <header className="soundx-image-hotspot-heading">
          <h2 className="font-heading text-heading-h4">{heading}</h2>
        </header>
      )}
      <IMAGE_HOTSPOT_CONTEXT.Provider
        value={{ activeId: active?.id, select: setSelectedId }}
      >
        <div className="soundx-image-hotspot-container">
          <div className="soundx-image-hotspot-content">
            <div className="soundx-image-hotspot-scene">
              {fallbackImage?.url && (
                <picture
                  style={{ position: "absolute", inset: 0, display: "block" }}
                >
                  {mobileImage?.url && (
                    <source media="(width < 1024px)" srcSet={mobileImage.url} />
                  )}
                  <Image
                    src={fallbackImage.url}
                    alt={altText?.trim() || fallbackImage.altText || ""}
                    fill
                    unoptimized
                    className="object-cover"
                    sizes={slider ? "(min-width: 1024px) 50vw, 100vw" : "100vw"}
                  />
                </picture>
              )}
              {children}
            </div>
            {slider && (
              <div className="soundx-image-hotspot-panel">
                <div
                  className="soundx-image-hotspot-product"
                  aria-live="polite"
                  aria-atomic="true"
                  onPointerDown={(event) => {
                    swipeStart.current = event.clientX;
                    suppressClick.current = false;
                  }}
                  onClickCapture={(event) => {
                    if (suppressClick.current) {
                      event.preventDefault();
                      event.stopPropagation();
                      suppressClick.current = false;
                    }
                  }}
                  onPointerCancel={() => {
                    swipeStart.current = null;
                  }}
                  onPointerUp={(event) => {
                    let start = swipeStart.current;
                    swipeStart.current = null;
                    if (
                      start !== null &&
                      Math.abs(event.clientX - start) > 45
                    ) {
                      event.preventDefault();
                      suppressClick.current = true;
                      selectAdjacent(event.clientX < start ? 1 : -1);
                    }
                  }}
                >
                  {active?.loaderData && (
                    <div
                      key={`${active.id}-${active.loaderData.id}`}
                      className="soundx-image-hotspot-slide"
                    >
                      <HotspotProductCard
                        product={active.loaderData}
                        badgeLabel={showBadge ? badgeLabel : undefined}
                      />
                    </div>
                  )}
                </div>
                {items.length > 1 && (
                  <fieldset
                    className="soundx-image-hotspot-pagination"
                    aria-label={STATIC_CONTENT.hotspot.products}
                  >
                    {items.map((item, index) => (
                      <button
                        key={item.id}
                        type="button"
                        aria-label={STATIC_CONTENT.hotspot.selectProduct(
                          item.loaderData?.title,
                          index + 1,
                        )}
                        aria-pressed={active?.id === item.id}
                        onClick={() => setSelectedId(item.id)}
                        className="soundx-image-hotspot-page"
                      >
                        <span />
                      </button>
                    ))}
                  </fieldset>
                )}
              </div>
            )}
          </div>
        </div>
      </IMAGE_HOTSPOT_CONTEXT.Provider>
    </section>
  );
}
export { schema } from "./schema";

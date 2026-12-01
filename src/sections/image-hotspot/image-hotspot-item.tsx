"use client";
import { useItemInstance } from "@weaverse/hydrogen/next";
import Image from "next/image";
import { type CSSProperties, type Ref, useContext } from "react";
import { cn } from "@/lib/cn";
import { STATIC_CONTENT } from "@/lib/i18n/static-content";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { IMAGE_HOTSPOT_CONTEXT } from "./context";
import type { loadImageHotspotItem } from "./loader";

export type HotspotProduct = NonNullable<
  Awaited<ReturnType<typeof loadImageHotspotItem>>
>;

const ANCHORS = {
  "image-only": [
    { desktop: [32.5, 75.09], tablet: [22.3, 87.43], mobile: [31.63, 83.7] },
    { desktop: [73.56, 37.41], tablet: [87.29, 31.37], mobile: [80.47, 25.72] },
  ],
  "product-slider": [
    { desktop: [18.03, 21.82], tablet: [37.4, 39.38], mobile: [24.08, 28.14] },
    { desktop: [63.64, 68.03], tablet: [61.45, 65.14], mobile: [73.56, 81.15] },
  ],
};

function coordinate(value?: number | null) {
  if (typeof value === "number" && Number.isFinite(value)) {
    return Math.min(100, Math.max(0, value));
  }
}

export default function ImageHotspotItem({
  anchorRole,
  positionX,
  positionY,
  tabletPositionX,
  tabletPositionY,
  mobilePositionX,
  mobilePositionY,
  loaderData,
  className,
  ref,
  ...rest
}: WeaverseElementProps & {
  anchorRole?: number | null;
  positionX?: number | null;
  positionY?: number | null;
  tabletPositionX?: number | null;
  tabletPositionY?: number | null;
  mobilePositionX?: number | null;
  mobilePositionY?: number | null;
  loaderData?: HotspotProduct | null;
  ref?: Ref<HTMLButtonElement>;
}) {
  let context = useContext(IMAGE_HOTSPOT_CONTEXT);
  let instance = useItemInstance();
  let anchor =
    context?.useContentBlocks && (anchorRole === 0 || anchorRole === 1)
      ? ANCHORS[context.layout ?? "image-only"][anchorRole]
      : undefined;
  let desktopX = coordinate(positionX) ?? anchor?.desktop[0] ?? 50;
  let desktopY = coordinate(positionY) ?? anchor?.desktop[1] ?? 50;
  // Older SDK items received 50 for a missing mobile setting. Keep that
  // behavior without overlaying 50 onto unedited preset anchors.
  let legacyMobileX = instance && mobilePositionX === undefined ? 50 : desktopX;
  let legacyMobileY = instance && mobilePositionY === undefined ? 50 : desktopY;
  let mobileX =
    coordinate(mobilePositionX) ?? anchor?.mobile[0] ?? legacyMobileX;
  let mobileY =
    coordinate(mobilePositionY) ?? anchor?.mobile[1] ?? legacyMobileY;
  let tabletX = coordinate(tabletPositionX) ?? anchor?.tablet[0] ?? mobileX;
  let tabletY = coordinate(tabletPositionY) ?? anchor?.tablet[1] ?? mobileY;
  let attributes = elementAttributes(rest);
  let id = attributes["data-wv-id"];
  return (
    <button
      {...attributes}
      ref={ref}
      type="button"
      className={cn("soundx-image-hotspot-point", className)}
      style={
        {
          "--hotspot-x": `${desktopX}%`,
          "--hotspot-y": `${desktopY}%`,
          "--hotspot-tablet-x": `${tabletX}%`,
          "--hotspot-tablet-y": `${tabletY}%`,
          "--hotspot-mobile-x": `${mobileX}%`,
          "--hotspot-mobile-y": `${mobileY}%`,
        } as CSSProperties
      }
      aria-label={STATIC_CONTENT.hotspot.selectProduct(loaderData?.title)}
      title={loaderData?.title}
      aria-pressed={Boolean(id && context?.activeId === id)}
      disabled={!loaderData || !id}
      onClick={() => id && context?.select(id)}
    >
      <Image src="/icons/hotspot-bag.svg" alt="" width={16} height={16} />
    </button>
  );
}
export { imageHotspotItemSchema as schema } from "./schema";

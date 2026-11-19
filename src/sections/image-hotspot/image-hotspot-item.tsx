"use client";
import Image from "next/image";
import { type CSSProperties, useContext } from "react";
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

function percentage(value: unknown) {
  return typeof value === "number" && Number.isFinite(value)
    ? Math.min(100, Math.max(0, value))
    : 50;
}

export default function ImageHotspotItem({
  positionX,
  positionY,
  mobilePositionX,
  mobilePositionY,
  loaderData,
  className,
  ...rest
}: WeaverseElementProps & {
  positionX?: number;
  positionY?: number;
  mobilePositionX?: number;
  mobilePositionY?: number;
  loaderData?: HotspotProduct | null;
}) {
  let context = useContext(IMAGE_HOTSPOT_CONTEXT);
  let attributes = elementAttributes(rest);
  let id = attributes["data-wv-id"];
  return (
    <button
      {...attributes}
      type="button"
      className={cn("soundx-image-hotspot-point", className)}
      style={
        {
          "--hotspot-x": `${percentage(positionX)}%`,
          "--hotspot-y": `${percentage(positionY)}%`,
          "--hotspot-mobile-x": `${percentage(mobilePositionX ?? positionX)}%`,
          "--hotspot-mobile-y": `${percentage(mobilePositionY ?? positionY)}%`,
        } as CSSProperties
      }
      aria-label={STATIC_CONTENT.hotspot.selectProduct(loaderData?.title)}
      title={loaderData?.title}
      aria-pressed={context?.activeId === id}
      disabled={!loaderData || !id}
      onClick={() => id && context?.select(id)}
    >
      <Image src="/icons/hotspot-bag.svg" alt="" width={16} height={16} />
    </button>
  );
}
export { imageHotspotItemSchema as schema } from "./schema";

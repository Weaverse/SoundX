"use client";

import { useItemInstance, type WeaverseImage } from "@weaverse/hydrogen/next";
import Image from "next/image";
import { type ReactNode, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";
import { STATIC_CONTENT } from "@/lib/i18n/static-content";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { SLIDESHOW_CONTEXT } from "./context";
import "./slideshow.css";

type SlideEntry = {
  id: string;
  type: string;
  __hidden?: boolean;
  heading?: string;
  desktopImage?: WeaverseImage;
  mobileImage?: WeaverseImage;
};

export default function Slideshow({
  layout,
  height = "design-default",
  children,
  className,
  ...rest
}: WeaverseElementProps & {
  layout?: "side-dots" | "centered-dots";
  height?: "design-default" | "small" | "medium" | "large";
  children?: ReactNode;
}) {
  let instance = useItemInstance();
  let studio = instance?.weaverse.isDesignMode ?? false;
  let data = instance?.data;
  let ids: string[] = data?.children?.length
    ? data.children.map((child: { id: string }) => child.id)
    : (data?.childIds ?? []);
  let blocks = ids.flatMap((id) => {
    let block = instance?.weaverse.itemInstances.get(id);
    return block ? [block] : [];
  });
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
  let slides = (JSON.parse(serialized) as SlideEntry[]).filter(
    (slide) =>
      slide.type === "slideshow-slide" &&
      !slide.__hidden &&
      (studio || slide.desktopImage?.url || slide.mobileImage?.url),
  );
  let [selectedId, setSelectedId] = useState<string>();
  let activeId = (slides.find((slide) => slide.id === selectedId) ?? slides[0])
    ?.id;
  let centered = layout === "centered-dots";
  let hasDots = slides.length > 1;

  return (
    <section
      {...elementAttributes(rest)}
      hidden={!activeId}
      className={cn("soundx-slideshow", className)}
      data-layout={centered ? "centered" : "side"}
      data-height={height}
      data-has-dots={hasDots}
    >
      <SLIDESHOW_CONTEXT.Provider value={{ activeId, centered, studio }}>
        <div className="soundx-slideshow-track">{children}</div>
      </SLIDESHOW_CONTEXT.Provider>
      {hasDots && (
        <div className="soundx-slideshow-dots">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              aria-label={STATIC_CONTENT.slideshow.goToSlide(
                index + 1,
                slide.heading,
              )}
              aria-current={activeId === slide.id ? "true" : undefined}
              onClick={() => setSelectedId(slide.id)}
            >
              <Image
                src="/icons/slideshow/dot-default.svg"
                alt=""
                width={32}
                height={32}
                unoptimized
              />
              <Image
                src="/icons/slideshow/dot-active.svg"
                alt=""
                width={32}
                height={32}
                unoptimized
                className="soundx-slideshow-ring"
              />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
export { schema } from "./schema";

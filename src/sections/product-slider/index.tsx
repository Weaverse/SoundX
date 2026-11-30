"use client";

import { useItemInstance, useStudioSelection } from "@weaverse/hydrogen/next";
import {
  Children,
  isValidElement,
  type ReactNode,
  type Ref,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { cn } from "@/lib/cn";
import { STATIC_CONTENT } from "@/lib/i18n/static-content";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import type { SliderProduct } from "./loader";
import { PRODUCT_SLIDER_CARD_SETTINGS } from "./product";
import { PRODUCT_SLIDER_TYPES } from "./schema";
import "./product-slider.css";

type SliderProps = WeaverseElementProps & {
  children?: ReactNode;
  productHeadingLevel?: string;
  reviewCountColor?: string;
  availabilityColor?: string;
  ref?: Ref<HTMLElement>;
};

type Block = {
  id: string;
  type: string;
  hidden?: boolean;
  title?: string;
  blank: boolean;
};

export default function ProductSlider({
  children,
  productHeadingLevel,
  reviewCountColor,
  availabilityColor,
  className,
  ref,
  ...rest
}: SliderProps) {
  let instance = useItemInstance();
  let studio = Boolean(
    instance?.weaverse.isDesignMode || instance?.weaverse.isPreviewMode,
  );
  let { selectedItemId: outlineSelection } = useStudioSelection();
  let nodes = new Map(
    Children.toArray(
      instance?.data.children?.length === 0 ? undefined : children,
    )
      .filter(isValidElement<{ id: string }>)
      .map((node) => [node.props.id, node]),
  );
  let stores = [...nodes.keys()].flatMap((id) => {
    let item = instance?.weaverse.itemInstances.get(id);
    return item ? [item] : [];
  });
  let snapshot = () =>
    JSON.stringify(
      stores.map((item): Block => {
        let data = item.getSnapShot();
        let product = data.product as { handle?: unknown } | null | undefined;
        return {
          id: data.id,
          type: data.type,
          hidden: data.__hidden,
          title: (data.loaderData as SliderProduct | null | undefined)?.title,
          blank: typeof product?.handle !== "string" || !product.handle.trim(),
        };
      }),
    );
  let blocks = JSON.parse(
    useSyncExternalStore(
      (notify) => {
        let unsubscribe = stores.map((item) => item.subscribe(notify));
        return () => {
          for (let off of unsubscribe) off();
        };
      },
      snapshot,
      snapshot,
    ),
  ) as Block[];
  let visible = blocks.filter((block) => !block.hidden);
  let products = visible.filter(
    (block) => block.type === PRODUCT_SLIDER_TYPES.product,
  );
  let slides = products.filter(
    (block): block is Block & { title: string } => block.title !== undefined,
  );
  let banner = visible.find(
    (block) => block.type === PRODUCT_SLIDER_TYPES.banner,
  );

  let [selectedId, select] = useState<string>();
  let [previousOutline, setPreviousOutline] = useState(outlineSelection);
  if (previousOutline !== outlineSelection) {
    setPreviousOutline(outlineSelection);
    if (studio && products.some(({ id }) => id === outlineSelection)) {
      select(outlineSelection ?? undefined);
    }
  }
  let activeIndex = Math.max(
    0,
    slides.findIndex(({ id }) => id === selectedId),
  );
  let active = slides[activeIndex];
  let selectedBlank = studio
    ? products.find(({ id, blank }) => id === selectedId && blank)
    : undefined;
  let current =
    selectedBlank ??
    active ??
    (studio ? products.find(({ blank }) => blank) : undefined);
  let swipe = useRef<{ id: number; x: number; y: number } | null>(null);
  let suppressClick = useRef(false);

  let panel = current && (
    <div className="soundx-product-slider-panel">
      <div
        className="soundx-product-slider-view"
        aria-live="polite"
        onPointerDown={(event) => {
          if (!event.isPrimary) return;
          suppressClick.current = false;
          if (event.pointerType === "touch" || event.pointerType === "pen") {
            swipe.current = {
              id: event.pointerId,
              x: event.clientX,
              y: event.clientY,
            };
          }
        }}
        onPointerCancel={() => {
          swipe.current = null;
        }}
        onPointerUp={(event) => {
          let start = swipe.current;
          if (!start || start.id !== event.pointerId) return;
          swipe.current = null;
          let dx = event.clientX - start.x;
          let dy = event.clientY - start.y;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
            suppressClick.current = true;
            let next = slides[activeIndex + (dx < 0 ? 1 : -1)];
            if (next) select(next.id);
          }
        }}
        onClickCapture={(event) => {
          if (event.detail > 0 && suppressClick.current) {
            event.preventDefault();
            event.stopPropagation();
            suppressClick.current = false;
          }
        }}
      >
        <div key={current.id} className="soundx-product-slider-slide">
          {nodes.get(current.id)}
        </div>
      </div>
      {slides.length > 1 && (
        <fieldset
          className="soundx-product-slider-pagination"
          aria-label={STATIC_CONTENT.productSlider.products}
        >
          {slides.map(({ id, title }) => (
            <button
              key={id}
              type="button"
              className="soundx-product-slider-page"
              aria-label={STATIC_CONTENT.productSlider.selectProduct(title)}
              aria-pressed={current?.id === id}
              onClick={() => select(id)}
            >
              <span />
            </button>
          ))}
        </fieldset>
      )}
    </div>
  );

  return (
    <section
      {...elementAttributes(rest)}
      className={cn("soundx-product-slider", className)}
      ref={ref}
    >
      <PRODUCT_SLIDER_CARD_SETTINGS.Provider
        value={{
          productHeadingLevel,
          reviewCountColor,
          availabilityColor,
          studio,
        }}
      >
        <div
          className="soundx-product-slider-row"
          data-split={Boolean(banner && current)}
        >
          {banner && nodes.get(banner.id)}
          {panel}
        </div>
      </PRODUCT_SLIDER_CARD_SETTINGS.Provider>
    </section>
  );
}

export { schema } from "./schema";

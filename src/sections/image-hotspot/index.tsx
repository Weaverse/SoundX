"use client";
import { useItemInstance, type WeaverseImage } from "@weaverse/hydrogen/next";
import Image from "next/image";
import {
  Children,
  isValidElement,
  type ReactNode,
  type Ref,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { ProductCard } from "@/components/ui/product-card";
import { cn } from "@/lib/cn";
import { STATIC_CONTENT } from "@/lib/i18n/static-content";
import {
  SECTION_VERTICAL_PADDING,
  type SectionLayoutProps,
} from "@/sections/section-layout";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { type HotspotLayout, IMAGE_HOTSPOT_CONTEXT } from "./context";
import ImageHotspotHeading from "./heading";
import ImageHotspotItem, { type HotspotProduct } from "./image-hotspot-item";
import { HotspotProductCard } from "./product";
import {
  HOTSPOT_HEADING_TYPE,
  HOTSPOT_IMAGE,
  HOTSPOT_ITEM_TYPE,
} from "./schema";
import "./image-hotspot.css";

type ImageHotspotProps = WeaverseElementProps &
  SectionLayoutProps & {
    layout?: HotspotLayout;
    heading?: string;
    headingLevel?: string;
    useContentBlocks?: boolean;
    enableRadius?: boolean;
    image?: Partial<WeaverseImage>;
    mobileImage?: Partial<WeaverseImage>;
    altText?: string;
    showBadge?: boolean;
    badgeLabel?: string;
    children?: ReactNode;
    ref?: Ref<HTMLElement>;
  };

export default function ImageHotspot({
  layout = "image-only",
  contentWidth = "design-default",
  verticalPadding = "design-default",
  heading,
  headingLevel,
  useContentBlocks,
  enableRadius,
  image,
  mobileImage,
  altText,
  showBadge,
  badgeLabel,
  children,
  className,
  ref,
  ...rest
}: ImageHotspotProps) {
  let instance = useItemInstance();
  let data = instance?.data;
  let ids: string[] =
    data?.children && (useContentBlocks || data.children.length)
      ? data.children.map((child: { id: string }) => child.id)
      : (data?.childIds ?? []);
  let childInstances = new Map(
    ids.map((id) => [id, instance?.weaverse.itemInstances.get(id)]),
  );
  let blocks = [...childInstances.values()].flatMap((block) =>
    block?.data.type === HOTSPOT_ITEM_TYPE ? [block] : [],
  );
  let sceneChildren: ReactNode[] = [];
  let headingChild: ReactNode;
  for (let child of Children.toArray(children)) {
    if (!isValidElement<{ id?: string }>(child)) continue;
    let id = child.props.id;
    let type = id ? childInstances.get(id)?.data.type : undefined;
    if (
      type === HOTSPOT_ITEM_TYPE ||
      (!instance && child.type === ImageHotspotItem)
    ) {
      sceneChildren.push(child);
    } else if (
      useContentBlocks &&
      !headingChild &&
      (type === HOTSPOT_HEADING_TYPE ||
        (!instance && child.type === ImageHotspotHeading))
    ) {
      headingChild = child;
    }
  }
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
      __hidden?: boolean;
      loaderData?: HotspotProduct | null;
    }[]
  ).filter((item) => !item.__hidden && item.loaderData);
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
  let scene = image?.url
    ? image
    : !useContentBlocks && mobileImage?.url
      ? mobileImage
      : HOTSPOT_IMAGE;
  let mobileUrl = mobileImage?.url;
  return (
    <section
      {...elementAttributes(rest)}
      ref={ref}
      className={cn(
        "soundx-image-hotspot",
        SECTION_VERTICAL_PADDING[verticalPadding],
        className,
      )}
      data-layout={layout}
      data-radius={enableRadius === true}
      data-content-width={contentWidth}
    >
      {!slider &&
        (useContentBlocks ? (
          headingChild
        ) : (
          <ImageHotspotHeading heading={heading} headingLevel={headingLevel} />
        ))}
      <IMAGE_HOTSPOT_CONTEXT.Provider
        value={{
          activeId: active?.id,
          select: setSelectedId,
          layout,
          useContentBlocks,
        }}
      >
        <div className="soundx-image-hotspot-container">
          <div className="soundx-image-hotspot-content">
            <div className="soundx-image-hotspot-scene">
              {scene.url && (
                <picture
                  style={{ position: "absolute", inset: 0, display: "block" }}
                >
                  {mobileUrl && (
                    <source
                      media={
                        useContentBlocks
                          ? "(width < 768px)"
                          : "(width < 1024px)"
                      }
                      srcSet={mobileUrl}
                    />
                  )}
                  <Image
                    src={scene.url}
                    alt={altText?.trim() || scene.altText || ""}
                    fill
                    unoptimized
                    className="object-cover"
                    sizes={slider ? "(min-width: 1024px) 50vw, 100vw" : "100vw"}
                  />
                </picture>
              )}
              {instance || useContentBlocks ? sceneChildren : children}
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
                  {!active && instance?.weaverse.isDesignMode && (
                    <div className="soundx-image-hotspot-card">
                      <ProductCard
                        title="Apple Lightning Earpods"
                        brand="Apple"
                        price="$60.00"
                        image={{
                          src: "/sections/image-hotspot/speaker.png",
                          alt: "",
                        }}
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

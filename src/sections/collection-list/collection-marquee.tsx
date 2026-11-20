"use client";

import { useItemInstance } from "@weaverse/hydrogen/next";
import {
  createContext,
  type CSSProperties,
  type ReactNode,
  useContext,
  useState,
  useSyncExternalStore,
} from "react";
import { cn } from "@/lib/cn";
import type { WeaverseElementProps } from "@/sections/weaverse-element";

type MarqueeCollection = {
  title: string;
  href?: string;
  imageUrl?: string;
  productCount?: number;
};
export const COLLECTION_MARQUEE_CONTEXT = createContext<{
  preview: (image?: string) => void;
} | null>(null);

export function CollectionMarqueeEntry({
  item,
  duplicate,
  className,
  ...attributes
}: WeaverseElementProps & {
  item: MarqueeCollection;
  duplicate?: boolean;
}) {
  let context = useContext(COLLECTION_MARQUEE_CONTEXT);
  return (
    <li
      {...attributes}
      className={cn("soundx-marquee-item", className)}
      aria-hidden={duplicate || undefined}
    >
      <a
        href={item.href}
        tabIndex={duplicate ? -1 : item.href ? undefined : 0}
        onPointerEnter={(event) => {
          if (
            event.pointerType !== "touch" &&
            window.matchMedia(
              "(min-width: 1024px) and (hover: hover) and (pointer: fine)",
            ).matches
          )
            context?.preview(item.imageUrl);
        }}
        onPointerLeave={() => context?.preview(undefined)}
        onFocus={() => context?.preview(item.imageUrl)}
        onBlur={() => context?.preview(undefined)}
        className="soundx-marquee-link font-heading"
      >
        <span>{item.title}</span>
        {item.productCount !== undefined && (
          <span className="soundx-marquee-count">({item.productCount})</span>
        )}
      </a>
    </li>
  );
}

export function CollectionMarquee({ children }: { children?: ReactNode }) {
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
      image?: { url?: string };
      loaderData?: MarqueeCollection | null;
    }[]
  ).flatMap((item) =>
    item.type === "collection-list-item" && !item.__hidden && item.loaderData
      ? [
          {
            id: item.id,
            ...item.loaderData,
            imageUrl: item.image?.url || item.loaderData.imageUrl,
          },
        ]
      : [],
  );
  let [preview, setPreview] = useState<{ image?: string; visible: boolean }>({
    visible: false,
  });
  let showPreview = (image?: string) =>
    setPreview((previous) =>
      image ? { image, visible: true } : { ...previous, visible: false },
    );
  return (
    <COLLECTION_MARQUEE_CONTEXT.Provider value={{ preview: showPreview }}>
      <div className="soundx-marquee-viewport">
        <div
          className="soundx-marquee-preview"
          data-visible={preview.visible}
          aria-hidden="true"
        >
          {preview.image && (
            // biome-ignore lint/performance/noImgElement: Collection images can be merchant-owned external URLs.
            <img key={preview.image} src={preview.image} alt="" />
          )}
        </div>
        {[0, 1, 2, 3].map((row) => {
          let offset = [0, 359, 651, 161][row];
          let rotated = items.length
            ? [
                ...items.slice((row * 2) % items.length),
                ...items.slice(0, (row * 2) % items.length),
              ]
            : [];
          return (
            <div
              key={row}
              className="soundx-marquee-row"
              style={{ "--marquee-offset": `${offset}px` } as CSSProperties}
            >
              <div className="soundx-marquee-track">
                {[0, 1, 2].map((copy) => (
                  <ul key={copy} className="soundx-marquee-group">
                    {row === 0 && copy === 0
                      ? children
                      : rotated.map((item) => (
                          <CollectionMarqueeEntry
                            key={item.id}
                            item={item}
                            duplicate
                          />
                        ))}
                  </ul>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </COLLECTION_MARQUEE_CONTEXT.Provider>
  );
}

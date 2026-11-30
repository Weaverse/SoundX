"use client";

import { useItemInstance, type WeaverseImage } from "@weaverse/hydrogen/next";
import Image from "next/image";
import { Children, isValidElement, type ReactNode, useState } from "react";
import { cn } from "@/lib/cn";
import { useChildSnapshots } from "@/sections/use-child-snapshots";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { ACCORDION_CONTEXT } from "./context";
import { ACCORDION_IMAGE } from "./schema";
import "./accordion.css";

const FRAME_GUTTERS =
  "px-page-mobile md:max-[1024px]:px-page-tablet min-[1024px]:px-page-desktop";

const VERTICAL_PADDING_CLASSES = {
  "design-default":
    "py-12 min-[768px]:py-section-mobile min-[1024px]:py-section-wide",
  none: "py-0",
  small: "py-4 min-[768px]:py-6 min-[1024px]:py-8",
  medium: "py-8 min-[768px]:py-12 min-[1024px]:py-16",
  large: "py-12 min-[768px]:py-24 min-[1024px]:py-32",
};

export default function Accordion({
  contentWidth = "design-default",
  verticalPadding = "design-default",
  openFirst = true,
  image = ACCORDION_IMAGE,
  imagePosition = "center center",
  children,
  className,
  ...rest
}: WeaverseElementProps & {
  contentWidth?: "design-default" | "full" | "stretch" | "fixed";
  verticalPadding?: keyof typeof VERTICAL_PADDING_CLASSES;
  openFirst?: boolean;
  image?: Partial<WeaverseImage>;
  imagePosition?: string;
  useContentBlocks?: boolean;
  children?: ReactNode;
}) {
  let instance = useItemInstance();
  let savedChildren = instance?.getSnapShot().children;
  let snapshots = useChildSnapshots(instance);
  let rows =
    Array.isArray(savedChildren) && savedChildren.length === 0
      ? null
      : children;
  let [selection, setSelection] = useState<{
    openFirst: boolean;
    id?: string | null;
  }>({ openFirst });
  let validIds = new Set(
    snapshots.flatMap((row) =>
      row.type === "accordion-item" &&
      !row.__hidden &&
      !row.deleted &&
      !row.deletedAt
        ? [row.id]
        : [],
    ),
  );
  let ids = Children.toArray(rows).flatMap((child) => {
    if (!isValidElement<WeaverseElementProps>(child)) return [];
    let id = child.props.id ?? child.props["data-wv-id"];
    return id && (!instance || validIds.has(id)) ? [id] : [];
  });
  if (
    selection.openFirst !== openFirst ||
    (selection.id && !ids.includes(selection.id))
  ) {
    setSelection({ openFirst });
  }
  // Undefined follows the current first row. Null records an explicit close.
  let activeId =
    selection.id === undefined && openFirst ? ids[0] : selection.id;

  return (
    <section
      {...elementAttributes(rest)}
      className={cn(
        "soundx-accordion",
        VERTICAL_PADDING_CLASSES[verticalPadding],
        className,
      )}
    >
      <div
        className={cn(
          "soundx-accordion-row mx-auto w-full",
          contentWidth !== "full" && FRAME_GUTTERS,
          (contentWidth === "design-default" || contentWidth === "fixed") &&
            "max-w-page",
        )}
        data-has-image={Boolean(image?.url)}
      >
        {image?.url && (
          <div className="soundx-accordion-media">
            <Image
              src={image.url}
              alt={image.altText || ""}
              fill
              style={{ objectPosition: imagePosition }}
              sizes="auto, (min-width: 1400px) 628px, (min-width: 1024px) calc(50vw - 72px), (min-width: 768px) calc(50vw - 36px), calc(100vw - 40px)"
              unoptimized={!image.url.startsWith("/sections/accordion/")}
            />
          </div>
        )}
        <ACCORDION_CONTEXT.Provider
          value={{
            activeId,
            toggle: (id) =>
              setSelection({ openFirst, id: activeId === id ? null : id }),
          }}
        >
          <div className="soundx-accordion-items">{rows}</div>
        </ACCORDION_CONTEXT.Provider>
      </div>
    </section>
  );
}

export { schema } from "./schema";

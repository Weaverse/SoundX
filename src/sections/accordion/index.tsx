"use client";

import type { WeaverseImage } from "@weaverse/hydrogen/next";
import Image from "next/image";
import { Children, isValidElement, type ReactNode, useState } from "react";
import { cn } from "@/lib/cn";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { ACCORDION_CONTEXT } from "./context";
import { ACCORDION_IMAGE } from "./schema";
import "./accordion.css";

export default function Accordion({
  image = ACCORDION_IMAGE,
  children,
  className,
  ...rest
}: WeaverseElementProps & {
  image?: Partial<WeaverseImage>;
  children?: ReactNode;
}) {
  let [selectedId, setSelectedId] = useState<string | null>();
  let ids = Children.toArray(children).flatMap((child) =>
    isValidElement<{ id?: string }>(child) && child.props.id
      ? [child.props.id]
      : [],
  );
  let activeId =
    selectedId === null || (selectedId && ids.includes(selectedId))
      ? selectedId
      : ids[0];

  return (
    <section
      {...elementAttributes(rest)}
      className={cn(
        "soundx-accordion max-w-page px-page-mobile md:max-[1024px]:px-page-tablet min-[1024px]:px-page-desktop",
        className,
      )}
    >
      <div
        className="soundx-accordion-row"
        data-has-image={Boolean(image?.url)}
      >
        {image?.url && (
          <div className="soundx-accordion-media">
            <Image
              src={image.url}
              alt={image.altText || ""}
              fill
              sizes="auto, (min-width: 1400px) 628px, (min-width: 1024px) calc(50vw - 72px), (min-width: 768px) calc(50vw - 36px), calc(100vw - 40px)"
              unoptimized={!image.url.startsWith("/sections/accordion/")}
            />
          </div>
        )}
        <ACCORDION_CONTEXT.Provider
          value={{
            activeId,
            toggle: (id) => setSelectedId(activeId === id ? null : id),
          }}
        >
          <div className="soundx-accordion-items">{children}</div>
        </ACCORDION_CONTEXT.Provider>
      </div>
    </section>
  );
}

export { schema } from "./schema";

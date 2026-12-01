"use client";

import type { WeaverseImage } from "@weaverse/hydrogen/next";
import Image from "next/image";
import { useId, useState } from "react";
import { cn } from "@/lib/cn";
import { supportsSectionHover } from "@/sections/interaction";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";

import { TECHNOLOGY_DESCRIPTIONS } from "./schema";

const LOGOS = {
  "dolby-vision": "Dolby Vision",
  "hdr10-plus": "HDR10+",
  heos: "HEOS Built-in",
  "8k": "8K",
};
export default function HighlightTechnology({
  logo = "dolby-vision",
  customLogo,
  altText,
  description,
  className,
  ...rest
}: WeaverseElementProps & {
  logo?: keyof typeof LOGOS | "custom";
  customLogo?: WeaverseImage;
  altText?: string;
  description?: string;
}) {
  let [open, setOpen] = useState(false);
  let [hovered, setHovered] = useState(false);
  let descriptionId = useId();
  let src =
    logo === "custom"
      ? customLogo?.url
      : logo && LOGOS[logo]
        ? `/icons/highlight/${logo}.png`
        : undefined;
  let label =
    logo === "custom" ? altText || customLogo?.altText : logo && LOGOS[logo];
  let preset = logo === "custom" ? undefined : TECHNOLOGY_DESCRIPTIONS[logo];
  let selectedDescription = preset ? rest[preset.field] : undefined;
  // An untouched per-logo default can be injected into older saved items.
  // Keep their generic copy unless the selected field has its own edit.
  let copy =
    typeof selectedDescription === "string" &&
    selectedDescription !== preset?.copy
      ? selectedDescription
      : (description ?? preset?.copy);
  let hasDescription = Boolean(copy?.trim());
  let revealed = hasDescription && (open || hovered);
  let logoImage = src && (
    <Image
      src={src}
      alt={label || ""}
      width={320}
      height={320}
      unoptimized
      className={cn(
        "soundx-highlight-logo",
        logo === "custom" && "soundx-highlight-logo-custom",
      )}
    />
  );
  return (
    <div
      {...elementAttributes(rest)}
      data-highlight-item="technology"
      className={cn("soundx-highlight-technology", className)}
    >
      {hasDescription ? (
        <button
          type="button"
          className="soundx-highlight-toggle"
          aria-label={label || undefined}
          aria-expanded={revealed}
          aria-controls={descriptionId}
          data-revealed={revealed}
          onPointerEnter={(event) => {
            if (
              event.pointerType === "mouse" &&
              supportsSectionHover(event.pointerType)
            ) {
              setHovered(true);
            }
          }}
          onPointerLeave={() => setHovered(false)}
          onClick={() => {
            if (!hovered) setOpen(!open);
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setOpen(false);
              setHovered(false);
            }
          }}
        >
          {logoImage}
          {!label && <span className="sr-only">{copy}</span>}
          <span
            id={descriptionId}
            className="soundx-highlight-description"
            data-revealed={revealed}
            aria-hidden={!revealed}
          >
            <span>{copy}</span>
          </span>
        </button>
      ) : (
        logoImage
      )}
    </div>
  );
}

export { highlightTechnologySchema as schema } from "./schema";

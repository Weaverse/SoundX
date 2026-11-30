"use client";

import { type Ref, useContext } from "react";
import { cn } from "@/lib/cn";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { COMPARISON_CONTEXT } from "./context";

export default function ComparisonRow({
  label,
  className,
  ref,
  ...rest
}: WeaverseElementProps & { label?: string; ref?: Ref<HTMLDivElement> }) {
  let context = useContext(COMPARISON_CONTEXT);
  let attrs = elementAttributes(rest);
  let index =
    context?.rows.findIndex((row) => row.id === attrs["data-wv-id"]) ?? -1;
  if (index < 0) return null;

  return (
    <div
      {...attrs}
      ref={ref}
      className={cn(
        "soundx-comparison-cell soundx-comparison-label soundx-comparison-row-label",
        className,
      )}
      style={{ gridColumn: 1, gridRow: index + (context?.cards ? 2 : 3) }}
    >
      {label}
    </div>
  );
}
export { comparisonRowSchema as schema } from "./schema";

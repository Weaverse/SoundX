"use client";

import { useContext } from "react";
import { cn } from "@/lib/cn";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { COMPARISON_CONTEXT } from "./context";

export default function ComparisonRow({
  label,
  className,
  ...rest
}: WeaverseElementProps & { label?: string }) {
  let context = useContext(COMPARISON_CONTEXT);
  let attrs = elementAttributes(rest);
  let index =
    context?.rows.findIndex((row) => row.id === attrs["data-wv-id"]) ?? -1;
  if (index < 0) return null;

  return (
    <div
      {...attrs}
      className={cn(
        "soundx-comparison-cell soundx-comparison-label",
        className,
      )}
      style={{ gridColumn: 1, gridRow: index + (context?.cards ? 2 : 3) }}
    >
      {label}
    </div>
  );
}
export { comparisonRowSchema as schema } from "./schema";

import { useItemInstance } from "@weaverse/hydrogen/next";
import type { CSSProperties, Ref } from "react";
import { cn } from "@/lib/cn";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { SCROLLING_TEXT_COLORS, SCROLLING_TEXT_ICONS } from "./schema";

export function useScrollingTextEditor() {
  let runtime = useItemInstance()?.weaverse;
  return Boolean(runtime?.isDesignMode || runtime?.isPreviewMode);
}

export function ScrollingTextPhrase({
  content,
  className,
  ref,
  ...rest
}: WeaverseElementProps & {
  content?: string;
  ref?: Ref<HTMLParagraphElement>;
}) {
  let editable = useScrollingTextEditor();
  let text = content?.trim() ? content : undefined;
  if (!text && !editable) return null;

  return (
    <p
      {...elementAttributes(rest)}
      ref={ref}
      dir="auto"
      className={cn("soundx-scrolling-text-phrase", className)}
    >
      {text}
    </p>
  );
}

export function ScrollingTextIconItem({
  label,
  icon,
  shape,
  iconBackground,
  className,
  ref,
  ...rest
}: WeaverseElementProps & {
  label?: string;
  icon?: keyof typeof SCROLLING_TEXT_ICONS;
  shape?: "circle" | "square";
  iconBackground?: string;
  ref?: Ref<HTMLDivElement>;
}) {
  let editable = useScrollingTextEditor();
  let hasIcon = icon && Object.hasOwn(SCROLLING_TEXT_ICONS, icon);
  let text = label?.trim() ? label : undefined;
  if (!hasIcon && !text && !editable) return null;

  return (
    <div
      {...elementAttributes(rest)}
      ref={ref}
      className={cn("soundx-scrolling-text-item", className)}
    >
      {hasIcon && (
        <span
          aria-hidden="true"
          className={cn(
            "soundx-scrolling-text-chip",
            shape !== "square" && "rounded-full",
          )}
          style={{
            backgroundColor:
              iconBackground?.trim() || SCROLLING_TEXT_COLORS.icon,
          }}
        >
          <span
            className="soundx-scrolling-text-glyph"
            style={
              {
                "--scrolling-glyph": `url(/sections/scrolling-text/${icon}.svg)`,
              } as CSSProperties
            }
          />
        </span>
      )}
      {text && <span dir="auto">{text}</span>}
    </div>
  );
}

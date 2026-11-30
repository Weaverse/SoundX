"use client";

import { useItemInstance } from "@weaverse/hydrogen/next";
import {
  Children,
  cloneElement,
  isValidElement,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "@/lib/cn";
import { trackSectionHoverInput } from "@/sections/interaction";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { HighlightHeading, HighlightLabel } from "./blocks";
import { HIGHLIGHT_CONTENT_TYPES } from "./schema";
import "./highlight.css";

export default function Highlight({
  layout,
  heading,
  headingLevel,
  useContentBlocks,
  eyebrow,
  children,
  className,
  ref,
  ...rest
}: WeaverseElementProps & {
  layout?: "technology-grid" | "benefit-cards";
  heading?: string;
  headingLevel?: string;
  useContentBlocks?: boolean;
  ref?: Ref<HTMLElement>;
  eyebrow?: string;
  children?: ReactNode;
}) {
  let benefits = layout === "benefit-cards";
  let instance = useItemInstance();
  let links = instance?.getSnapShot().children;
  let headingBlock: ReactNode;
  let labelBlock: ReactNode;
  let items: ReactNode[] = [];

  // Studio can append to the SDK array in place. Read the current React
  // children every render, excluding stale childIds after an explicit clear.
  if (!Array.isArray(links) || links.length > 0) {
    for (let node of Children.toArray(children)) {
      if (!isValidElement<{ id?: string; "data-wv-type"?: string }>(node))
        continue;
      let id = node.props.id;
      let type =
        node.props["data-wv-type"] ??
        (id && instance?.weaverse.itemInstances.get(id)?.getSnapShot().type);
      switch (type) {
        case HIGHLIGHT_CONTENT_TYPES.heading:
          headingBlock ??= node;
          break;
        case HIGHLIGHT_CONTENT_TYPES.label:
          labelBlock ??= node;
          break;
        default:
          items.push(id ? cloneElement(node, { key: id }) : node);
      }
    }
  }

  let title =
    useContentBlocks === true
      ? headingBlock
      : heading && (
          <HighlightHeading heading={heading} headingLevel={headingLevel} />
        );
  let label =
    useContentBlocks === true
      ? labelBlock
      : eyebrow && <HighlightLabel eyebrow={eyebrow} />;

  return (
    <section
      {...elementAttributes(rest)}
      ref={ref}
      className={cn(
        "soundx-highlight",
        benefits && "md:max-[1024px]:font-sans",
        className,
      )}
      data-highlight-layout={benefits ? "benefits" : "technology"}
      onPointerOver={trackSectionHoverInput}
    >
      <div className="soundx-highlight-container">
        {(title || label) && (
          <header className="soundx-highlight-header">
            {label}
            {title}
          </header>
        )}
        <div className="soundx-highlight-grid">{items}</div>
      </div>
    </section>
  );
}

export { schema } from "./schema";

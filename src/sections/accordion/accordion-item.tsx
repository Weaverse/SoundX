"use client";

import { useItemInstance } from "@weaverse/hydrogen/next";
import { type ReactNode, type Ref, useContext, useId } from "react";
import { cn } from "@/lib/cn";
import { resolveHeading } from "@/sections/heading-level";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { AccordionButton, AccordionDescription } from "./blocks";
import { ACCORDION_CONTEXT } from "./context";
import { ACCORDION_ITEM_DEFAULTS } from "./schema";

export default function AccordionItem({
  heading = ACCORDION_ITEM_DEFAULTS.heading,
  headingLevel,
  description = ACCORDION_ITEM_DEFAULTS.description,
  buttonLabel = ACCORDION_ITEM_DEFAULTS.buttonLabel,
  buttonUrl = ACCORDION_ITEM_DEFAULTS.buttonUrl,
  useContentBlocks,
  children,
  className,
  ref,
  ...rest
}: WeaverseElementProps & {
  heading?: string;
  headingLevel?: string;
  description?: string;
  buttonLabel?: string;
  buttonUrl?: string;
  useContentBlocks?: boolean;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}) {
  let accordion = useContext(ACCORDION_CONTEXT);
  let savedChildren = useItemInstance()?.data.children;
  // The SDK falls back to childIds even for an explicit empty list.
  let blocks =
    Array.isArray(savedChildren) && savedChildren.length === 0
      ? null
      : children;
  let panelId = useId();
  let itemId = rest.id ?? rest["data-wv-id"];
  let expanded = Boolean(itemId && accordion?.activeId === itemId);
  let { tag: Heading, typography } = resolveHeading(
    headingLevel,
    "h3",
    "text-heading-h6",
  );
  return (
    <div
      {...elementAttributes(rest)}
      ref={ref}
      className={cn("soundx-accordion-item", className)}
    >
      <Heading>
        <button
          type="button"
          className={cn("soundx-accordion-trigger font-heading", typography)}
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={() => itemId && accordion?.toggle(itemId)}
        >
          <span>{heading}</span>
          <span className="soundx-accordion-chevron" aria-hidden="true">
            <span className="soundx-accordion-chevron-original" />
            <span className="soundx-accordion-chevron-copy" />
          </span>
        </button>
      </Heading>
      <div
        id={panelId}
        className="soundx-accordion-panel"
        aria-hidden={!expanded}
        inert={!expanded}
      >
        <div className="soundx-accordion-panel-clip">
          <div className="soundx-accordion-content">
            {useContentBlocks === true ? (
              blocks
            ) : (
              <>
                <AccordionDescription description={description} />
                <AccordionButton
                  buttonLabel={buttonLabel}
                  buttonUrl={buttonUrl}
                />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export { accordionItemSchema as schema } from "./schema";

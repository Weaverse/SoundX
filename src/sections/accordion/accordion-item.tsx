"use client";

import Image from "next/image";
import { useContext, useId } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { ACCORDION_CONTEXT } from "./context";
import { ACCORDION_ITEM_DEFAULTS } from "./schema";

export default function AccordionItem({
  heading = ACCORDION_ITEM_DEFAULTS.heading,
  description = ACCORDION_ITEM_DEFAULTS.description,
  buttonLabel = ACCORDION_ITEM_DEFAULTS.buttonLabel,
  buttonUrl = ACCORDION_ITEM_DEFAULTS.buttonUrl,
  className,
  ...rest
}: WeaverseElementProps & {
  heading?: string;
  description?: string;
  buttonLabel?: string;
  buttonUrl?: string;
}) {
  let accordion = useContext(ACCORDION_CONTEXT);
  let panelId = useId();
  let itemId = rest.id ?? rest["data-wv-id"];
  let expanded = Boolean(itemId && accordion?.activeId === itemId);
  let label = buttonLabel?.trim();
  let href = buttonUrl?.trim();
  let chevron = (
    <Image
      src="/sections/accordion/chevron-right.svg"
      width={24}
      height={24}
      alt=""
    />
  );

  return (
    <div
      {...elementAttributes(rest)}
      className={cn("soundx-accordion-item", className)}
    >
      <h3>
        <button
          type="button"
          className="soundx-accordion-trigger font-heading text-heading-h6"
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={() => itemId && accordion?.toggle(itemId)}
        >
          <span>{heading}</span>
          <span className="soundx-accordion-chevron" aria-hidden="true">
            <span className="soundx-accordion-chevron-original">{chevron}</span>
            <span className="soundx-accordion-chevron-copy">{chevron}</span>
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        className="soundx-accordion-panel"
        aria-hidden={!expanded}
        inert={!expanded}
      >
        <div className="soundx-accordion-panel-clip">
          <div className="soundx-accordion-content">
            {description && (
              <p className="font-body text-base">{description}</p>
            )}
            {label && href && (
              <Button
                href={href}
                variant="outlined"
                className="max-w-full whitespace-normal duration-300 focus-visible:outline-offset-[-4px]"
              >
                {label}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export { accordionItemSchema as schema } from "./schema";

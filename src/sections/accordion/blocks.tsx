import type { Ref } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";

export function AccordionDescription({
  description,
  className,
  ref,
  ...rest
}: WeaverseElementProps & {
  description?: string;
  ref?: Ref<HTMLParagraphElement>;
}) {
  return description ? (
    <p
      {...elementAttributes(rest)}
      ref={ref}
      className={cn("font-body text-base", className)}
    >
      {description}
    </p>
  ) : null;
}

export function AccordionButton({
  buttonLabel,
  buttonUrl,
  className,
  ref,
  ...rest
}: WeaverseElementProps & {
  buttonLabel?: string;
  buttonUrl?: string;
  ref?: Ref<HTMLAnchorElement>;
}) {
  let label = buttonLabel?.trim();
  let href = buttonUrl?.trim();

  return label && href ? (
    <Button
      {...elementAttributes(rest)}
      ref={ref}
      href={href}
      variant="outlined"
      className={cn(
        "max-w-full whitespace-normal duration-300 focus-visible:outline-offset-[-4px]",
        className,
      )}
    >
      {label}
    </Button>
  ) : null;
}

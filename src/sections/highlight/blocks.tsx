import type { Ref } from "react";
import { cn } from "@/lib/cn";
import { resolveHeading } from "@/sections/heading-level";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";

export function HighlightHeading({
  heading,
  headingLevel,
  className,
  ref,
  ...rest
}: WeaverseElementProps & {
  heading?: string;
  headingLevel?: string;
  ref?: Ref<HTMLHeadingElement>;
}) {
  let { tag: Heading, typography } = resolveHeading(
    headingLevel,
    "h2",
    "soundx-highlight-heading-default",
  );

  return (
    <Heading
      {...elementAttributes(rest)}
      ref={ref}
      className={cn(
        "soundx-highlight-heading font-heading",
        typography,
        className,
      )}
    >
      {heading}
    </Heading>
  );
}

export function HighlightLabel({
  eyebrow,
  className,
  ref,
  ...rest
}: WeaverseElementProps & {
  eyebrow?: string;
  ref?: Ref<HTMLParagraphElement>;
}) {
  return (
    <p
      {...elementAttributes(rest)}
      ref={ref}
      className={cn("soundx-highlight-eyebrow", className)}
    >
      {eyebrow}
    </p>
  );
}

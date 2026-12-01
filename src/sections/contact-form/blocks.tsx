import { createContext, type Ref, useContext } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { resolveHeading } from "@/sections/heading-level";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";

export const SUBMIT_READY = createContext(false);

type TextBlockProps = WeaverseElementProps & { content?: string };

export function ContactFormHeading({
  content,
  headingLevel,
  className,
  ref,
  ...rest
}: TextBlockProps & { headingLevel?: string; ref?: Ref<HTMLHeadingElement> }) {
  let { tag: Heading, typography } = resolveHeading(
    headingLevel,
    "h2",
    "text-heading-h5",
  );

  return content ? (
    <Heading
      {...elementAttributes(rest)}
      ref={ref}
      className={cn("font-heading", typography, className)}
    >
      {content}
    </Heading>
  ) : null;
}

export function ContactFormParagraph({
  content,
  className,
  ref,
  ...rest
}: TextBlockProps & { ref?: Ref<HTMLParagraphElement> }) {
  return content ? (
    <p
      {...elementAttributes(rest)}
      ref={ref}
      className={cn("font-sans text-ui-base", className)}
    >
      {content}
    </p>
  ) : null;
}

export function ContactFormSubmit({
  label,
  className,
  ref,
  ...rest
}: WeaverseElementProps & { label?: string; ref?: Ref<HTMLButtonElement> }) {
  let ready = useContext(SUBMIT_READY);

  return label ? (
    <Button
      {...elementAttributes(rest)}
      ref={ref}
      className={cn(
        "max-w-full self-center wrap-anywhere whitespace-normal!",
        className,
      )}
      disabled={!ready}
      type="submit"
    >
      {label}
    </Button>
  ) : null;
}

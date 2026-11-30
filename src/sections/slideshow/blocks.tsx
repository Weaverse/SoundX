import { useItemInstance } from "@weaverse/hydrogen/next";
import { type Ref, useContext } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { SLIDESHOW_CONTEXT } from "./context";

export function SlideshowEyebrow({
  eyebrow,
  className,
  ref,
  ...rest
}: WeaverseElementProps & {
  eyebrow?: string;
  ref?: Ref<HTMLParagraphElement>;
}) {
  return eyebrow ? (
    <p
      {...elementAttributes(rest)}
      ref={ref}
      className={cn("soundx-slideshow-eyebrow", className)}
    >
      {eyebrow}
    </p>
  ) : null;
}

export function SlideshowHeading({
  heading,
  className,
  ref,
  ...rest
}: WeaverseElementProps & { heading?: string; ref?: Ref<HTMLHeadingElement> }) {
  return heading?.trim() ? (
    <h2
      {...elementAttributes(rest)}
      ref={ref}
      className={cn("soundx-slideshow-heading font-heading", className)}
    >
      {heading}
    </h2>
  ) : null;
}

export function SlideshowDescription({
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
      className={cn("soundx-slideshow-description", className)}
    >
      {description}
    </p>
  ) : null;
}

export function SlideshowButton({
  buttonLabel,
  buttonUrl,
  className,
  ref,
  ...rest
}: WeaverseElementProps & {
  buttonLabel?: string;
  buttonUrl?: string;
  ref?: Ref<HTMLAnchorElement | HTMLButtonElement>;
}) {
  let context = useContext(SLIDESHOW_CONTEXT);
  let studio = useItemInstance()?.weaverse.isDesignMode;
  let href = buttonUrl?.trim();
  if (!buttonLabel || (!href && !studio)) return null;

  let variant: "primary" | "secondary" = context?.centered
    ? "secondary"
    : "primary";
  let props = {
    ...elementAttributes(rest),
    variant,
    withBorder: false,
    className: cn(
      "soundx-slideshow-cta",
      !href && "disabled:opacity-100",
      className,
    ),
  };
  return href ? (
    <Button {...props} ref={ref as Ref<HTMLAnchorElement>} href={href}>
      {buttonLabel}
    </Button>
  ) : (
    <Button {...props} ref={ref as Ref<HTMLButtonElement>} disabled>
      {buttonLabel}
    </Button>
  );
}

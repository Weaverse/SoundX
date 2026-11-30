import type { Ref } from "react";
import { cn } from "@/lib/cn";
import { resolveHeading } from "@/sections/heading-level";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";

export default function ImageHotspotHeading({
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
  if (!heading?.trim()) return null;
  let { tag: Heading, typography } = resolveHeading(
    headingLevel,
    "h2",
    "text-heading-h4",
  );
  return (
    <Heading
      {...elementAttributes(rest)}
      ref={ref}
      className={cn(
        "soundx-image-hotspot-heading font-heading",
        typography,
        className,
      )}
    >
      {heading}
    </Heading>
  );
}

export { imageHotspotHeadingSchema as schema } from "./schema";

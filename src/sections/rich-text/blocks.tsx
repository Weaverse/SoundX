import type { Ref } from "react";
import { cn } from "@/lib/cn";
import { resolveHeading } from "@/sections/heading-level";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";

type TextProps = WeaverseElementProps & { content?: string };

export function RichTextHeading({
  content,
  headingLevel,
  className,
  ref,
  ...rest
}: TextProps & { headingLevel?: string; ref?: Ref<HTMLHeadingElement> }) {
  let { tag: Heading, typography } = resolveHeading(
    headingLevel,
    "h2",
    "text-heading-h4 md:text-heading-h3",
  );

  return (
    <Heading
      {...elementAttributes(rest)}
      ref={ref}
      className={cn(
        "w-full wrap-anywhere font-heading empty:min-h-[1lh] md:max-w-[760px] min-[64rem]:max-w-[800px]",
        typography,
        className,
      )}
    >
      {content}
    </Heading>
  );
}

export function RichTextParagraph({
  content,
  className,
  ref,
  ...rest
}: TextProps & { ref?: Ref<HTMLParagraphElement> }) {
  return (
    <p
      {...elementAttributes(rest)}
      ref={ref}
      className={cn(
        "w-full wrap-anywhere font-sans text-ui-base empty:min-h-[1lh] md:max-w-[720px] min-[64rem]:max-w-[800px]",
        className,
      )}
    >
      {content}
    </p>
  );
}

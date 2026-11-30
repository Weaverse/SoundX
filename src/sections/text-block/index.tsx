import { cn } from "@/lib/cn";

import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";

type TextBlockProps = WeaverseElementProps & {
  heading: string;
};

export default function TextBlock({
  heading,
  className,
  ...rest
}: TextBlockProps) {
  return (
    <section
      {...elementAttributes(rest)}
      className={cn("w-full bg-background py-10", className)}
    >
      <div className="mx-auto w-full max-w-page px-6">
        <div className="border border-border-subtle bg-surface-light p-6">
          <h2 className="m-0 font-heading text-heading-h2 text-text-main">
            {heading}
          </h2>
        </div>
      </div>
    </section>
  );
}

export { schema } from "./schema";

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import "./highlight.css";

export default function Highlight({
  layout,
  heading,
  eyebrow,
  children,
  className,
  ...rest
}: WeaverseElementProps & {
  layout?: "technology-grid" | "benefit-cards";
  heading?: string;
  eyebrow?: string;
  children?: ReactNode;
}) {
  let benefits = layout === "benefit-cards";
  return (
    <section
      {...elementAttributes(rest)}
      className={cn("soundx-highlight", className)}
      data-highlight-layout={benefits ? "benefits" : "technology"}
    >
      <div className="soundx-highlight-container">
        {(heading || (benefits && eyebrow)) && (
          <header className="soundx-highlight-header">
            {benefits && eyebrow && (
              <p className="soundx-highlight-eyebrow">{eyebrow}</p>
            )}
            {heading && (
              <h2 className="soundx-highlight-heading font-heading">
                {heading}
              </h2>
            )}
          </header>
        )}
        <div className="soundx-highlight-grid">{children}</div>
      </div>
    </section>
  );
}

export { schema } from "./schema";

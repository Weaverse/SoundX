import type { WeaverseImage } from "@weaverse/hydrogen/next";
import Image from "next/image";
import { cn } from "@/lib/cn";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";

import { resolveBenefitCopy } from "./schema";

export default function HighlightBenefit({
  icon = "package",
  customIcon,
  heading,
  subheading,
  description,
  className,
  ...rest
}: WeaverseElementProps & {
  icon?: "package" | "clock" | "support" | "returns" | "custom";
  customIcon?: WeaverseImage;
  heading?: string;
  subheading?: string;
  description?: string;
}) {
  let title = resolveBenefitCopy(icon, "heading", heading, rest);
  let subtitle = resolveBenefitCopy(icon, "subheading", subheading, rest);
  let body = resolveBenefitCopy(icon, "description", description, rest);
  let src =
    icon === "custom"
      ? customIcon?.url
      : icon
        ? `/icons/highlight/${icon === "returns" ? "package" : icon}.svg`
        : undefined;
  return (
    <article
      {...elementAttributes(rest)}
      data-highlight-item="benefit"
      className={cn("soundx-highlight-benefit", className)}
    >
      {src && (
        <div className="soundx-highlight-icon">
          <Image src={src} alt="" width={24} height={24} unoptimized />
        </div>
      )}
      <div className="soundx-highlight-benefit-copy">
        {title && <h3>{title}</h3>}
        {subtitle && <p className="soundx-highlight-subheading">{subtitle}</p>}
        {body && <p>{body}</p>}
      </div>
    </article>
  );
}

export { highlightBenefitSchema as schema } from "./schema";

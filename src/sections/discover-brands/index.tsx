import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";

const PAGE_GUTTERS =
  "px-page-mobile md:max-[1024px]:px-page-tablet min-[1024px]:px-page-desktop";

const CONTENT_WIDTH_CLASSES = {
  "design-default": "max-w-page",
  full: "",
  stretch: PAGE_GUTTERS,
  fixed: `mx-auto max-w-page ${PAGE_GUTTERS}`,
};

const VERTICAL_PADDING_CLASSES = {
  "design-default": "py-16",
  none: "py-0",
  small: "py-4 md:max-[1024px]:py-6 min-[1024px]:py-8",
  medium: "py-8 md:max-[1024px]:py-12 min-[1024px]:py-16",
  large: "py-12 md:max-[1024px]:py-24 min-[1024px]:py-32",
};

type DiscoverBrandsProps = WeaverseElementProps & {
  contentWidth?: keyof typeof CONTENT_WIDTH_CLASSES;
  verticalPadding?: keyof typeof VERTICAL_PADDING_CLASSES;
  heading?: string;
  children?: ReactNode;
};

export default function DiscoverBrands({
  contentWidth = "design-default",
  verticalPadding = "design-default",
  heading,
  children,
  className,
  ...rest
}: DiscoverBrandsProps) {
  return (
    <section
      {...elementAttributes(rest)}
      className={cn(
        "flex min-h-[300px] w-full flex-col items-center justify-center bg-[#faf9f9]",
        contentWidth === "design-default" &&
          "px-5 md:max-[1024px]:px-page-tablet min-[1024px]:px-20",
        VERTICAL_PADDING_CLASSES[verticalPadding],
        className,
      )}
    >
      <div
        className={cn(
          "flex w-full flex-col items-center gap-12",
          CONTENT_WIDTH_CLASSES[contentWidth],
        )}
      >
        {heading && (
          <h2 className="m-0 text-center font-heading text-heading-h6 text-[#757575] [font-optical-sizing:none]">
            {heading}
          </h2>
        )}
        {children && (
          <ul className="m-0 flex w-full max-w-[344px] list-none flex-wrap items-center justify-center gap-x-14 gap-y-8 p-0 md:max-w-[744px] md:gap-y-2.5 min-[80rem]:max-w-[1144px] min-[80rem]:gap-y-8">
            {children}
          </ul>
        )}
      </div>
    </section>
  );
}

export { schema } from "./schema";

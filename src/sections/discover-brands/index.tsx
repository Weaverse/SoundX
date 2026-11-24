import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";

type DiscoverBrandsProps = WeaverseElementProps & {
  heading?: string;
  children?: ReactNode;
};

export default function DiscoverBrands({
  heading,
  children,
  className,
  ...rest
}: DiscoverBrandsProps) {
  return (
    <section
      {...elementAttributes(rest)}
      className={cn(
        "flex min-h-[300px] w-full flex-col items-center justify-center bg-[#faf9f9] px-5 py-16 md:max-[1024px]:px-page-tablet min-[1024px]:px-20",
        className,
      )}
    >
      <div className="flex w-full max-w-page flex-col items-center gap-12">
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

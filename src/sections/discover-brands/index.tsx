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
        "flex min-h-[300px] w-full flex-col items-center justify-center bg-[#faf9f9] px-5 py-16 md:px-20",
        className,
      )}
    >
      <div className="flex w-full max-w-[1440px] flex-col items-center gap-12">
        {heading && (
          <h2 className="m-0 text-center font-heading text-heading-h6 text-[#757575] [font-optical-sizing:none]">
            {heading}
          </h2>
        )}
        {children && (
          <ul className="m-0 flex w-full list-none flex-wrap items-center justify-center gap-x-14 gap-y-8 p-0">
            {children}
          </ul>
        )}
      </div>
    </section>
  );
}

export { schema } from "./schema";

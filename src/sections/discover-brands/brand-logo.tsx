import type { WeaverseImage } from "@weaverse/hydrogen/next";
import Image from "next/image";
import { cn } from "@/lib/cn";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";

import { presetLogoUrls } from "./schema";

type BrandLogoProps = WeaverseElementProps & {
  logo?: WeaverseImage;
  altText?: string;
  hideOnMobile?: boolean;
};

export default function BrandLogo({
  logo,
  altText,
  hideOnMobile,
  className,
  ...rest
}: BrandLogoProps) {
  let isQuanta = logo?.url === presetLogoUrls.quanta;
  let hasPaddedCanvas = !!logo && presetLogoUrls.padded.includes(logo.url);

  return (
    <li
      {...elementAttributes(rest)}
      className={cn(
        "flex h-16 min-w-0 flex-none basis-[min(var(--brand-logo-width),calc((100%-3.5rem)/2))] items-center justify-center md:basis-[min(var(--brand-logo-width),calc((100%-10.5rem)/4))] min-[80rem]:basis-[min(var(--brand-logo-width),calc((100%-17.5rem)/6))] [&[hidden]]:hidden",
        isQuanta ? "[--brand-logo-width:126px]" : "[--brand-logo-width:144px]",
        hideOnMobile && "max-md:hidden",
        className,
      )}
      hidden={!logo?.url}
    >
      {logo?.url && (
        <span
          className={cn(
            "flex w-full items-center justify-center",
            isQuanta ? "h-[42px]" : "h-12",
          )}
        >
          <Image
            src={logo.url}
            alt={altText?.trim() || logo.altText || ""}
            width={logo.width}
            height={logo.height}
            unoptimized
            // Center the full preset canvas so transparent padding preserves the artwork scale.
            className={
              hasPaddedCanvas ? "h-auto w-full" : "h-full w-full object-contain"
            }
          />
        </span>
      )}
    </li>
  );
}

export { brandLogoSchema as schema } from "./schema";

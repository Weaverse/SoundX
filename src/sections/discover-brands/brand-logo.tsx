import type { WeaverseImage } from "@weaverse/hydrogen/next";
import Image from "next/image";
import { cn } from "@/lib/cn";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";

type BrandLogoProps = WeaverseElementProps & {
  logo?: WeaverseImage;
  altText?: string;
};

export default function BrandLogo({
  logo,
  altText,
  className,
  ...rest
}: BrandLogoProps) {
  return (
    <li
      {...elementAttributes(rest)}
      className={cn(
        "flex max-w-full items-center justify-center py-2",
        className,
      )}
      hidden={!logo?.url}
    >
      {logo?.url && (
        <Image
          src={logo.url}
          alt={altText?.trim() || logo.altText || ""}
          width={logo.width}
          height={logo.height}
          unoptimized
          className="h-auto max-h-[47px] w-auto max-w-[min(100%,152px)] object-contain"
        />
      )}
    </li>
  );
}

export { brandLogoSchema as schema } from "./schema";

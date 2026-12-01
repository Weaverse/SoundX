"use client";

import { useItemInstance } from "@weaverse/hydrogen/next";
import type { ReactNode, Ref } from "react";
import { cn } from "@/lib/cn";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";

const DEFAULT_BACKGROUND =
  'url("/sections/rich-text/diamond.svg") center / 100% 100% no-repeat #fff';

type RichTextProps = WeaverseElementProps & {
  backgroundColor?: string;
  children?: ReactNode;
  ref?: Ref<HTMLElement>;
};

export default function RichText({
  backgroundColor,
  children,
  className,
  ref,
  ...rest
}: RichTextProps) {
  let savedChildren = useItemInstance()?.getSnapShot().children;
  return (
    <section
      {...elementAttributes(rest)}
      ref={ref}
      className={cn(
        "flex w-full min-w-0 flex-col items-center gap-[24px] px-[36px] py-[80px] text-center text-text-inverse",
        className,
      )}
      style={{ background: backgroundColor?.trim() || DEFAULT_BACKGROUND }}
    >
      {Array.isArray(savedChildren) && !savedChildren.length ? null : children}
    </section>
  );
}

export { schema } from "./schema";

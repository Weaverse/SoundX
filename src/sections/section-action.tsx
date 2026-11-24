"use client";

import { useItemInstance } from "@weaverse/hydrogen/next";
import Link from "next/link";
import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/cn";

type SectionActionProps = Pick<
  ButtonProps,
  "children" | "className" | "style" | "variant" | "withBorder" | "fullWidth"
> & {
  href?: string;
  textLink?: boolean;
  showInactive?: boolean;
};

export function SectionAction({
  href,
  textLink,
  showInactive,
  children,
  className,
  ...buttonProps
}: SectionActionProps) {
  let studio = useItemInstance()?.weaverse.isDesignMode;
  let url = href?.trim();

  if (textLink) {
    if (url)
      return (
        <Link href={url} className={className}>
          {children}
        </Link>
      );
    return studio ? <span className={className}>{children}</span> : null;
  }

  if (url) {
    return (
      <Button href={url} className={className} {...buttonProps}>
        {children}
      </Button>
    );
  }

  return studio || showInactive ? (
    <Button
      disabled
      className={cn(className, studio && "disabled:opacity-100")}
      {...buttonProps}
    >
      {children}
    </Button>
  ) : null;
}

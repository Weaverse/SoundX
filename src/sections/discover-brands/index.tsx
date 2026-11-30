"use client";

import { useItemInstance } from "@weaverse/hydrogen/next";
import { Children, isValidElement, type ReactNode, type Ref } from "react";
import { cn } from "@/lib/cn";
import { resolveHeading } from "@/sections/heading-level";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import BrandLogo from "./brand-logo";
import { DISCOVER_BRANDS_HEADING_TYPE } from "./schema";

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

export function DiscoverBrandsHeading({
  content,
  headingLevel,
  textColor,
  className,
  ref,
  ...rest
}: WeaverseElementProps & {
  content?: string;
  headingLevel?: string;
  textColor?: string;
  ref?: Ref<HTMLHeadingElement>;
}) {
  let { tag: Heading, typography } = resolveHeading(
    headingLevel,
    "h2",
    "text-heading-h6",
  );
  return content ? (
    <Heading
      {...elementAttributes(rest)}
      ref={ref}
      className={cn(
        "m-0 text-center font-heading",
        typography,
        "text-[#757575] [font-optical-sizing:none]",
        className,
      )}
      style={{ color: textColor }}
    >
      {content}
    </Heading>
  ) : null;
}

type DiscoverBrandsProps = WeaverseElementProps & {
  contentWidth?: keyof typeof CONTENT_WIDTH_CLASSES;
  verticalPadding?: keyof typeof VERTICAL_PADDING_CLASSES;
  useContentBlocks?: boolean;
  heading?: string;
  headingLevel?: string;
  children?: ReactNode;
  ref?: Ref<HTMLElement>;
};

export default function DiscoverBrands({
  contentWidth = "design-default",
  verticalPadding = "design-default",
  useContentBlocks = false,
  heading,
  headingLevel,
  children,
  className,
  ref,
  ...rest
}: DiscoverBrandsProps) {
  let instance = useItemInstance();
  let headingBlock: ReactNode;
  let logos: ReactNode[] = [];
  // An authored empty list takes precedence over legacy childIds.
  if (instance?.data.children?.length !== 0) {
    Children.forEach(children, (child) => {
      if (!isValidElement<{ id?: string }>(child)) return;
      if (!instance) {
        if (child.type === BrandLogo) logos.push(child);
        if (child.type === DiscoverBrandsHeading) headingBlock ??= child;
        return;
      }

      let id = child.props.id;
      let type = id && instance.weaverse.itemInstances.get(id)?.data.type;
      // Keep the original SDK nodes so each child resolves its data and identity.
      if (type === "brand-logo") logos.push(child);
      if (type === DISCOVER_BRANDS_HEADING_TYPE) headingBlock ??= child;
    });
  }

  return (
    <section
      {...elementAttributes(rest)}
      ref={ref}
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
        {useContentBlocks === true ? (
          headingBlock
        ) : (
          <DiscoverBrandsHeading
            content={heading}
            headingLevel={headingLevel}
          />
        )}
        {logos.length > 0 && (
          <ul className="m-0 flex w-full max-w-[344px] list-none flex-wrap items-center justify-center gap-x-14 gap-y-8 p-0 md:max-w-[744px] md:gap-y-2.5 min-[80rem]:max-w-[1144px] min-[80rem]:gap-y-8">
            {logos}
          </ul>
        )}
      </div>
    </section>
  );
}

export { schema } from "./schema";

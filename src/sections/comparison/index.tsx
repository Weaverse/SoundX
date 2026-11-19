"use client";

import { useItemInstance } from "@weaverse/hydrogen/next";
import Link from "next/link";
import {
  Children,
  isValidElement,
  type CSSProperties,
  type ReactNode,
  useSyncExternalStore,
} from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { COMPARISON_CONTEXT, type ComparisonRow } from "./context";
import "./comparison.css";

type ComparisonProps = WeaverseElementProps & {
  layout?: "spec-table" | "product-cards";
  sectionHeading?: string;
  sectionLinkLabel?: string;
  sectionLinkUrl?: string;
  eyebrow?: string;
  heading?: string;
  description?: string;
  buttonLabel?: string;
  specsLabel?: string;
  compareLabel?: string;
  loaderData?: { collectionHref?: string } | null;
  children?: ReactNode;
};

export default function Comparison({
  layout = "spec-table",
  sectionHeading,
  sectionLinkLabel,
  sectionLinkUrl,
  eyebrow,
  heading,
  description,
  buttonLabel,
  specsLabel,
  compareLabel = "COMPARE",
  loaderData,
  children,
  className,
  ...rest
}: ComparisonProps) {
  let instance = useItemInstance();
  let data = instance?.data;
  let childrenIds = data?.children?.length
    ? data.children.map((child: { id: string }) => child.id)
    : ((data?.childIds ?? []) as string[]);
  let blocks: NonNullable<ReturnType<typeof useItemInstance>>[] = childrenIds
    .map((id: string) => instance?.weaverse.itemInstances.get(id))
    .filter(Boolean);
  let snapshot = () =>
    JSON.stringify(blocks.map((block) => block.getSnapShot()));
  let serialized = useSyncExternalStore(
    (notify) => {
      let unsubscribe = blocks.map((block) => block.subscribe(notify));
      return () => {
        for (let off of unsubscribe) off();
      };
    },
    snapshot,
    snapshot,
  );
  let items = JSON.parse(serialized) as Array<
    ComparisonRow & { type: string; __hidden?: boolean }
  >;
  let visible = items.filter((item) => !item.__hidden);
  let rows = visible.filter((item) => item.type === "comparison-row");
  let productIds = visible
    .filter((item) => item.type === "comparison-product")
    .map((item) => item.id);
  let cards = layout === "product-cards";
  let href = loaderData?.collectionHref;
  let rowIds = new Set(rows.map((row) => row.id));
  let childNodes = Children.toArray(children);
  let isRow = (child: ReactNode) =>
    isValidElement<{ id?: string }>(child) &&
    !!child.props.id &&
    rowIds.has(child.props.id);
  let tableStyle = {
    "--comparison-products": Math.max(1, productIds.length),
    "--comparison-rows": rows.length,
  } as CSSProperties;
  let specifications = (
    <div
      className="soundx-comparison-cell soundx-comparison-label soundx-comparison-specs"
      style={{ gridColumn: 1, gridRow: cards ? 1 : 2 }}
    >
      {specsLabel}
    </div>
  );
  let productScroller = (
    <section
      className="soundx-comparison-scroll"
      aria-label={sectionHeading || heading}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: Keyboard users must be able to scroll the comparison columns.
      tabIndex={0}
    >
      <div className="soundx-comparison-grid" style={tableStyle}>
        {childNodes.filter((child) => !isRow(child))}
      </div>
    </section>
  );
  let intro = (
    <div className="soundx-comparison-intro">
      {eyebrow && <p className="soundx-comparison-eyebrow">{eyebrow}</p>}
      <div className="flex flex-col gap-4">
        {heading && (
          <h2
            className={cn(
              "font-heading wrap-break-word",
              cards ? "text-heading-h4" : "text-[36px]/[1.15] font-bold",
            )}
          >
            {heading}
          </h2>
        )}
        {description && (
          <p className="font-sans text-ui-base text-[#656565]">{description}</p>
        )}
      </div>
      {buttonLabel &&
        (href ? (
          <Button href={href} fullWidth={cards}>
            {buttonLabel}
          </Button>
        ) : (
          <Button disabled fullWidth={cards}>
            {buttonLabel}
          </Button>
        ))}
    </div>
  );

  return (
    <section
      {...elementAttributes(rest)}
      data-comparison-layout={layout}
      className={cn("soundx-comparison py-20", className)}
    >
      {!cards && (sectionHeading || (sectionLinkLabel && sectionLinkUrl)) && (
        <header className="soundx-comparison-heading">
          {sectionHeading && (
            <h2 className="font-heading text-heading-h4">{sectionHeading}</h2>
          )}
          {sectionLinkLabel && sectionLinkUrl && (
            <Link
              href={sectionLinkUrl}
              className="hidden font-sans text-ui-base-medium md:block"
            >
              {sectionLinkLabel}
            </Link>
          )}
        </header>
      )}
      <div className="soundx-comparison-container">
        {intro}
        <COMPARISON_CONTEXT.Provider value={{ rows, productIds, cards }}>
          <div className="soundx-comparison-table" style={tableStyle}>
            {!cards && (
              <div
                className="soundx-comparison-cell soundx-comparison-label soundx-comparison-specs"
                style={{ gridColumn: 1, gridRow: 1 }}
              >
                {compareLabel}
              </div>
            )}
            {specifications}
            {childNodes.filter(isRow)}
            {productScroller}
          </div>
        </COMPARISON_CONTEXT.Provider>
      </div>
    </section>
  );
}
export { schema } from "./schema";

"use client";

import { useItemInstance } from "@weaverse/hydrogen/next";
import {
  Children,
  cloneElement,
  isValidElement,
  type CSSProperties,
  type ReactNode,
  type Ref,
  useSyncExternalStore,
} from "react";
import { cn } from "@/lib/cn";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import {
  ComparisonIntro,
  ComparisonSectionHeading,
  type IntroContent,
  type SectionHeadingContent,
} from "./blocks";
import { COMPARISON_CONTEXT, type ComparisonRow } from "./context";
import {
  COMPARISON_BLOCK_TYPES,
  COMPARISON_INTRO_DEFAULTS,
  type ComparisonLayout,
  legacyComparisonProductSchema,
  legacyComparisonRowSchema,
} from "./schema";
import "./comparison.css";

type ComparisonProps = WeaverseElementProps &
  SectionHeadingContent &
  IntroContent & {
    layout?: ComparisonLayout;
    useContentBlocks?: boolean;
    sectionHeadingLevel?: string;
    introHeadingLevel?: string;
    specsLabel?: string;
    compareLabel?: string;
    specificationLabelColor?: string | null;
    specificationValueColor?: string | null;
    loaderData?: { collectionHref?: string } | null;
    children?: ReactNode;
    ref?: Ref<HTMLElement>;
  };

type ComparisonBlock = ComparisonRow & {
  type: string;
  __hidden?: boolean;
  sectionHeading?: string;
  heading?: string | null;
};

export default function Comparison({
  layout = "spec-table",
  useContentBlocks,
  sectionHeading,
  sectionHeadingLevel,
  sectionLinkLabel,
  sectionLinkUrl,
  eyebrow,
  heading,
  introHeadingLevel,
  description,
  buttonLabel,
  specsLabel,
  compareLabel = "COMPARE",
  specificationLabelColor,
  specificationValueColor,
  loaderData,
  children,
  className,
  ref,
  ...rest
}: ComparisonProps) {
  let instance = useItemInstance();
  let data = instance?.data;
  let childrenIds: string[] =
    data?.children?.map((child: { id: string }) => child.id) ??
    ((data?.childIds ?? []) as string[]);
  let blocks = childrenIds
    .map((id) => instance?.weaverse.itemInstances.get(id))
    .filter((block) => block !== undefined);
  let snapshot = () =>
    JSON.stringify(
      blocks.map((block) => {
        let {
          id,
          type,
          __hidden,
          label,
          source,
          namespace,
          key,
          sectionHeading,
          heading,
        } = block.getSnapShot();
        return {
          id,
          type,
          __hidden,
          label,
          source,
          namespace,
          key,
          sectionHeading,
          heading,
        };
      }),
    );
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
  let items = JSON.parse(serialized) as ComparisonBlock[];
  let visible = items.filter((item) => !item.__hidden);
  let rows = visible.filter(
    (item) =>
      item.type === COMPARISON_BLOCK_TYPES.row ||
      item.type === legacyComparisonRowSchema.type,
  );
  let productIds = visible
    .filter(
      (item) =>
        item.type === COMPARISON_BLOCK_TYPES.product ||
        item.type === legacyComparisonProductSchema.type,
    )
    .map((item) => item.id);
  let headingBlock = visible.find(
    ({ type }) => type === COMPARISON_BLOCK_TYPES.heading,
  );
  let introBlock = visible.find(
    ({ type }) => type === COMPARISON_BLOCK_TYPES.intro,
  );
  let usesBlocks = useContentBlocks === true;
  let cards = layout === "product-cards";
  let childNodes = new Map<string, ReactNode>();
  for (let child of Children.toArray(children)) {
    if (isValidElement<{ id?: string }>(child) && child.props.id) {
      childNodes.set(
        child.props.id,
        cloneElement(child, { key: child.props.id }),
      );
    }
  }
  let scrollLabel = usesBlocks
    ? (!cards && headingBlock?.sectionHeading) ||
      (introBlock &&
        (introBlock.heading ?? COMPARISON_INTRO_DEFAULTS[layout].heading))
    : (!cards && sectionHeading) || heading;
  let tableStyle = {
    "--comparison-products": Math.max(1, productIds.length),
    "--comparison-rows": rows.length,
  } as CSSProperties;
  let specifications = (
    <div
      aria-hidden={cards || undefined}
      className="soundx-comparison-cell soundx-comparison-label soundx-comparison-specs"
      style={{ gridColumn: 1, gridRow: cards ? 1 : 2 }}
    >
      {cards ? null : specsLabel}
    </div>
  );
  let productScroller = (
    <section
      className="soundx-comparison-scroll"
      aria-label={scrollLabel || undefined}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: Keyboard users must be able to scroll the comparison columns.
      tabIndex={0}
    >
      <div className="soundx-comparison-grid">
        {productIds.map((id) => childNodes.get(id))}
      </div>
    </section>
  );
  let colorStyle = {
    "--soundx-comparison-label-color":
      specificationLabelColor?.trim() || undefined,
    "--soundx-comparison-value-color":
      specificationValueColor?.trim() || undefined,
  } as CSSProperties;

  return (
    <section
      {...elementAttributes(rest)}
      ref={ref}
      data-comparison-layout={layout}
      className={cn("soundx-comparison py-20", className)}
      style={colorStyle}
    >
      {!cards &&
        (usesBlocks
          ? headingBlock && childNodes.get(headingBlock.id)
          : (sectionHeading || sectionLinkLabel) && (
              <ComparisonSectionHeading
                sectionHeading={sectionHeading}
                headingLevel={sectionHeadingLevel}
                sectionLinkLabel={sectionLinkLabel}
                sectionLinkUrl={sectionLinkUrl}
              />
            ))}
      <COMPARISON_CONTEXT.Provider
        value={{
          rows,
          productIds,
          cards,
          collectionHref: loaderData?.collectionHref,
        }}
      >
        <div className="soundx-comparison-container">
          {usesBlocks ? (
            introBlock && childNodes.get(introBlock.id)
          ) : (
            <ComparisonIntro
              eyebrow={eyebrow}
              heading={heading}
              headingLevel={introHeadingLevel}
              description={description}
              buttonLabel={buttonLabel}
              useDesignDefaults={false}
            />
          )}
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
            {rows.map(({ id }) => childNodes.get(id))}
            {productScroller}
          </div>
        </div>
      </COMPARISON_CONTEXT.Provider>
    </section>
  );
}
export { schema } from "./schema";

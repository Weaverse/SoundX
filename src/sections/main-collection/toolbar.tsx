import { useTranslation } from "@weaverse/hydrogen/next";
import { type Ref, Suspense, use, useContext } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";

import {
  COLLECTION_GRID_VISIBLE_CONTEXT,
  MAIN_COLLECTION_CONTEXT,
} from "./data-context";
import { CollectionFilterControls } from "./filters";
import { SortMenu } from "./sort-menu";

function ProductCount({
  count,
  total,
  capped,
}: {
  count: number;
  total?: number;
  capped?: boolean;
}) {
  let { t } = useTranslation();
  if (capped && total !== undefined)
    return t("search.cappedProductCount", { count, total });
  return total === undefined || total < count
    ? t(
        count === 1
          ? "mainCollection.oneProduct"
          : "mainCollection.productCount",
        { count },
      )
    : t("mainCollection.exactProductCount", { count, total });
}

function ExactProductCount({
  count,
  total,
}: {
  count: number;
  total: Promise<number | undefined>;
}) {
  return <ProductCount count={count} total={use(total)} />;
}

export default function Toolbar({
  className,
  ref,
  ...rest
}: WeaverseElementProps & { ref?: Ref<HTMLDivElement> }) {
  let { t } = useTranslation();
  let data = useContext(MAIN_COLLECTION_CONTEXT);
  let gridVisible = useContext(COLLECTION_GRID_VISIBLE_CONTEXT);
  let count =
    data?.status === "ready" && gridVisible ? data.products.length : undefined;
  let filters = data?.filters;
  let total = data?.status === "ready" ? data.totalCount : undefined;
  let sourceHref = data?.status === "ready" ? data.sourceHref : undefined;
  let filterLabel = (
    <>
      <span className="truncate">{t("mainCollection.filter")}</span>
      <svg
        aria-hidden="true"
        focusable="false"
        className="order-first shrink-0"
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      >
        <path d="M3 5h6m4 0h4M3 10h2m4 0h8M3 15h8m4 0h2M9 3v4m-4 1v4m6 1v4" />
      </svg>
    </>
  );

  return (
    <div
      {...elementAttributes(rest)}
      ref={ref}
      className={cn("soundx-main-collection__toolbar", className)}
    >
      {filters && (filters.groups.length > 0 || filters.chips.length > 0) ? (
        <CollectionFilterControls filters={filters} sourceHref={sourceHref}>
          {filterLabel}
        </CollectionFilterControls>
      ) : (
        <Button
          disabled
          fullWidth
          variant="secondary"
          withBorder={false}
          className="soundx-main-collection__filter h-12 min-w-0 bg-background! text-text-main! disabled:opacity-100"
        >
          {filterLabel}
        </Button>
      )}
      {count !== undefined && (
        <span
          className="sr-only text-ui-base-medium text-text-main md:not-sr-only"
          aria-live="polite"
          data-product-count=""
        >
          {total !== undefined && typeof total !== "number" ? (
            <Suspense
              key={sourceHref}
              fallback={<ProductCount count={count} />}
            >
              <ExactProductCount count={count} total={total} />
            </Suspense>
          ) : (
            <ProductCount
              count={count}
              total={total}
              capped={data?.status === "ready" && data.countCapped}
            />
          )}
        </span>
      )}
      <SortMenu
        options={data?.status === "ready" ? data.sortOptions : undefined}
        sourceHref={sourceHref}
      />
    </div>
  );
}

export { toolbarSchema as schema } from "./schema";

"use client";

import { useThemeSettings, useTranslation } from "@weaverse/hydrogen/next";
import { useRouter } from "next/navigation";
import { type FormEvent, useEffect, useRef, useTransition } from "react";
import { HomeLink } from "@/components/home-link";
import { Icon } from "@/components/icon";
import { Input } from "@/components/ui/input";
import { SearchSpinner } from "@/components/ui/search-spinner";
import { cn } from "@/lib/cn";
import {
  COLLECTION_GRID_VISIBLE_CONTEXT,
  MAIN_COLLECTION_CONTEXT,
  type MainCollectionData,
} from "@/sections/main-collection/data-context";
import { MainCollectionPagination } from "@/sections/main-collection/pagination";
import ProductGrid from "@/sections/main-collection/product-grid";
import Toolbar from "@/sections/main-collection/toolbar";

export function SearchResults({
  term,
  data,
  formParams,
  state,
}: {
  term: string;
  data: MainCollectionData | undefined;
  state: "initial" | "no-results" | "listing";
  formParams: [string, string][];
}) {
  let { t } = useTranslation();
  let { searchResultsHeadingAlignment: alignment } = useThemeSettings<{
    searchResultsHeadingAlignment?: string;
  }>();
  let router = useRouter();
  let [pending, startTransition] = useTransition();
  let input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (input.current) input.current.value = state === "listing" ? term : "";
  }, [state, term]);

  function navigate(href: string) {
    startTransition(() => router.push(href, { scroll: false }));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending && state !== "listing") return;

    let query = new URLSearchParams();
    for (let [name, value] of new FormData(event.currentTarget)) {
      if (typeof value === "string") query.append(name, value);
    }
    navigate(`/search?${query}`);
  }

  let count =
    data?.status === "ready" && typeof data.totalCount === "number"
      ? data.totalCount
      : undefined;
  let showListing = state === "listing" && data;
  let heading = !showListing
    ? t("search.title")
    : count === undefined
      ? t("search.resultsFor", { term })
      : showListing.status === "ready" && showListing.countCapped
        ? t("search.cappedResultsFor", { count, term })
        : t(count === 1 ? "search.oneResultFor" : "search.countResultsFor", {
            count,
            term,
          });

  return (
    <>
      <header
        className="soundx-search-header text-text-main"
        data-state={state}
      >
        <div className="soundx-search-header__content">
          <nav
            aria-label={t("search.breadcrumbLabel")}
            className="flex h-[21px] items-center gap-2 text-sm lg:hidden"
          >
            <HomeLink
              href="/"
              className={cn(
                "hover:underline",
                !showListing && "text-text-muted",
              )}
            >
              {t("search.home")}
            </HomeLink>
            <Icon
              name="chevron-up"
              size={12}
              className="rotate-90"
              aria-hidden="true"
            />
            <span
              aria-current="page"
              className={
                showListing ? "text-text-subtle" : "font-medium text-text-muted"
              }
            >
              {t(showListing ? "search.resultsTitle" : "search.title")}
            </span>
          </nav>
          <h1
            className="soundx-search-heading font-sans text-heading-h4 lg:text-heading-h3"
            data-alignment={
              data?.status === "ready" &&
              data.products.length > 0 &&
              (alignment === "left" ||
                alignment === "right" ||
                alignment === "center")
                ? alignment
                : undefined
            }
          >
            {heading}
          </h1>
          <search
            className={cn(
              "relative mx-auto w-full max-w-[600px]",
              showListing && "hidden lg:block",
            )}
          >
            <form action="/search" method="get" onSubmit={submit}>
              <label htmlFor="search-query" className="sr-only">
                {t("search.inputLabel")}
              </label>
              {formParams.map(([name, value], index) => (
                <input
                  key={
                    // biome-ignore lint/suspicious/noArrayIndexKey: Preserve identical repeated query parameters in native GETs.
                    `${name}-${index}`
                  }
                  type="hidden"
                  name={name}
                  value={value}
                />
              ))}
              <Input
                ref={input}
                id="search-query"
                name="q"
                variant="search"
                defaultValue={state === "listing" ? term : ""}
                placeholder={t("search.placeholder")}
                className={cn("h-[49px]", !showListing && "pt-[15px]")}
                endIcon={null}
                endAction={{
                  type: "submit",
                  label: t("search.title"),
                  icon: <Icon name="search" />,
                }}
              />
            </form>
            {!showListing && (
              <div
                role="status"
                className="absolute inset-x-0 top-full flex h-6 items-center gap-2 font-sans text-ui-base"
                data-search-opening
              >
                {pending && (
                  <>
                    <SearchSpinner />
                    {t("search.openingResults")}
                  </>
                )}
              </div>
            )}
          </search>
          {state === "no-results" && (
            <div role="status" className="grid gap-4 text-center">
              <h2 className="wrap-anywhere text-heading-h5">
                {t("search.noResultsFor", { term })}
              </h2>
              <p className="text-sm/[21px] text-text-muted">
                {t("search.noResultsHint")}
              </p>
            </div>
          )}
        </div>
        {state === "initial" && (
          <p className="soundx-search-header__hint text-sm/[21px] text-text-muted">
            {t("search.hint")}
          </p>
        )}
      </header>
      {showListing && (
        <MAIN_COLLECTION_CONTEXT.Provider value={showListing}>
          <MainCollectionPagination
            navigate={navigate}
            navigationPending={pending}
          >
            <div className="soundx-search-listing soundx-main-collection">
              <div className="soundx-main-collection__frame">
                <COLLECTION_GRID_VISIBLE_CONTEXT.Provider value>
                  <Toolbar />
                  <div
                    role="status"
                    className="flex h-8 items-center gap-2 font-sans text-ui-base text-text-main"
                    data-search-updating
                  >
                    {pending && (
                      <>
                        <SearchSpinner />
                        {t("search.updatingResults")}
                      </>
                    )}
                  </div>
                  <div aria-busy={pending || undefined}>
                    <ProductGrid
                      emptyState={t("search.noProductsFor", { term })}
                    />
                  </div>
                </COLLECTION_GRID_VISIBLE_CONTEXT.Provider>
              </div>
            </div>
          </MainCollectionPagination>
        </MAIN_COLLECTION_CONTEXT.Provider>
      )}
    </>
  );
}

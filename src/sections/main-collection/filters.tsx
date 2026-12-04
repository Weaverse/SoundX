"use client";

import { useTranslation } from "@weaverse/hydrogen/next";
import { useRouter } from "next/navigation";
import {
  type FormEvent,
  type MouseEvent,
  type ReactNode,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  useTransition,
} from "react";

import { Icon } from "@/components/icon";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import type { CollectionFilters } from "@/lib/storefront/collection-filters";

import { PAGINATION_CONTEXT } from "./pagination";

const VISIBLE_OPTIONS = 5;
const SUBSCRIBE_TO_HYDRATION = () => () => {};

// Section Preview can replace the toolbar after a filter navigation.
let restoreFilterFocusAt: string | undefined;

export function CollectionFilterControls({
  filters,
  sourceHref,
  children,
}: {
  filters: CollectionFilters;
  sourceHref?: string;
  children: ReactNode;
}) {
  let { t } = useTranslation();
  let router = useRouter();
  let pagination = useContext(PAGINATION_CONTEXT);
  let [pending, startTransition] = useTransition();
  let hydrated = useSyncExternalStore(
    SUBSCRIBE_TO_HYDRATION,
    () => true,
    () => false,
  );
  let [drawerSession, setDrawerSession] = useState(0);
  let [closingFilters, setClosingFilters] = useState<CollectionFilters>();
  let dialogRef = useRef<HTMLDialogElement>(null);
  let triggerRef = useRef<HTMLButtonElement>(null);
  let closeRef = useRef<HTMLButtonElement>(null);
  let backdropPress = useRef(false);
  let dialogId = useId();
  let titleId = useId();

  useEffect(() => {
    if (!hydrated || !sourceHref || restoreFilterFocusAt !== sourceHref) return;
    let frame = requestAnimationFrame(() => {
      if (restoreFilterFocusAt !== sourceHref) return;
      restoreFilterFocusAt = undefined;
      if (document.activeElement === document.body) {
        triggerRef.current?.focus({ preventScroll: true });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [hydrated, sourceHref]);

  function openDrawer() {
    let dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    setDrawerSession((session) => session + 1);
    setClosingFilters(undefined);
    dialog.inert = false;
    dialog.showModal();
    closeRef.current?.focus();
  }

  function closeDrawer() {
    let dialog = dialogRef.current;
    if (!dialog?.open) return;
    setClosingFilters(filters);
    dialog.close();
    dialog.inert = true;
    triggerRef.current?.focus({ preventScroll: true });
  }

  function navigate(href: string) {
    pagination?.cancel();
    closeDrawer();
    restoreFilterFocusAt =
      href !== sourceHref && document.activeElement === triggerRef.current
        ? href
        : undefined;
    if (pagination?.navigate) pagination.navigate(href);
    else startTransition(() => router.push(href, { scroll: false }));
  }

  function apply(event: FormEvent<HTMLFormElement>) {
    if (!hydrated) return;
    let params = new URLSearchParams();
    for (let [name, value] of new FormData(event.currentTarget)) {
      if (typeof value === "string") params.append(name, value);
    }
    event.preventDefault();
    navigate(params.size ? `${filters.pathname}?${params}` : filters.pathname);
  }

  function followFilterLink(event: MouseEvent<HTMLAnchorElement>) {
    if (
      !hydrated ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      event.shiftKey
    ) {
      return;
    }
    event.preventDefault();
    navigate(event.currentTarget.pathname + event.currentTarget.search);
  }

  let drawerFilters = closingFilters ?? filters;
  let hasSelection = filters.chips.length > 0;

  return (
    <>
      {hydrated ? (
        <>
          <Button
            ref={triggerRef}
            fullWidth
            variant="secondary"
            withBorder={false}
            aria-haspopup="dialog"
            aria-controls={dialogId}
            className="soundx-main-collection__filter h-12 min-w-0 bg-background! text-text-main!"
            onClick={openDrawer}
          >
            {children}
          </Button>
          {/* biome-ignore lint/a11y/useKeyWithClickEvents: Escape (onCancel) and the Close button dismiss the dialog from the keyboard. */}
          <dialog
            ref={dialogRef}
            id={dialogId}
            aria-labelledby={titleId}
            className="soundx-main-collection__filter-drawer"
            onCancel={(event) => {
              event.preventDefault();
              closeDrawer();
            }}
            onPointerDown={(event) => {
              backdropPress.current = event.target === event.currentTarget;
            }}
            onPointerUp={(event) => {
              backdropPress.current &&= event.target === event.currentTarget;
            }}
            onClick={(event) => {
              if (
                backdropPress.current &&
                event.target === event.currentTarget
              ) {
                closeDrawer();
              }
              backdropPress.current = false;
            }}
          >
            <div className="flex h-full flex-col">
              <header className="flex h-[58px] shrink-0 items-center justify-between gap-4 px-6 pt-2">
                <h2 id={titleId} className="font-medium text-xl leading-normal">
                  {t("mainCollection.filter")}
                </h2>
                <button
                  ref={closeRef}
                  type="button"
                  aria-label={t("mainCollection.closeFilters")}
                  className="grid size-10 cursor-pointer place-items-center rounded-button focus-visible:outline-2"
                  onClick={closeDrawer}
                >
                  <Icon name="x" strokeWidth={1.5} />
                </button>
              </header>
              <div
                key={drawerSession}
                className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-4"
              >
                <ActiveFilters
                  filters={drawerFilters}
                  onClick={followFilterLink}
                  inDrawer
                />
                {drawerFilters.groups.length > 0 && (
                  <FilterForm
                    key={drawerFilters.formKey}
                    filters={drawerFilters}
                    onSubmit={apply}
                  />
                )}
              </div>
            </div>
          </dialog>
        </>
      ) : (
        <details className="soundx-main-collection__filter-disclosure">
          <summary className="flex h-12 cursor-pointer list-none items-center justify-center gap-2 rounded-button bg-background px-3 text-ui-base-medium text-text-main focus-visible:outline-2 [&::-webkit-details-marker]:hidden">
            {children}
          </summary>
          {filters.groups.length > 0 ? (
            <FilterForm
              key={filters.formKey}
              filters={filters}
              onSubmit={apply}
            />
          ) : (
            <ActiveFilters
              filters={filters}
              onClick={followFilterLink}
              inDrawer
            />
          )}
        </details>
      )}
      {hasSelection && (
        <ActiveFilters filters={filters} onClick={followFilterLink} />
      )}
      <span
        role="status"
        className={pending ? "col-span-full text-ui-base" : "sr-only"}
      >
        {pending ? t("mainCollection.loadingFilters") : ""}
      </span>
    </>
  );
}

function FilterForm({
  filters,
  onSubmit,
}: {
  filters: CollectionFilters;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  let { t } = useTranslation();
  return (
    <form
      action={filters.pathname}
      method="get"
      autoComplete="off"
      className="soundx-main-collection__filter-form"
      onSubmit={onSubmit}
    >
      {filters.hidden.map(([name, value], index) => (
        <input
          key={
            // biome-ignore lint/suspicious/noArrayIndexKey: Identical repeated params must be preserved.
            `${name}-${index}`
          }
          type="hidden"
          name={name}
          value={value}
        />
      ))}
      {filters.groups.map((group) => (
        <details
          key={group.id}
          open={group.type === "price" || group.defaultOpen}
          className="group/facet soundx-main-collection__filter-card"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-2 rounded-xs font-medium text-sm uppercase focus-visible:outline-2 [&::-webkit-details-marker]:hidden">
            {group.label}
            <Icon
              name="chevron-up"
              size={14}
              className="soundx-main-collection__facet-chevron rotate-90 group-open/facet:rotate-180"
            />
          </summary>
          <div className="pt-8">
            <fieldset className="min-w-0">
              <legend className="sr-only">{group.label}</legend>
              {group.type === "price" ? (
                <div className="grid gap-3">
                  {group.highestPrice !== undefined && (
                    <p className="text-ui-base">
                      {t("mainCollection.highestPrice", {
                        price: group.highestPrice,
                      })}
                    </p>
                  )}
                  <div className="grid grid-cols-2 gap-6">
                    {group.bounds.map(({ name, bound, value }) => (
                      <label key={name} className="min-w-0">
                        <span className="sr-only">
                          {t(
                            bound === "min"
                              ? "mainCollection.minPrice"
                              : "mainCollection.maxPrice",
                            { currency: group.currencyCode },
                          )}
                        </span>
                        <span className="flex items-center gap-1">
                          <span aria-hidden="true">{group.symbol}</span>
                          <input
                            type="number"
                            min="0"
                            step="any"
                            inputMode="decimal"
                            name={name}
                            defaultValue={value}
                            placeholder={t(
                              bound === "min"
                                ? "mainCollection.priceFrom"
                                : "mainCollection.priceTo",
                            )}
                            className="h-[45px] w-full min-w-0 appearance-none rounded-md border-2 border-border-subtle bg-background px-3 focus:border-border-primary focus:inset-ring-1 focus:inset-ring-border-primary focus:outline-none motion-safe:transition-[border-color,box-shadow] motion-safe:duration-150 motion-safe:ease-out [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                          />
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              ) : (
                <FilterChoices group={group} />
              )}
            </fieldset>
          </div>
        </details>
      ))}
      <Button type="submit" size="sm" className="mx-4">
        {t("mainCollection.applyFilters")}
      </Button>
    </form>
  );
}

function FilterChoices({
  group,
}: {
  group: Extract<CollectionFilters["groups"][number], { type: "choices" }>;
}) {
  let { t } = useTranslation();
  let extraId = useId();
  let extraCount = group.options
    .slice(VISIBLE_OPTIONS)
    .filter(({ checked }) => !checked).length;

  return (
    <div className="soundx-main-collection__filter-choices grid gap-5">
      <div id={extraId} className="grid gap-5">
        {group.singleName && (
          <Checkbox
            type="radio"
            animated
            name={group.singleName}
            value=""
            defaultChecked={!group.options.some(({ checked }) => checked)}
            label={t("mainCollection.anyFilterValue")}
          />
        )}
        {group.options.map(
          ({ id, name, value, label, count, checked }, index) => (
            <Checkbox
              key={id}
              type={group.singleName ? "radio" : "checkbox"}
              animated
              name={name}
              value={value}
              defaultChecked={checked}
              label={count == null ? label : `${label} (${count})`}
              className={
                index >= VISIBLE_OPTIONS
                  ? "soundx-main-collection__extra-choice"
                  : undefined
              }
            />
          ),
        )}
      </div>
      {group.options.length > VISIBLE_OPTIONS && (
        <details className="group/more soundx-main-collection__more-choices">
          <summary
            aria-controls={extraId}
            className="w-fit cursor-pointer list-none rounded-xs text-ui-base underline focus-visible:outline-2 [&::-webkit-details-marker]:hidden"
          >
            <span className="group-open/more:hidden">
              {t("mainCollection.showMoreFilters", { count: extraCount })}
            </span>
            <span className="hidden group-open/more:inline">
              {t("mainCollection.showFewerFilters")}
            </span>
          </summary>
        </details>
      )}
    </div>
  );
}

function ActiveFilters({
  filters,
  onClick,
  inDrawer = false,
}: {
  filters: CollectionFilters;
  onClick: (event: MouseEvent<HTMLAnchorElement>) => void;
  inDrawer?: boolean;
}) {
  let { t } = useTranslation();
  if (!filters.chips.length) return null;

  return (
    <div
      className={
        inDrawer
          ? "soundx-main-collection__filter-card mt-4 grid gap-6"
          : "col-span-full flex flex-wrap items-center gap-2"
      }
    >
      <div className="flex items-center justify-between gap-4">
        {inDrawer && (
          <p className="font-medium text-ui-base">
            {t("mainCollection.filterBy")}
          </p>
        )}
        <a
          className="rounded-xs py-1 font-semibold text-xs text-text-main focus-visible:outline-2"
          href={filters.clearHref}
          onClick={onClick}
        >
          {t("mainCollection.clearFilters")}
        </a>
      </div>
      <ul className="flex flex-wrap items-center gap-2.5">
        {filters.chips.map(({ label, href }) => (
          <li key={href}>
            <a
              className="inline-flex min-h-10 items-center gap-2 rounded-md bg-background px-3 text-xs focus-visible:outline-2"
              href={href}
              aria-label={t("mainCollection.removeFilter", { value: label })}
              onClick={onClick}
            >
              {label} <Icon name="x" size={14} strokeWidth={1.5} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

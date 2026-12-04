"use client";

import {
  createContext,
  type MouseEvent,
  type ReactNode,
  useCallback,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { searchBrowseParams } from "@/lib/storefront/search-browse-url";

import {
  type ListingSlice,
  MAIN_COLLECTION_CONTEXT,
  type MainCollectionData,
} from "./data-context";

type Snapshot = {
  href: string;
  slice: ListingSlice;
  sourceHref: string;
  scopeKey?: string;
};

type AppendMotion = {
  snapshot: Snapshot;
  delays: Map<string, number>;
  firstId: string | undefined;
  trigger: HTMLAnchorElement;
};

// Entry tokens live in history. Product data only lives in this document.
const HISTORY_SNAPSHOTS = new Map<string, Snapshot>();

export const PAGINATION_CONTEXT = createContext<{
  resultKey: string;
  isStoredEntry: () => boolean;
  loading: boolean;
  error: boolean;
  motion: AppendMotion | undefined;
  append: (event: MouseEvent<HTMLAnchorElement>) => void;
  cancel: () => void;
  navigate?: (href: string) => void;
} | null>(null);

function currentHref() {
  return window.location.pathname + window.location.search;
}

function canonicalHref(href: string) {
  let url = new URL(href, window.location.origin);
  let params =
    url.pathname === "/search"
      ? searchBrowseParams(url.searchParams)
      : url.searchParams;
  params.sort();
  return params.size ? `${url.pathname}?${params}` : url.pathname;
}

function browseHref(href: string) {
  let url = new URL(canonicalHref(href), window.location.origin);
  url.searchParams.delete("after");
  url.searchParams.delete("before");
  return url.pathname + url.search;
}

// Route commits may also change cursors or unrelated query parameters.
function resultKeyFor(sourceHref: string, scopeKey?: string) {
  let url = new URL(sourceHref, "https://soundx.invalid");
  for (let name of new Set(url.searchParams.keys())) {
    if (
      name !== "sort_by" &&
      !(scopeKey && name === "q") &&
      !name.startsWith("filter.")
    ) {
      url.searchParams.delete(name);
    }
  }
  url.searchParams.sort();
  return (scopeKey ?? "") + url.pathname + url.search;
}

function isStoredEntry() {
  return readSnapshot() !== undefined;
}

function entryToken() {
  return crypto.getRandomValues(new Uint32Array(4)).join("-");
}

function readSnapshot() {
  let token = window.history.state?.soundxCollectionEntry;
  let snapshot = HISTORY_SNAPSHOTS.get(token);
  return snapshot?.href === currentHref() ? snapshot : undefined;
}

function ordinaryActivation(event: MouseEvent | globalThis.MouseEvent) {
  return (
    !event.defaultPrevented &&
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.altKey &&
    !event.shiftKey
  );
}

export function MainCollectionPagination({
  children,
  navigate,
  navigationPending,
}: {
  children: ReactNode;
  navigate?: (href: string) => void;
  navigationPending?: boolean;
}) {
  let data = useContext(MAIN_COLLECTION_CONTEXT);
  if (data?.status !== "ready") return children;
  return (
    <ListingPagination
      data={data}
      navigate={navigate}
      navigationPending={navigationPending}
    >
      {children}
    </ListingPagination>
  );
}

function ListingPagination({
  children,
  data,
  navigate,
  navigationPending,
}: {
  children: ReactNode;
  data: Extract<MainCollectionData, { status: "ready" }>;
  navigate?: (href: string) => void;
  navigationPending?: boolean;
}) {
  let { sourceHref, scopeKey } = data;
  let [savedSnapshot, setSnapshot] = useState<Snapshot>();
  let [appendMotion, setAppendMotion] = useState<AppendMotion>();
  let [requestState, setRequestState] = useState<"idle" | "loading" | "error">(
    "idle",
  );
  let pending = useRef<AbortController | null>(null);
  // Keep the toolbar mounted across server commits and discard the old slice.
  let snapshot =
    savedSnapshot?.sourceHref === sourceHref &&
    savedSnapshot.scopeKey === scopeKey
      ? savedSnapshot
      : undefined;
  let slice = snapshot?.slice ?? data;

  let cancel = useCallback(() => {
    pending.current?.abort();
    pending.current = null;
    setRequestState("idle");
  }, []);

  useLayoutEffect(() => {
    function restore() {
      cancel();
      setAppendMotion(undefined);
      let saved = readSnapshot();
      let matchesSource = browseHref(currentHref()) === browseHref(sourceHref);
      // Next may restore the server tree that existed before a native push.
      // If its history entry outlived our snapshot, reload its actual slice.
      if (
        matchesSource &&
        !saved &&
        window.history.state?.soundxCollectionEntry &&
        canonicalHref(currentHref()) !== canonicalHref(sourceHref)
      ) {
        window.location.reload();
        return;
      }
      setSnapshot(
        saved &&
          saved.scopeKey === scopeKey &&
          (browseHref(saved.sourceHref) === browseHref(sourceHref) ||
            (scopeKey && browseHref(saved.href) === browseHref(sourceHref)))
          ? { ...saved, sourceHref }
          : undefined,
      );
    }

    function cancelForLink(event: globalThis.MouseEvent) {
      if (!ordinaryActivation(event) || !(event.target instanceof Element)) {
        return;
      }
      let anchor = event.target.closest("a[href]");
      if (
        anchor instanceof HTMLAnchorElement &&
        (!anchor.target || anchor.target === "_self") &&
        !anchor.hasAttribute("download") &&
        !anchor.hasAttribute("data-load-more") &&
        anchor.origin === window.location.origin &&
        (anchor.pathname !== window.location.pathname ||
          anchor.search !== window.location.search)
      ) {
        cancel();
      }
    }

    function cancelForSubmit(event: Event) {
      if (
        event.target instanceof HTMLFormElement &&
        new URL(event.target.action).pathname === "/search"
      ) {
        cancel();
      }
    }

    restore();
    window.addEventListener("popstate", restore);
    document.addEventListener("click", cancelForLink, true);
    if (scopeKey) document.addEventListener("submit", cancelForSubmit, true);
    return () => {
      pending.current?.abort();
      pending.current = null;
      window.removeEventListener("popstate", restore);
      document.removeEventListener("click", cancelForLink, true);
      document.removeEventListener("submit", cancelForSubmit, true);
    };
  }, [sourceHref, scopeKey, cancel]);

  async function append(event: MouseEvent<HTMLAnchorElement>) {
    if (
      !ordinaryActivation(event) ||
      !slice.nextHref ||
      (event.currentTarget.target && event.currentTarget.target !== "_self") ||
      event.currentTarget.hasAttribute("download")
    )
      return;
    event.preventDefault();
    if (pending.current || navigationPending) return;

    let from = currentHref();
    if (canonicalHref(from) !== canonicalHref(snapshot?.href ?? sourceHref)) {
      return;
    }

    let href = slice.nextHref;
    let trigger = event.currentTarget;
    let controller = new AbortController();
    pending.current = controller;
    setRequestState("loading");

    try {
      let response = await fetch(`/api/main-collection${href}`, {
        signal: controller.signal,
        mode: "same-origin",
      });
      if (!response.ok)
        throw new Error("Could not read the next product slice.");
      let next: ListingSlice = await response.json();
      if (pending.current !== controller) return;
      if (currentHref() !== from) {
        setRequestState("idle");
        return;
      }

      let ids = new Set(slice.products.map(({ id }) => id));
      let appended = next.products.filter(({ id }) => {
        if (ids.has(id)) return false;
        ids.add(id);
        return true;
      });
      let products = [...slice.products, ...appended];
      let saved = {
        href,
        sourceHref,
        scopeKey,
        slice: { products, nextHref: next.nextHref },
      };
      if (!readSnapshot()) {
        let token = entryToken();
        window.history.replaceState({ soundxCollectionEntry: token }, "");
        HISTORY_SNAPSHOTS.set(token, {
          href: from,
          sourceHref,
          scopeKey,
          slice,
        });
      }
      let token = entryToken();
      window.history.pushState({ soundxCollectionEntry: token }, "", href);
      HISTORY_SNAPSHOTS.set(token, saved);
      let delays = new Map(
        appendMotion?.snapshot === snapshot ? appendMotion?.delays : undefined,
      );
      for (let [index, { id }] of appended.entries()) {
        delays.set(id, Math.min(index * 40, 280));
      }
      setAppendMotion({
        snapshot: saved,
        delays,
        firstId: appended[0]?.id,
        trigger,
      });
      setSnapshot(saved);
      setRequestState("idle");
    } catch {
      if (pending.current === controller) {
        setRequestState(currentHref() === from ? "error" : "idle");
      }
    } finally {
      if (pending.current === controller) {
        pending.current = null;
      }
    }
  }

  return (
    <MAIN_COLLECTION_CONTEXT.Provider
      value={snapshot ? { ...data, ...snapshot.slice } : data}
    >
      <PAGINATION_CONTEXT.Provider
        value={{
          resultKey: resultKeyFor(sourceHref, scopeKey),
          isStoredEntry,
          loading: requestState === "loading",
          error: requestState === "error",
          motion:
            appendMotion?.snapshot === snapshot ? appendMotion : undefined,
          append,
          cancel,
          navigate,
        }}
      >
        {children}
      </PAGINATION_CONTEXT.Provider>
    </MAIN_COLLECTION_CONTEXT.Provider>
  );
}

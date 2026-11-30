"use client";

import { useItemInstance } from "@weaverse/hydrogen/next";
import {
  Children,
  isValidElement,
  type ReactNode,
  type Ref,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { cn } from "@/lib/cn";
import {
  SECTION_VERTICAL_PADDING,
  type SectionLayoutProps,
} from "@/sections/section-layout";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { FAQ_CONTEXT } from "./context";
import { FAQ_TYPES } from "./schema";
import "./faq.css";

type ItemInstance = NonNullable<ReturnType<typeof useItemInstance>>;

function useFaqBlocks(instance: ItemInstance | null, children: ReactNode) {
  // React children change when Studio appends to the existing SDK array.
  let store = useMemo(() => {
    let root = instance?.getSnapShot();
    let runtime = instance?.weaverse;
    let links = root?.children as { id: string }[] | undefined;
    // An explicit clear takes precedence over the SDK's legacy ID fallback.
    let ids = Array.isArray(links) ? links.map(({ id }) => id) : root?.childIds;
    let nodes = new Map<string, ReactNode>();
    Children.forEach(children, (node) => {
      if (isValidElement<{ id?: string }>(node) && node.props.id) {
        nodes.set(node.props.id, node);
      }
    });
    let items = [...new Set(ids)].flatMap((id) => {
      if (typeof id !== "string" || !nodes.has(id)) return [];
      let item = runtime?.itemInstances.get(id) as ItemInstance | undefined;
      return item ? [item] : [];
    });
    let snapshots = items.map((item) => item.getSnapShot());

    return {
      nodes,
      subscribe(notify: () => void) {
        let subscriptions = items.map((item) => item.subscribe(notify));
        return () => {
          for (let unsubscribe of subscriptions) unsubscribe();
        };
      },
      getSnapshot() {
        if (
          items.some((item, index) => item.getSnapShot() !== snapshots[index])
        ) {
          snapshots = items.map((item) => item.getSnapShot());
        }
        return snapshots;
      },
    };
  }, [instance, children]);

  return {
    blocks: useSyncExternalStore(
      store.subscribe,
      store.getSnapshot,
      store.getSnapshot,
    ),
    nodes: store.nodes,
  };
}

function hasText(value: unknown) {
  return typeof value === "string" && value.trim().length > 0;
}

export default function Faq({
  children,
  verticalPadding = "design-default",
  className,
  ref,
  ...rest
}: WeaverseElementProps &
  Pick<SectionLayoutProps, "verticalPadding"> & {
    children?: ReactNode;
    ref?: Ref<HTMLElement>;
  }) {
  let instance = useItemInstance();
  let editable = Boolean(
    instance?.weaverse.isDesignMode || instance?.weaverse.isPreviewMode,
  );
  let { blocks, nodes } = useFaqBlocks(instance, children);

  let heading: ReactNode;
  let description: ReactNode;
  let support: ReactNode;
  let rows: { id: string; valid: boolean; node: ReactNode }[] = [];
  let defaultId: string | null = null;

  for (let block of blocks) {
    let node = nodes.get(block.id);
    if (block.__hidden || block.deletedAt || block.deleted) continue;

    switch (block.type) {
      case FAQ_TYPES.heading:
        if (editable || hasText(block.heading)) heading ??= node;
        break;
      case FAQ_TYPES.description:
        if (editable || hasText(block.description)) description ??= node;
        break;
      case FAQ_TYPES.support:
        if (
          editable ||
          (block.showOnStorefront === true &&
            (hasText(block.hours) || hasText(block.responseTime)))
        ) {
          support ??= node;
        }
        break;
      case FAQ_TYPES.item: {
        let valid = hasText(block.question) && hasText(block.answer);
        if (editable || (block.showOnStorefront === true && valid)) {
          rows.push({ id: block.id, valid, node });
          if (valid && block.openByDefault === true) defaultId ??= block.id;
        }
        break;
      }
    }
  }

  let [activeId, setActiveId] = useState(defaultId);
  if (activeId && !rows.some(({ id, valid }) => id === activeId && valid)) {
    setActiveId(null);
    activeId = null;
  }

  let hasIntro = Boolean(heading || description || support);
  if (!editable && !hasIntro && rows.length === 0) return null;

  return (
    <section
      {...elementAttributes(rest)}
      ref={ref}
      className={cn(
        "soundx-faq",
        SECTION_VERTICAL_PADDING[verticalPadding],
        className,
      )}
    >
      <div
        className="soundx-faq-card"
        data-two-columns={hasIntro && rows.length > 0}
      >
        {hasIntro && (
          <div className="soundx-faq-intro">
            {(heading || description) && (
              <div className="soundx-faq-copy">
                {heading}
                {description}
              </div>
            )}
            {support}
          </div>
        )}
        {rows.length > 0 && (
          <FAQ_CONTEXT.Provider
            value={{
              activeId,
              toggle: (id) => {
                if (rows.some((row) => row.id === id && row.valid)) {
                  setActiveId((current) => (current === id ? null : id));
                }
              },
            }}
          >
            <div className="soundx-faq-questions">
              {rows.map(({ node }) => node)}
            </div>
          </FAQ_CONTEXT.Provider>
        )}
      </div>
    </section>
  );
}

export { schema } from "./schema";

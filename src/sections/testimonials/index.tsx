"use client";

import { useItemInstance, useStudioSelection } from "@weaverse/hydrogen/next";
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
import { STATIC_CONTENT } from "@/lib/i18n/static-content";
import {
  SECTION_VERTICAL_PADDING,
  type SectionLayoutProps,
} from "@/sections/section-layout";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { TESTIMONIAL_BLOCK_CONTEXT } from "./blocks";
import {
  resolveActiveTestimonial,
  resolveTestimonial,
  type Testimonial,
} from "./content";
import {
  TESTIMONIAL_DEFAULTS,
  TESTIMONIAL_TYPES,
  type TestimonialsLayout,
} from "./schema";
import { TestimonialsView } from "./view";
import "./testimonials.css";

type TestimonialsProps = WeaverseElementProps &
  Pick<SectionLayoutProps, "verticalPadding"> & {
    children?: ReactNode;
    layout?: TestimonialsLayout;
    ref?: Ref<HTMLElement>;
  };

type ItemInstance = NonNullable<ReturnType<typeof useItemInstance>>;

function useTestimonialBlocks(instance: ItemInstance | null) {
  let root = instance?.getSnapShot();
  let runtime = instance?.weaverse;
  let links = root?.children as { id: string }[] | undefined;
  let legacyIds = root?.childIds as string[] | undefined;
  let store = useMemo(() => {
    // An explicit empty children list overrides the renderer's childIds fallback.
    let ids = Array.isArray(links) ? links.map(({ id }) => id) : legacyIds;
    let items = [...new Set(ids)].flatMap((id) => {
      let item = runtime?.itemInstances.get(id) as ItemInstance | undefined;
      return item ? [item] : [];
    });
    let snapshots = items.map((item) => item.getSnapShot());
    return {
      subscribe(notify: () => void) {
        let subscriptions = items.map((item) => item.subscribe(notify));
        return () => {
          for (let unsubscribe of subscriptions) unsubscribe();
        };
      },
      getSnapshot() {
        let next = items.map((item) => item.getSnapShot());
        if (next.some((data, index) => data !== snapshots[index])) {
          snapshots = next;
        }
        return snapshots;
      },
    };
  }, [runtime, links, legacyIds]);

  return useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getSnapshot,
  );
}

export default function Testimonials({
  children,
  layout = TESTIMONIAL_DEFAULTS.layout,
  verticalPadding = "design-default",
  className,
  ref,
  ...rest
}: TestimonialsProps) {
  let instance = useItemInstance();
  let editable = Boolean(
    instance?.weaverse.isDesignMode || instance?.weaverse.isPreviewMode,
  );
  let { selectedItemId } = useStudioSelection();
  let blocks = useTestimonialBlocks(instance);
  let nodes = new Map<string, ReactNode>();
  Children.forEach(children, (node) => {
    if (isValidElement<{ id?: string }>(node) && node.props.id) {
      nodes.set(node.props.id, node);
    }
  });

  let entries: { entry: Testimonial; node: ReactNode }[] = [];
  let drafts: ReactNode[] = [];
  let heading: ReactNode;
  let previewDefaultId: string | undefined;
  let preferredKey = layout === "split" ? "woman" : "product";
  for (let block of blocks) {
    let node = nodes.get(block.id);
    if (!node || block.__hidden || block.deletedAt || block.deleted) continue;

    if (block.type === TESTIMONIAL_TYPES.heading && !heading) {
      heading = (
        <TESTIMONIAL_BLOCK_CONTEXT.Provider value={{ layout, editable }}>
          {node}
        </TESTIMONIAL_BLOCK_CONTEXT.Provider>
      );
    }
    if (block.type !== TESTIMONIAL_TYPES.item) continue;

    let entry = resolveTestimonial(block, layout, editable);
    let rendered = (
      <TESTIMONIAL_BLOCK_CONTEXT.Provider
        key={block.id}
        value={{ entry, layout, editable }}
      >
        {node}
      </TESTIMONIAL_BLOCK_CONTEXT.Provider>
    );
    if (entry) {
      entries.push({ entry, node: rendered });
      if (editable && block.previewKey === preferredKey) {
        previewDefaultId ??= entry.id;
      }
    } else if (editable) {
      drafts.push(rendered);
    }
  }

  let ids = entries.map(({ entry }) => entry.id);
  // Undefined follows the layout default. Null retains the first-item fallback
  // when an explicitly selected slide was removed and no entries remain.
  let [selectedId, select] = useState<string | null>();
  let [previousSelection, setPreviousSelection] = useState<string | null>(null);
  let currentSelection = editable ? selectedItemId : null;
  let activeId = resolveActiveTestimonial(ids, selectedId, previewDefaultId);
  if (previousSelection !== currentSelection) {
    setPreviousSelection(currentSelection);
    if (currentSelection && ids.includes(currentSelection)) {
      select(currentSelection);
    }
  } else if (selectedId && activeId !== selectedId) {
    select(activeId ?? null);
  } else if (selectedId === null && activeId) {
    select(activeId);
  }

  if (!editable && !entries.length) return null;

  return (
    <section
      {...elementAttributes({
        "aria-label": STATIC_CONTENT.testimonials.label,
        ...rest,
      })}
      className={cn(
        "soundx-testimonials",
        SECTION_VERTICAL_PADDING[verticalPadding],
        className,
      )}
      data-testimonials-layout={layout}
      ref={ref}
    >
      <TestimonialsView
        entries={entries}
        layout={layout}
        activeId={activeId}
        heading={heading}
        drafts={drafts}
        editable={editable}
        select={select}
      />
    </section>
  );
}

export { schema } from "./schema";

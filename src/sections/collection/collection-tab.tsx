"use client";

import { useItemInstance, useStudioSelection } from "@weaverse/hydrogen/next";
import {
  Children,
  createContext,
  isValidElement,
  type KeyboardEvent,
  type ReactNode,
  useContext,
  useId,
  useState,
  useSyncExternalStore,
} from "react";

import { Button } from "@/components/ui/button";
import { STATIC_CONTENT } from "@/lib/i18n/static-content";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { type CollectionData, CollectionProducts } from "./products";

type CollectionTabProps = WeaverseElementProps & {
  label?: string;
  loaderData?: CollectionData | null;
};

type Tab = { id: string; label: string };

export function collectionChildren(
  section: ReturnType<typeof useItemInstance>,
  children: ReactNode,
) {
  return Children.toArray(children).flatMap((node) => {
    if (!isValidElement<{ id?: string }>(node) || !node.props.id) return [];
    let instance = section?.weaverse.itemInstances.get(node.props.id);
    return instance ? [{ node, instance }] : [];
  });
}

const COLLECTION_TABS_CONTEXT = createContext<{
  prefix: string;
  activeId?: string;
  fadeInId?: string;
  badgeLabel?: string;
} | null>(null);

export function CollectionTabs({
  children,
  badgeLabel,
}: {
  children?: ReactNode;
  badgeLabel?: string;
}) {
  let section = useItemInstance();
  let tabChildren = collectionChildren(section, children).filter(
    ({ instance }) => instance.data.type === "collection-tab",
  );
  let { selectedItemId } = useStudioSelection();
  let prefix = useId();
  let [selection, setSelection] = useState<{
    id: string;
    studioId: string | null;
    fadeIn: boolean;
  }>();
  // The renderer supplies SDK item wrappers as children. Subscribe to their
  // stores so authored labels and loader results also update the tab bar.
  let getSnapshot = () =>
    JSON.stringify(
      tabChildren.flatMap(({ instance }) => {
        let data = instance.getSnapShot() as CollectionTabProps & {
          id: string;
          __hidden?: boolean;
        };
        if (data.__hidden) return [];
        return [
          {
            id: data.id,
            label:
              data.label?.trim() ||
              data.loaderData?.title ||
              STATIC_CONTENT.collection.tab,
          },
        ];
      }),
    );
  let serializedTabs = useSyncExternalStore(
    (notify) => {
      let unsubscribers = tabChildren.map(({ instance }) =>
        instance.subscribe(notify),
      );
      return () => {
        for (let unsubscribe of unsubscribers) unsubscribe();
      };
    },
    getSnapshot,
    getSnapshot,
  );
  let tabs = JSON.parse(serializedTabs) as Tab[];
  let preferredId =
    selection?.studioId === selectedItemId ? selection.id : selectedItemId;
  let activeId = tabs.find(({ id }) => id === preferredId)?.id ?? tabs[0]?.id;
  let isDesignMode = section?.weaverse.isDesignMode;
  let fadeInId =
    !isDesignMode &&
    selection?.fadeIn &&
    selection.studioId === selectedItemId &&
    selection.id === activeId
      ? activeId
      : undefined;

  function select(id: string) {
    if (selection?.id === id && selection.studioId === selectedItemId) return;
    setSelection({
      id,
      studioId: selectedItemId,
      fadeIn: !isDesignMode && id !== activeId,
    });
  }

  function handleTabKey(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let nextIndex: number;
    switch (event.key) {
      case "ArrowRight":
        nextIndex = (index + 1) % tabs.length;
        break;
      case "ArrowLeft":
        nextIndex = (index + tabs.length - 1) % tabs.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = tabs.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    let id = tabs[nextIndex].id;
    select(id);
    event.currentTarget.ownerDocument
      .getElementById(`${prefix}-tab-${id}`)
      ?.focus();
  }

  if (!tabs.length) return null;

  return (
    <COLLECTION_TABS_CONTEXT.Provider
      value={{ prefix, activeId, fadeInId, badgeLabel }}
    >
      <div className="flex flex-col gap-10 md:gap-16">
        <div
          role="tablist"
          aria-label={STATIC_CONTENT.collection.tabs}
          className="flex flex-wrap gap-3"
        >
          {tabs.map(({ id, label }, index) => (
            <Button
              key={id}
              id={`${prefix}-tab-${id}`}
              role="tab"
              aria-selected={id === activeId}
              aria-controls={`${prefix}-panel-${id}`}
              tabIndex={id === activeId ? 0 : -1}
              variant={id === activeId ? "primary" : "outlined"}
              className="max-w-full whitespace-normal wrap-break-word"
              onClick={() => select(id)}
              onKeyDown={(event) => handleTabKey(event, index)}
            >
              {label}
            </Button>
          ))}
        </div>
        {tabChildren.map(({ node }) => node)}
      </div>
    </COLLECTION_TABS_CONTEXT.Provider>
  );
}

export default function CollectionTab({
  label: _label,
  loaderData,
  className,
  ...rest
}: CollectionTabProps) {
  let context = useContext(COLLECTION_TABS_CONTEXT);
  let attrs = elementAttributes(rest);
  let id = attrs["data-wv-id"];

  if (!context || !id) return null;

  return (
    <div {...attrs} className={className} hidden={id !== context.activeId}>
      <div
        className="soundx-collection-products"
        id={`${context.prefix}-panel-${id}`}
        role="tabpanel"
        aria-labelledby={`${context.prefix}-tab-${id}`}
        data-fade-in={id === context.fadeInId ? "" : undefined}
      >
        <CollectionProducts data={loaderData} badgeLabel={context.badgeLabel} />
      </div>
    </div>
  );
}

export { collectionTabSchema as schema } from "./schema";

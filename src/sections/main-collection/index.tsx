import { useItemInstance, useParentInstance } from "@weaverse/hydrogen/next";
import { type ReactNode, type Ref, useSyncExternalStore } from "react";

import { cn } from "@/lib/cn";
import { collectionChildren } from "@/sections/collection/collection-tab";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";

import { COLLECTION_GRID_VISIBLE_CONTEXT } from "./data-context";
import { MainCollectionPagination } from "./pagination";
import { LAYOUT_DEFAULTS, PRODUCT_GRID_TYPE, TOOLBAR_TYPE } from "./schema";
import "./main-collection.css";

type MainCollectionProps = WeaverseElementProps & {
  contentWidth?: string;
  verticalPadding?: string;
  children?: ReactNode;
  ref?: Ref<HTMLElement>;
};

export default function MainCollection({
  children,
  className,
  contentWidth = LAYOUT_DEFAULTS.contentWidth,
  verticalPadding = LAYOUT_DEFAULTS.verticalPadding,
  ref,
  ...rest
}: MainCollectionProps) {
  let section = useItemInstance();
  let parent = useParentInstance();
  let isDeleted = () =>
    parent?.data.type === "main" && parent.data.children?.length === 0;
  let deleted = useSyncExternalStore(
    (notify) => parent?.subscribe(notify) ?? (() => {}),
    isDeleted,
    isDeleted,
  );

  // The SDK supplies legacy childIds when children is explicitly empty.
  let blocks = collectionChildren(
    section,
    section?.data.children?.length === 0 ? undefined : children,
  );
  let grid = blocks.find(
    ({ instance }) => instance.data.type === PRODUCT_GRID_TYPE,
  );
  let toolbar = blocks.find(
    ({ instance }) => instance.data.type === TOOLBAR_TYPE,
  );
  let isGridVisible = () => Boolean(grid && !grid.instance.data.__hidden);
  let gridVisible = useSyncExternalStore(
    (notify) => grid?.instance.subscribe(notify) ?? (() => {}),
    isGridVisible,
    isGridVisible,
  );

  if (deleted) return null;

  return (
    <section
      {...elementAttributes(rest)}
      ref={ref}
      className={cn("soundx-main-collection bg-surface-subtle", className)}
      data-content-width={contentWidth}
      data-vertical-padding={verticalPadding}
      data-main-collection=""
    >
      <div className="soundx-main-collection__frame">
        <COLLECTION_GRID_VISIBLE_CONTEXT.Provider value={gridVisible}>
          <MainCollectionPagination>
            {blocks.map((block) =>
              block === toolbar || block === grid ? block.node : null,
            )}
          </MainCollectionPagination>
        </COLLECTION_GRID_VISIBLE_CONTEXT.Provider>
      </div>
    </section>
  );
}

export { schema } from "./schema";

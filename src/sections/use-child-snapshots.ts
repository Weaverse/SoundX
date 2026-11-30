import type { useItemInstance } from "@weaverse/hydrogen/next";
import { useMemo, useSyncExternalStore } from "react";

type ItemInstance = NonNullable<ReturnType<typeof useItemInstance>>;

export function useChildSnapshots(instance: ItemInstance | null) {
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

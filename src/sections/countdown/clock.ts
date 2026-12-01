import { useCallback, useSyncExternalStore } from "react";

function getServerSnapshot() {
  return null;
}

export function useCountdownSeconds(deadline: number | null) {
  let getSnapshot = useCallback(
    () =>
      deadline === null
        ? null
        : Math.max(0, Math.ceil((deadline - Date.now()) / 1000)),
    [deadline],
  );
  let subscribe = useCallback(
    (notify: () => void) => {
      if (deadline === null) return () => {};

      let end = deadline;
      let timeout: number;
      function refresh() {
        window.clearTimeout(timeout);
        notify();
        let remaining = end - Date.now();
        if (remaining > 0) {
          timeout = window.setTimeout(refresh, remaining % 1000 || 1000);
        }
      }

      refresh();
      document.addEventListener("visibilitychange", refresh);
      window.addEventListener("pageshow", refresh);
      return () => {
        window.clearTimeout(timeout);
        document.removeEventListener("visibilitychange", refresh);
        window.removeEventListener("pageshow", refresh);
      };
    },
    [deadline],
  );
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

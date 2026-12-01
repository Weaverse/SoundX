import { createContext } from "react";

export const FAQ_CONTEXT = createContext<{
  activeId: string | null;
  toggle: (id: string) => void;
} | null>(null);

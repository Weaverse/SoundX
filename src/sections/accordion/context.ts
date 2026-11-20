import { createContext } from "react";

export const ACCORDION_CONTEXT = createContext<{
  activeId?: string | null;
  toggle: (id: string) => void;
} | null>(null);

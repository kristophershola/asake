"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";

export type CursorVariant = "default" | "project";

interface CursorContextValue {
  variant: CursorVariant;
  setVariant: (variant: CursorVariant) => void;
}

const CursorContext = createContext<CursorContextValue>({
  variant: "default",
  setVariant: () => {},
});

export function CursorProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [state, setState] = useState<{ pathname: string; variant: CursorVariant }>({
    pathname,
    variant: "default",
  });

  const setVariant = useCallback(
    (nextVariant: CursorVariant) => {
      setState((prev) => {
        if (prev.pathname === pathname && prev.variant === nextVariant) {
          return prev;
        }
        return { pathname, variant: nextVariant };
      });
    },
    [pathname]
  );

  const variant: CursorVariant =
    state.pathname === pathname ? state.variant : "default";

  return (
    <CursorContext.Provider value={{ variant, setVariant }}>
      {children}
    </CursorContext.Provider>
  );
}

export function useCursor() {
  return useContext(CursorContext);
}

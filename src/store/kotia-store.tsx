import React, { createContext, useMemo, useReducer } from "react";
import { INITIAL_KOTIA_STATE } from "@/data/kutahya-seed";
import type { KotiaState } from "@/types/models";
import { kotiaReducer, type KotiaAction } from "./kotia-reducer";

interface KotiaStoreValue {
  state: KotiaState;
  dispatch: React.Dispatch<KotiaAction>;
}

const KotiaStoreContext = createContext<KotiaStoreValue | null>(null);

export function KotiaStoreProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(kotiaReducer, INITIAL_KOTIA_STATE);
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <KotiaStoreContext.Provider value={value}>{children}</KotiaStoreContext.Provider>;
}

export function useKotiaStore() {
  const ctx = React.use(KotiaStoreContext);
  if (!ctx) {
    throw new Error("useKotiaStore must be used inside KotiaStoreProvider");
  }
  return ctx;
}

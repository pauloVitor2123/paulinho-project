"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { ModuleId } from "./modules";

interface OsState {
  openId: ModuleId | null;
  open: (id: ModuleId) => void;
  close: () => void;
}

const OsContext = createContext<OsState | null>(null);

/** Uma janela por vez: abrir outro módulo troca o conteúdo da janela aberta. */
export function OsProvider({ children }: { children: ReactNode }) {
  const [openId, setOpenId] = useState<ModuleId | null>(null);
  const open = useCallback((id: ModuleId) => setOpenId(id), []);
  const close = useCallback(() => setOpenId(null), []);
  const value = useMemo(() => ({ openId, open, close }), [openId, open, close]);
  return <OsContext.Provider value={value}>{children}</OsContext.Provider>;
}

export function useOs(): OsState {
  const ctx = useContext(OsContext);
  if (!ctx) throw new Error("useOs must be used inside <OsProvider>");
  return ctx;
}

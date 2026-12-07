"use client";

import { createContext, useContext } from "react";

/**
 * true quando uma seção é renderizada dentro de uma janela (dock) em vez da página.
 * A seção então omite ids (evita ids duplicados), o título grande e o padding da página.
 */
export const EmbeddedContext = createContext(false);

export function useEmbedded() {
  return useContext(EmbeddedContext);
}

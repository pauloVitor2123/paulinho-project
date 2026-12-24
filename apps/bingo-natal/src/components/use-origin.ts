import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Endereço aberto no navegador; vazio durante a renderização no servidor. */
export function useOrigin(): string {
  return useSyncExternalStore(
    subscribe,
    () => window.location.origin,
    () => "",
  );
}

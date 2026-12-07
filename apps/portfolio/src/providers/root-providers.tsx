"use client";

import type { ReactNode } from "react";
import { LangProvider } from "@/i18n/context";
import { OsProvider } from "@/components/os/os-context";

export function RootProviders({ children }: { children: ReactNode }) {
  return (
    <LangProvider>
      <OsProvider>{children}</OsProvider>
    </LangProvider>
  );
}

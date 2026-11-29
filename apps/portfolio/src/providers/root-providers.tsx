"use client";

import type { ReactNode } from "react";
import { LangProvider } from "@/i18n/context";

export function RootProviders({ children }: { children: ReactNode }) {
  return <LangProvider>{children}</LangProvider>;
}

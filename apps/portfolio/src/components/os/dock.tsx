"use client";

import { useLang } from "@/i18n/context";
import { MODULES } from "./modules";
import { useOs } from "./os-context";

/** Dock fixo no rodapé: cada ícone abre uma seção numa janela (desktop) ou bottom-sheet (celular). */
export function Dock() {
  const { t } = useLang();
  const { openId, open } = useOs();

  return (
    <nav
      aria-label={t.dock.label}
      className="fixed inset-x-0 bottom-3 z-40 flex justify-center px-3 md:bottom-5"
    >
      <ul className="flex items-end gap-1 rounded-[18px] border border-border-strong bg-surface/80 p-1.5 shadow-[var(--elev-window)] backdrop-blur-xl md:gap-1.5 md:p-2">
        {MODULES.map(({ id, icon: Icon }) => {
          const label = t.dock.items[id].label;
          const active = openId === id;
          return (
            <li key={id} className="group/dock relative">
              <button
                type="button"
                onClick={() => open(id)}
                aria-label={label}
                aria-pressed={active}
                className={`flex size-10 cursor-pointer items-center justify-center rounded-[12px] border transition-[transform,background-color,border-color] duration-200 ease-out md:size-12 md:group-hover/dock:-translate-y-1.5 md:group-hover/dock:scale-110 motion-reduce:transform-none ${
                  active
                    ? "border-emerald/40 bg-emerald/15 text-emerald"
                    : "border-border bg-surface-raised text-muted hover:text-foreground"
                }`}
              >
                <Icon className="size-[18px] md:size-5" strokeWidth={1.75} aria-hidden="true" />
              </button>
              <span
                className={`absolute -bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-emerald transition-opacity ${active ? "opacity-100" : "opacity-0"}`}
                aria-hidden="true"
              />
              <span
                role="tooltip"
                className="pointer-events-none absolute -top-9 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-md border border-border-strong bg-surface-raised px-2 py-1 text-xs text-foreground opacity-0 transition-opacity group-hover/dock:opacity-100 md:block"
              >
                {label}
              </span>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

"use client";

import { useLang } from "@/i18n/context";

export function Nav() {
  const { lang, toggleLang, t } = useLang();

  return (
    <header
      className="sticky top-0 inset-x-0 z-50 border-b border-border bg-background/80 backdrop-blur-md"
    >
      <nav
        className="mx-auto flex h-12 max-w-[1280px] items-center justify-between px-4 lg:px-10"
        aria-label="Main navigation"
      >
        <a
          href="#impacto"
          className="font-mono text-[13px] text-muted transition-colors hover:text-foreground"
          aria-label="Paulo Vitor — Home"
        >
          <span className="text-emerald">pv</span>@os <span className="text-subtle">~</span>
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {(
            [
              ["#lab", t.nav.lab],
              ["#experience", t.nav.experience],
              ["#formacao", t.nav.education],
              ["#stack", t.nav.stack],
              ["#contact", t.nav.contact],
            ] as const
          ).map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="text-sm text-muted transition-colors duration-200 hover:text-foreground"
            >
              {label}
            </a>
          ))}
        </div>

        <button
          onClick={toggleLang}
          className="cursor-pointer rounded-[6px] border border-border px-2 py-1 font-mono text-xs tracking-widest text-muted transition-colors hover:border-border-strong hover:text-foreground"
          aria-label={`Switch to ${lang === "en" ? "Portuguese" : "English"}`}
        >
          {lang === "en" ? "PT" : "EN"}
        </button>
      </nav>
    </header>
  );
}

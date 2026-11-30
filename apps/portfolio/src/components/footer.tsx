"use client";

import { useLang } from "@/i18n/context";

export function Footer() {
  const { t } = useLang();

  return (
    <footer className="pt-8 pb-28 border-t border-border bg-surface">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted">
        <span>
          {t.footer.built} · {new Date().getFullYear()}
        </span>
        <a
          href={t.footer.href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono hover:text-accent transition-colors"
        >
          {t.footer.source}
        </a>
      </div>
    </footer>
  );
}

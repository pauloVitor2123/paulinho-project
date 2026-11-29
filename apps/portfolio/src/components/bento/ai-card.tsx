"use client";

import type { CSSProperties } from "react";
import { useLang } from "@/i18n/context";

export function AiCard({ className = "", style }: { className?: string; style?: CSSProperties }) {
  const { t } = useLang();
  const ai = t.bento.ai;

  return (
    <article
      className={`bento-surface bento-in flex min-w-0 flex-col justify-between gap-4 p-5 ${className}`}
      style={style}
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-subtle">{ai.label}</p>

      <div className="rounded-[10px] border border-border bg-surface-sunken p-3 font-mono text-[13px] leading-relaxed">
        <p className="text-muted">
          <span className="text-emerald">$</span> {ai.command}
        </p>
        <p className="text-foreground">
          <span className="text-subtle">&gt;</span> {ai.quote}
        </p>
      </div>

      <div className="flex flex-col gap-1 text-sm">
        <p className="font-mono text-foreground">{ai.tools}</p>
        <p className="text-muted">{ai.prod}</p>
      </div>

      <a
        href={t.ai.proof.href}
        target="_blank"
        rel="noopener noreferrer"
        className="self-start text-sm text-info transition-colors hover:text-accent-light"
      >
        {ai.cta} <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}

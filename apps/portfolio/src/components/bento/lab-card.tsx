"use client";

import type { CSSProperties } from "react";
import { MediaViewer } from "../media-viewer";
import { useLang } from "@/i18n/context";

const GASTON_REPO = "https://github.com/pauloVitor2123/gaston";

export function LabCard({ className = "", style }: { className?: string; style?: CSSProperties }) {
  const { t } = useLang();
  const lab = t.bento.lab;

  return (
    <article
      className={`bento-surface bento-in flex min-w-0 gap-5 overflow-hidden p-5 ${className}`}
      style={style}
    >
      <MediaViewer
        src="/gaston-telegram.gif"
        alt={lab.alt}
        sizes="140px"
        thumbClassName="object-cover object-bottom"
        className="h-60 w-[140px] shrink-0 rounded-[10px] border border-border transition-colors hover:border-border-strong lg:h-auto lg:min-h-52"
      />

      <div className="flex min-w-0 flex-col justify-between gap-4">
        <div className="flex flex-col gap-2">
          <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.06em] text-subtle">
            <span className="size-1.5 rounded-full bg-emerald" aria-hidden="true" />
            {lab.label}
          </p>
          <h2 className="text-xl font-semibold">{lab.name}</h2>
          <p className="text-sm leading-snug text-muted">{lab.desc}</p>
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
          <a href="#work" className="text-info transition-colors hover:text-accent-light">
            {lab.cta} <span aria-hidden="true">→</span>
          </a>
          <a
            href={GASTON_REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted transition-colors hover:text-foreground"
          >
            {lab.code} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  );
}

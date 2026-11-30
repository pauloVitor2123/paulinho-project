"use client";

import Image from "next/image";
import { useLang } from "@/i18n/context";

export function ProfileCard({ className = "" }: { className?: string }) {
  const { t } = useLang();
  const b = t.bento;

  return (
    <article
      className={`bento-surface bento-in flex min-w-0 flex-col justify-between gap-8 p-6 lg:p-8 ${className}`}
      aria-labelledby="profile-name"
    >
      <div className="flex items-center gap-5">
        <div className="relative shrink-0">
          <Image
            src="/profile-avatar.jpg"
            alt={b.name}
            width={88}
            height={88}
            priority
            className="squircle size-[72px] border border-border-strong object-cover lg:size-[88px]"
          />
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <p className="font-mono text-xs text-subtle">{b.location}</p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h1
          id="profile-name"
          className="text-3xl font-semibold tracking-[-0.02em] text-balance lg:text-[39px] lg:leading-[1.1]"
        >
          {b.name}
        </h1>
        <p className="text-lg text-foreground/90">{b.title}</p>
        <p className="max-w-[44ch] text-base leading-relaxed text-muted">{b.pitch}</p>
      </div>

      <div className="flex flex-col gap-5">
        <p className="font-mono text-xs uppercase tracking-[0.06em] text-subtle">{b.education}</p>
        <div className="flex flex-wrap gap-3">
          <a
            href={`mailto:${t.contact.email}`}
            className="rounded-[10px] bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            {b.ctaContact}
          </a>
          <a
            href="/curriculo_paulo_techlead.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[10px] border border-border-strong px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-raised"
          >
            {b.ctaResume} <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </article>
  );
}

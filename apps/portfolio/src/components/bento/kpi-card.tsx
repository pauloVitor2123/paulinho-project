import type { CSSProperties, ReactNode } from "react";

interface KpiCardProps {
  badge: string;
  unlockedLabel: string;
  value: string;
  label: string;
  desc: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

export function KpiCard({
  badge,
  unlockedLabel,
  value,
  label,
  desc,
  className = "",
  style,
  children,
}: KpiCardProps) {
  return (
    <article
      className={`bento-surface bento-in flex min-w-0 flex-col justify-between gap-4 p-5 ${className}`}
      style={style}
    >
      <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-subtle">
        <span className="text-achievement/60" aria-hidden="true">
          ◆
        </span>
        <span className="truncate">
          <span className="sr-only">{unlockedLabel}: </span>
          {badge}
        </span>
      </p>

      <div className="flex flex-col gap-1">
        <p className="font-mono text-4xl font-semibold leading-none tracking-[-0.03em] tabular-nums text-foreground xl:text-5xl">
          {value}
        </p>
        <p className="text-sm font-medium text-foreground">{label}</p>
        <p className="text-sm leading-snug text-muted">{desc}</p>
        {children}
      </div>
    </article>
  );
}

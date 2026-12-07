"use client";

import { FadeUp } from "./fade-up";
import { useLang } from "@/i18n/context";
import { useEmbedded } from "./os/embedded";

export function Education() {
  const { t } = useLang();
  const embedded = useEmbedded();
  const e = t.education;

  return (
    <section
      id={embedded ? undefined : "formacao"}
      className={embedded ? "py-2" : "py-24 bg-background"}
      aria-labelledby={embedded ? undefined : "education-title"}
    >
      <div className="max-w-3xl mx-auto px-6">
        <FadeUp className={embedded ? "hidden" : ""}>
          <div className="text-center mb-16">
            <h2 id={embedded ? undefined : "education-title"} className="font-sans text-3xl md:text-4xl font-bold mb-4">
              {e.title}
            </h2>
            <p className="text-muted text-lg">{e.sub}</p>
          </div>
        </FadeUp>

        <ol className="flex flex-col gap-4" role="list">
          {e.items.map((item, i) => (
            <FadeUp key={item.degree} delay={i * 0.07}>
              <li className="bento-surface flex flex-col gap-3 p-6">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <div>
                    <h3 className="font-semibold text-lg text-foreground">{item.degree}</h3>
                    <p className="text-sm text-info">{item.school}</p>
                  </div>
                  <span className="font-mono text-xs text-subtle whitespace-nowrap">{item.period}</span>
                </div>
                {item.work && <p className="text-sm font-medium text-foreground">{item.work}</p>}
                {item.detail && <p className="text-sm leading-relaxed text-muted">{item.detail}</p>}
              </li>
            </FadeUp>
          ))}
        </ol>

        <FadeUp delay={0.2}>
          <div className="mt-10">
            <h3 className="font-mono text-xs uppercase tracking-[0.06em] text-subtle mb-4">{e.extrasTitle}</h3>
            <ul className="flex flex-wrap gap-2" role="list">
              {e.extras.map((extra) => (
                <li
                  key={extra}
                  className="rounded-[6px] border border-border bg-surface px-3 py-1.5 text-xs text-muted"
                >
                  {extra}
                </li>
              ))}
            </ul>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

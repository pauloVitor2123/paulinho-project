"use client";

import { FadeUp } from "./fade-up";
import { useLang } from "@/i18n/context";
import { useEmbedded } from "./os/embedded";

export function SoftSkills() {
  const { t } = useLang();
  const embedded = useEmbedded();
  const s = t.softSkills;

  return (
    <section
      id={embedded ? undefined : "soft-skills"}
      className={embedded ? "py-2" : "py-24 bg-background"}
      aria-labelledby={embedded ? undefined : "soft-skills-title"}
    >
      <div className="max-w-6xl mx-auto px-6">
        <FadeUp className={embedded ? "hidden" : ""}>
          <div className="text-center mb-16">
            <h2 id={embedded ? undefined : "soft-skills-title"} className="font-sans text-3xl md:text-4xl font-bold mb-4">
              {s.title}
            </h2>
            <p className="text-muted text-lg max-w-2xl mx-auto">{s.sub}</p>
          </div>
        </FadeUp>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {s.items.map((item, i) => (
            <FadeUp key={item.title} delay={i * 0.06}>
              <article className="bento-surface flex h-full flex-col gap-2 p-6">
                <h3 className="font-semibold text-foreground">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{item.desc}</p>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

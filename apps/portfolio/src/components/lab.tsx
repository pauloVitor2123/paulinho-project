"use client";

import { FadeUp } from "./fade-up";
import { ProjectCard } from "./project-card";
import { useLang } from "@/i18n/context";
import { useEmbedded } from "./os/embedded";

export function Lab() {
  const { t } = useLang();
  const embedded = useEmbedded();

  return (
    <section
      id={embedded ? undefined : "lab"}
      className={embedded ? "py-2" : "py-24 bg-background border-b border-border"}
      aria-labelledby={embedded ? undefined : "lab-title"}
    >
      <div className="max-w-6xl mx-auto px-6">
        <FadeUp className={embedded ? "hidden" : ""}>
          <div className="text-center mb-16">
            <h2 id={embedded ? undefined : "lab-title"} className="font-sans text-3xl md:text-4xl font-bold mb-4">
              {t.lab.title}
            </h2>
            <p className="text-muted text-lg max-w-2xl mx-auto">{t.lab.sub}</p>
          </div>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.lab.items.map((project, i) => (
            <FadeUp key={project.name} delay={i * 0.1}>
              <ProjectCard project={project} index={i + 1} compact />
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { FadeUp } from "./fade-up";
import { ProjectCard } from "./project-card";
import { useLang } from "@/i18n/context";

export function Lab() {
  const { t } = useLang();

  return (
    <section id="lab" className="py-24 bg-background border-b border-border" aria-labelledby="lab-title">
      <div className="max-w-6xl mx-auto px-6">
        <FadeUp>
          <div className="text-center mb-16">
            <h2 id="lab-title" className="font-sans text-3xl md:text-4xl font-bold mb-4">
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

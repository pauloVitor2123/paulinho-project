"use client";

import { FadeUp } from "./fade-up";
import { ProjectCard } from "./project-card";
import { useLang } from "@/i18n/context";
import { useEmbedded } from "./os/embedded";

export function Projects() {
  const { t } = useLang();
  const embedded = useEmbedded();
  const single = t.projects.items.length === 1;

  return (
    <section
      id={embedded ? undefined : "work"}
      className={embedded ? "py-2" : "py-24 bg-surface"}
      aria-labelledby={embedded ? undefined : "projects-title"}
    >
      <div className="max-w-6xl mx-auto px-6">
        <FadeUp className={embedded ? "hidden" : ""}>
          <h2 id={embedded ? undefined : "projects-title"} className="font-sans text-3xl md:text-4xl font-bold text-center mb-16">
            {t.projects.title}
          </h2>
        </FadeUp>

        <div className={single ? "max-w-3xl mx-auto" : "grid grid-cols-1 lg:grid-cols-2 items-start gap-8"}>
          {t.projects.items.map((project, i) => (
            <FadeUp key={project.name} delay={i * 0.15}>
              <ProjectCard project={project} index={i} />
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

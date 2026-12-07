"use client";

import type { Project, ProjectStatus } from "@/i18n/en";
import { useLang } from "@/i18n/context";
import { MediaViewer } from "./media-viewer";

const statusStyles: Record<ProjectStatus, { badge: string; dot: string; text: string }> = {
  live: { badge: "bg-success/20 border-success/30", dot: "bg-success", text: "text-success" },
  wip: { badge: "bg-amber-500/20 border-amber-500/30", dot: "bg-amber-400", text: "text-amber-400" },
  personal: { badge: "bg-sky-500/20 border-sky-500/30", dot: "bg-sky-400", text: "text-sky-400" },
};

const headerGradients = [
  "bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-800",
  "bg-gradient-to-br from-slate-900 via-purple-950 to-slate-800",
  "bg-gradient-to-br from-slate-900 via-cyan-950 to-slate-800",
  "bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-800",
];

function ExternalLinkIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

interface ProjectCardProps {
  project: Project;
  index: number;
  compact?: boolean;
}

export function ProjectCard({ project, index, compact = false }: ProjectCardProps) {
  const { t } = useLang();
  const status = statusStyles[project.status];

  return (
    <article className="group flex flex-col h-full rounded-2xl border border-border bg-background overflow-hidden hover:border-accent/40 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5">
      <div
        className={`relative ${compact ? "min-h-32" : "min-h-40"} flex items-end p-6 pt-14 overflow-hidden ${headerGradients[index % headerGradients.length]}`}
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{ backgroundImage: "radial-gradient(circle at 80% 20%, rgba(99,102,241,0.3) 0%, transparent 60%)" }}
          aria-hidden="true"
        />
        <div className="relative pr-24">
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-300/70">
            {project.type}
          </span>
          <h3 className="font-sans text-2xl font-bold text-white mt-1">{project.name}</h3>
        </div>

        <div className={`absolute top-4 right-4 flex items-center gap-1.5 px-2.5 py-1 rounded-full border ${status.badge}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} aria-hidden="true" />
          <span className={`text-xs font-medium ${status.text}`}>{t.projects.status[project.status]}</span>
        </div>
      </div>

      {project.media && (
        <MediaViewer
          src={project.media.src}
          alt={project.media.alt}
          thumbClassName={project.media.cover ? "object-cover object-bottom" : "object-contain"}
          className={`${compact ? "h-56" : "h-72"} w-full border-b border-border bg-surface-sunken`}
        />
      )}

      <div className="flex flex-col flex-1 p-6">
        {project.company && (
          <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">{project.company}</p>
        )}
        <p className="text-muted leading-relaxed mb-4 flex-1">{project.description}</p>

        <div className="bg-surface rounded-lg px-4 py-3 mb-5 border-l-2 border-success">
          <p className="text-sm text-foreground/80 leading-relaxed">{project.impact}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="px-2.5 py-1 rounded-md bg-surface-2 border border-border text-xs font-mono text-muted">
              {tag}
            </span>
          ))}
        </div>

        {project.links.length > 0 && (
          <div className="flex flex-wrap gap-4 mt-5 pt-5 border-t border-border">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-light transition-colors"
              >
                {t.projects.links[link.kind]}
                <ExternalLinkIcon />
                <span className="sr-only">({project.name})</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

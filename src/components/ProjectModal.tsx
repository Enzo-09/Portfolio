import { useEffect } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import type { Project } from '../data/portfolio';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { ProjectPreview } from './ProjectPreview';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const { caseStudy } = project;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-lg border border-border-strong bg-surface"
        onClick={(event) => event.stopPropagation()}
      >
        {/* 1. Header: title, year, role, status & direct repo/live links */}
        <div className="flex flex-col gap-3 border-b border-border px-4 py-4 sm:flex-row sm:items-start sm:justify-between sm:px-6">
          <div className="flex items-start justify-between gap-3 sm:block sm:min-w-0">
            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-ink-subtle">
                <span>{project.year}</span>
                <span className="text-border-strong">/</span>
                <span className="text-ink-muted">{project.role}</span>
                <span className="text-border-strong">/</span>
                <span
                  className={
                    project.status === 'active'
                      ? 'inline-flex items-center gap-1.5 text-status'
                      : 'text-ink-subtle'
                  }
                >
                  {project.status === 'active' && (
                    <span className="h-1.5 w-1.5 rounded-full bg-status" />
                  )}
                  {project.status}
                </span>
              </div>

              <h2
                id="case-study-title"
                className="text-lg font-semibold tracking-tight text-ink sm:text-xl"
              >
                {project.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="shrink-0 cursor-pointer rounded-md border border-border p-1.5 text-ink-muted transition-colors duration-150 hover:border-border-strong hover:text-ink sm:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-bg px-3 py-1.5 font-mono text-xs font-medium text-ink transition-colors duration-150 hover:border-border-strong hover:bg-surface-hover"
            >
              <Github className="h-3.5 w-3.5 text-ink-muted" />
              <span>GitHub</span>
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-accent/40 bg-accent/10 px-3 py-1.5 font-mono text-xs font-medium text-accent transition-colors duration-150 hover:border-accent/60 hover:bg-accent/15"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="ml-1 hidden cursor-pointer rounded-md border border-border p-1.5 text-ink-muted transition-colors duration-150 hover:border-border-strong hover:text-ink sm:inline-flex"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Case Study Body */}
        <div className="space-y-7 overflow-y-auto px-5 py-5 text-sm sm:px-6 sm:py-6">
          {/* Screenshot / GIF or code/architecture fallback */}
          <ProjectPreview project={project} />

          {/* Block 1: Problem / Goal */}
          <section className="space-y-2">
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-ink-subtle">
              01 · Problem / Goal
            </h3>
            <p className="leading-relaxed text-ink-muted">
              {caseStudy.problemGoal}
            </p>
          </section>

          {/* Block 2: Architecture & Flow */}
          <section className="space-y-2.5">
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-ink-subtle">
              02 · Architecture & Flow
            </h3>
            <ArchitectureDiagram flow={caseStudy.architectureFlow} />
          </section>

          {/* Block 3: Key Technical Decisions */}
          <section className="space-y-2.5">
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-ink-subtle">
              03 · Key Technical Decisions
            </h3>
            <ol className="space-y-2.5">
              {caseStudy.decisions.map((item, index) => (
                <li
                  key={item.title}
                  className="rounded-md border border-border bg-bg p-3.5"
                >
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-[11px] text-accent">
                      0{index + 1}
                    </span>
                    <h4 className="font-medium text-ink">{item.title}</h4>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
                    {item.rationale}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* Block 4: Tech Stack (ordered by layer) */}
          <section className="space-y-2.5">
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-ink-subtle">
              04 · Tech Stack by Layer
            </h3>
            <div className="divide-y divide-border rounded-lg border border-border bg-bg">
              {caseStudy.stackByLayer.map((group) => (
                <div
                  key={group.layer}
                  className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:gap-4"
                >
                  <div className="w-36 shrink-0 font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                    {group.layer}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Minimal Footer */}
        <div className="flex items-center justify-between border-t border-border bg-bg/60 px-5 py-2.5 font-mono text-[11px] text-ink-subtle sm:px-6">
          <span>/projects/{project.slug}</span>
          <span className="hidden sm:inline">Press ESC to close</span>
        </div>
      </div>
    </div>
  );
}

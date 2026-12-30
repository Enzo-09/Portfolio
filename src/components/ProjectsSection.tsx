import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import type { Project } from '../data/portfolio';

interface ProjectsSectionProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export function ProjectsSection({
  projects,
  onSelectProject,
}: ProjectsSectionProps) {
  const visibleProjects = projects.filter((project) => project.featured);

  return (
    <section id="projects" className="border-b border-border py-14 sm:py-16">
      <div className="mb-8 flex items-baseline justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-ink">
            Featured Projects
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            Selected systems, full-stack applications, and developer tooling.
          </p>
        </div>
        <span className="hidden font-mono text-xs text-ink-subtle sm:inline">
          {visibleProjects.length} repositories
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {visibleProjects.map((project) => (
          <article
            key={project.slug}
            className="group flex flex-col justify-between rounded-lg border border-border bg-surface p-5 transition-colors duration-150 hover:border-border-strong"
          >
            <div>
              {/* Header row */}
              <div className="flex items-start justify-between gap-3">
                <h3 className="min-w-0 text-base font-medium tracking-tight text-ink">
                  {project.title}
                </h3>
                <div className="flex shrink-0 items-center gap-2 font-mono text-[11px] text-ink-subtle">
                  <span>{project.year}</span>
                  <span className="text-border-strong">/</span>
                  <span
                    className={
                      project.status === 'active'
                        ? 'text-status'
                        : 'text-ink-subtle'
                    }
                  >
                    {project.status}
                  </span>
                </div>
              </div>

              {/* Concrete 2-line summary */}
              <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-ink-muted">
                {project.summary}
              </p>

              {/* Monospace tags */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-border bg-bg px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Card footer actions */}
            <div className="mt-5 flex items-center justify-between border-t border-border pt-3.5">
              <div className="flex items-center gap-4">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted transition-colors hover:text-ink"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>Source</span>
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-ink-muted transition-colors hover:text-ink"
                  >
                    <span>Live</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="inline-flex cursor-pointer items-center gap-1 font-mono text-xs font-medium text-accent transition-colors duration-150 hover:text-accent-hover"
              >
                <span>Case study</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

import { Terminal } from 'lucide-react';
import type { Project } from '../data/portfolio';

interface ProjectPreviewProps {
  project: Project;
}

export function ProjectPreview({ project }: ProjectPreviewProps) {
  if (project.previewImage) {
    return (
      <figure className="overflow-hidden rounded-lg border border-border bg-bg">
        <img
          src={project.previewImage}
          alt={project.previewAlt ?? `${project.title} preview`}
          loading="lazy"
          className="max-h-72 w-full object-cover object-top"
        />
        {project.previewCaption && (
          <figcaption className="border-t border-border px-3.5 py-2 font-mono text-[11px] text-ink-subtle">
            {project.previewCaption}
          </figcaption>
        )}
      </figure>
    );
  }

  const { previewSnippet } = project.caseStudy;

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-bg">
      <div className="flex items-center justify-between gap-3 border-b border-border bg-surface/70 px-3.5 py-2">
        <div className="flex items-center gap-2 font-mono text-[11px] text-ink-muted">
          <Terminal className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span>{previewSnippet.filename}</span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
          snapshot
        </span>
      </div>

      <pre className="overflow-x-auto px-4 py-3.5 font-mono text-xs leading-relaxed text-ink-muted">
        <code>
          {previewSnippet.lines.map((line, index) => (
            <div key={index} className="whitespace-pre">
              {line}
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}

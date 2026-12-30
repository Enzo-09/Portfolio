import type { SiteMeta } from '../data/portfolio';

interface FooterProps {
  meta: SiteMeta;
}

export function Footer({ meta }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="py-10">
      <div className="flex flex-col items-start justify-between gap-4 text-xs text-ink-subtle sm:flex-row sm:items-center">
        <div className="space-y-1">
          <p className="font-mono text-ink-muted">
            © {year} {meta.fullName}
          </p>
          <p>{meta.footerNote}</p>
        </div>

        <div className="flex flex-wrap items-center gap-4 font-mono">
          <a
            href={meta.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-ink"
          >
            GitHub
          </a>
          {meta.linkedinUrl && (
            <a
              href={meta.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-150 hover:text-ink"
            >
              LinkedIn
            </a>
          )}
          {meta.email && (
            <a
              href={`mailto:${meta.email}`}
              className="text-ink-muted transition-colors duration-150 hover:text-ink"
            >
              {meta.email}
            </a>
          )}
          {meta.cvPath && (
            <a
              href={meta.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-150 hover:text-ink"
            >
              CV
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}

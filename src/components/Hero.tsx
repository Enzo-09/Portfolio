import { useState } from 'react';
import { Check, Copy, FileDown, Github, Linkedin, Terminal } from 'lucide-react';
import type { HeroData, SiteMeta } from '../data/portfolio';

interface HeroProps {
  meta: SiteMeta;
  hero: HeroData;
}

export function Hero({ meta, hero }: HeroProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    if (!meta.email) return;
    try {
      await navigator.clipboard.writeText(meta.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${meta.email}`;
    }
  };

  return (
    <section id="top" className="border-b border-border py-14 sm:py-20">
      <div className="space-y-6">
        {/* Discreet availability badge */}
        {meta.availability.active && (
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-ink-muted">
            <span
              className="h-1.5 w-1.5 rounded-full bg-status"
              aria-hidden="true"
            />
            <span>{meta.availability.label}</span>
          </div>
        )}

        {/* Headline & concise engineering summary */}
        <div className="space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {hero.headline}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-ink-muted">
            {hero.subheadline}
          </p>
        </div>

        {/* Subtle technical metadata line */}
        <div className="flex items-center gap-2 font-mono text-xs text-ink-subtle">
          <Terminal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{hero.contextLine}</span>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap items-center gap-2.5 pt-2">
          <a
            href={meta.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3.5 py-2 text-sm font-medium text-ink transition-colors duration-150 hover:border-border-strong hover:bg-surface-hover"
          >
            <Github className="h-4 w-4 text-ink-muted" />
            <span>GitHub</span>
          </a>

          {meta.linkedinUrl && (
            <a
              href={meta.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3.5 py-2 text-sm font-medium text-ink transition-colors duration-150 hover:border-border-strong hover:bg-surface-hover"
            >
              <Linkedin className="h-4 w-4 text-ink-muted" />
              <span>LinkedIn</span>
            </a>
          )}

          {meta.email && (
            <button
              type="button"
              onClick={handleCopyEmail}
              title={`Copy ${meta.email}`}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-border bg-surface px-3.5 py-2 text-sm font-medium text-ink transition-colors duration-150 hover:border-border-strong hover:bg-surface-hover"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-status" />
                  <span className="font-mono text-xs text-status">Copied email</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-ink-muted" />
                  <span>Email</span>
                </>
              )}
            </button>
          )}

          {meta.cvPath && (
            <a
              href={meta.cvPath}
              download
              className="inline-flex items-center gap-2 rounded-md border border-accent/40 bg-accent/10 px-3.5 py-2 text-sm font-medium text-accent transition-colors duration-150 hover:border-accent/60 hover:bg-accent/15"
            >
              <FileDown className="h-4 w-4" />
              <span>Download CV</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

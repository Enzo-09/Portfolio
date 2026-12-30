import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import type { NavItem, SiteMeta } from '../data/portfolio';

interface NavbarProps {
  meta: SiteMeta;
  nav: NavItem[];
}

export function Navbar({ meta, nav }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-5 sm:px-6">
        <a
          href="#top"
          className="font-mono text-sm font-medium tracking-tight text-ink transition-colors hover:text-accent"
        >
          {meta.handle}
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-6 sm:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-ink-muted transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
          {meta.cvPath && (
            <a
              href={meta.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 font-mono text-xs font-medium text-ink transition-colors duration-150 hover:border-border-strong hover:bg-surface-hover"
            >
              <span>{meta.cvLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" />
            </a>
          )}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-md border border-border p-1.5 text-ink-muted transition-colors hover:border-border-strong hover:text-ink sm:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile navigation panel */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-border bg-bg px-5 py-4 sm:hidden"
        >
          <div className="flex flex-col gap-3">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 text-sm text-ink-muted transition-colors hover:text-ink"
              >
                {item.label}
              </a>
            ))}
            {meta.cvPath && (
              <a
                href={meta.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 font-mono text-xs font-medium text-ink transition-colors duration-150 hover:border-border-strong hover:bg-surface-hover"
              >
                <span>{meta.cvLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" />
              </a>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}

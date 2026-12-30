import type { StackCategory } from '../data/portfolio';

interface StackSectionProps {
  stack: StackCategory[];
}

export function StackSection({ stack }: StackSectionProps) {
  return (
    <section id="stack" className="border-b border-border py-14 sm:py-16">
      <div className="mb-8">
        <h2 className="text-lg font-semibold tracking-tight text-ink">
          Technical Stack & Environment
        </h2>
        <p className="mt-1 text-sm text-ink-muted">
          Tools, languages, and infrastructure I use regularly.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {stack.map((category) => (
          <div
            key={category.id}
            className="rounded-lg border border-border bg-surface p-5"
          >
            <h3 className="text-sm font-semibold tracking-tight text-ink">
              {category.title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-ink-subtle">
              {category.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {category.items.map((item) => (
                <span
                  key={item}
                  className="rounded border border-border bg-bg px-2.5 py-1 font-mono text-xs text-ink-muted"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

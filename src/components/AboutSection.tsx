import type { AboutData } from '../data/portfolio';

interface AboutSectionProps {
  about: AboutData;
}

export function AboutSection({ about }: AboutSectionProps) {
  return (
    <section id="about" className="border-b border-border py-14 sm:py-16">
      <div className="mb-8">
        <h2 className="text-lg font-semibold tracking-tight text-ink">
          {about.heading}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
        {/* Narrative */}
        <div className="space-y-4 text-sm leading-relaxed text-ink-muted md:col-span-7">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {/* Structured metadata */}
        <dl className="divide-y divide-border rounded-lg border border-border bg-surface md:col-span-5 md:self-start">
          {about.highlights.map((item) => (
            <div key={item.label} className="px-4 py-3">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                {item.label}
              </dt>
              <dd className="mt-1 text-sm text-ink">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

import type { ArchitectureFlow } from '../data/portfolio';

interface ArchitectureDiagramProps {
  flow: ArchitectureFlow;
}

function FlowArrowHorizontal() {
  return (
    <svg
      viewBox="0 0 24 16"
      fill="none"
      aria-hidden="true"
      className="hidden h-4 w-5 shrink-0 text-border-strong md:block"
    >
      <path
        d="M1 8H21M21 8L15.5 3M21 8L15.5 13"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FlowArrowVertical() {
  return (
    <svg
      viewBox="0 0 16 20"
      fill="none"
      aria-hidden="true"
      className="mx-auto h-4 w-4 shrink-0 text-border-strong md:hidden"
    >
      <path
        d="M8 1V17M8 17L3.5 12.5M8 17L12.5 12.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArchitectureDiagram({ flow }: ArchitectureDiagramProps) {
  return (
    <div className="space-y-3 rounded-lg border border-border bg-bg p-4">
      <p className="text-xs leading-relaxed text-ink-muted">{flow.summary}</p>

      {/* Primary data pipeline */}
      <div className="flex flex-col items-stretch gap-1.5 md:flex-row md:items-center md:gap-1.5">
        {flow.nodes.map((node, index) => (
          <div
            key={`${node.layer}-${node.label}`}
            className="flex flex-1 flex-col items-stretch md:flex-row md:items-center"
          >
            <div className="flex-1 rounded-md border border-border bg-surface px-3 py-2.5">
              <div className="font-mono text-[10px] uppercase tracking-wider text-accent">
                {node.layer}
              </div>
              <div className="mt-0.5 text-xs font-medium text-ink">
                {node.label}
              </div>
              <div className="mt-0.5 text-[11px] leading-snug text-ink-subtle">
                {node.detail}
              </div>
            </div>

            {index < flow.nodes.length - 1 && (
              <>
                <FlowArrowVertical />
                <FlowArrowHorizontal />
              </>
            )}
          </div>
        ))}
      </div>

      {/* Supporting integrations / guards */}
      {flow.integrations && flow.integrations.length > 0 && (
        <div className="border-t border-dashed border-border pt-3">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {flow.integrations.map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-2 rounded-md border border-border/80 bg-surface/60 px-3 py-2.5 sm:flex-row sm:items-start sm:justify-between sm:gap-3"
              >
                <div className="min-w-0">
                  <div className="font-mono text-[11px] font-medium text-ink">
                    {item.label}
                  </div>
                  <div className="mt-0.5 text-[11px] leading-snug text-ink-muted">
                    {item.detail}
                  </div>
                </div>
                <span className="w-fit shrink-0 rounded border border-border bg-bg px-1.5 py-0.5 font-mono text-[10px] text-ink-subtle">
                  {item.relation}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

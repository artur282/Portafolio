import type { ReactNode } from "react";

interface SectionShellProps {
  title: string;
  summary?: string;
  children: ReactNode;
}

export function SectionShell({ title, summary, children }: SectionShellProps) {
  const headingId = `section-${title}`;

  return (
    <section className="section-reveal" aria-labelledby={headingId}>
      <p className="text-xs text-dim" aria-hidden="true">
        <span className="text-accent">luis@dev:~$</span> cd {title}
      </p>
      <h2 id={headingId} className="mt-3 text-lg text-accent">
        <span className="text-dim">## </span>
        {title}
      </h2>
      {summary ? (
        <p className="mt-2 max-w-3xl text-sm text-dim">{summary}</p>
      ) : null}
      <div className="mt-6">{children}</div>
    </section>
  );
}

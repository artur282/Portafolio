"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

import { CopyButton } from "@/components/ui/CopyButton";
import type { Locale, Project, UiCopy } from "@/content/types";
import { localizePath } from "@/lib/i18n";

function StatusBadge({ project }: { project: Project }) {
  const variant =
    project.status === "in-construction"
      ? "status-badge status-badge--building"
      : "status-badge status-badge--open";

  return <span className={variant}>{project.statusLabel}</span>;
}

function ProjectLink({ href, label }: { href: string; label: string }) {
  const external = href.startsWith("http");

  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="link-underline text-xs text-accent"
    >
      {label}
      {external ? " ↗" : ""}
    </a>
  );
}

export function ProjectCard({
  project,
  ui,
  locale,
}: {
  project: Project;
  ui: UiCopy;
  locale: Locale;
}) {
  const reduce = useReducedMotion();
  const clone = project.cloneUrl
    ? `git clone ${project.cloneUrl}`
    : null;

  return (
    <motion.article
      whileHover={reduce ? undefined : { y: -3 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      className="card card-flush flex flex-col overflow-hidden"
    >
      <div className="project-banner" data-project={project.id}>
        <div className="flex items-center gap-1.5 border-b border-[rgba(34,197,94,0.18)] px-3 py-2">
          <span className="chrome-dot bg-mac-red" aria-hidden="true" />
          <span className="chrome-dot bg-mac-yellow" aria-hidden="true" />
          <span className="chrome-dot bg-mac-green" aria-hidden="true" />
          <span className="ml-2 text-[10px] text-dim">{project.id}</span>
          <span className="ml-auto text-[10px] text-dim">{project.period}</span>
        </div>
        <div className="project-art" aria-hidden="true" />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="text-base text-ink">{project.name}</h3>
            <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-dim">
              {project.kind}
            </p>
          </div>
          <StatusBadge project={project} />
        </div>

        <p className="mt-3 text-sm font-medium text-ink">{project.pitch}</p>
        <p className="mt-2 text-xs leading-relaxed text-dim">
          {project.description}
        </p>

        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Stack">
          {project.stack.map((item) => (
            <li key={item} className="chip">
              {item}
            </li>
          ))}
        </ul>

        {project.metrics.length > 0 ? (
          <dl className="mt-4 grid grid-cols-3 gap-3">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="metric min-w-0">
                <dt className="min-w-0 break-words text-[9px] uppercase leading-tight tracking-[0.08em] text-dim">
                  {metric.label}
                </dt>
                <dd
                  className={
                    metric.value
                      ? "metric-value"
                      : "metric-value metric-value--pending"
                  }
                  title={
                    metric.value
                      ? undefined
                      : "Not measured yet — no number is published"
                  }
                >
                  {metric.value ?? ui.common.pending}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}

        {clone ? (
          <div className="mt-4 flex items-center gap-2 rounded border border-[rgba(34,197,94,0.18)] bg-black/40 px-2.5 py-2">
            <code className="min-w-0 flex-1 break-all text-[10px] text-dim">
              <span className="text-accent">$</span> {clone}
            </code>
            <CopyButton
              value={clone}
              label={ui.common.copy}
              copiedLabel={ui.common.copied}
            />
          </div>
        ) : null}

        <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[rgba(34,197,94,0.14)] pt-3">
          <Link
            href={`${localizePath(locale, "/demos")}#demo-${project.id}`}
            className="link-underline text-xs text-accent"
          >
            {ui.common.demo} →
          </Link>
          {project.links.map((link) => (
            <ProjectLink key={link.href} href={link.href} label={link.label} />
          ))}
        </div>
      </div>
    </motion.article>
  );
}

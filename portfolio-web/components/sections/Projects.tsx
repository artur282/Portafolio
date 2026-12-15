import { SectionShell } from "@/components/sections/SectionShell";
import { ProjectCard } from "@/components/sections/ProjectCard";
import type { Locale, SiteContent } from "@/content/types";

export function Projects({
  site,
  locale,
}: {
  site: SiteContent;
  locale: Locale;
}) {
  const active = site.projects.filter(
    (project) => project.status !== "previous",
  );
  const previous = site.projects.filter(
    (project) => project.status === "previous",
  );

  return (
    <SectionShell
      title="projects"
      summary={site.sections.projects.description}
    >
      <div className="grid gap-4 xl:grid-cols-2">
        {active.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            ui={site.ui}
            locale={locale}
          />
        ))}
      </div>

      {previous.length > 0 ? (
        <div className="mt-8">
          <h3 className="text-sm text-accent">
            <span className="text-dim">## </span>
            {site.ui.projects.previousWork}
          </h3>
          <div className="mt-3 grid gap-4 lg:grid-cols-2">
            {previous.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                ui={site.ui}
                locale={locale}
              />
            ))}
          </div>
        </div>
      ) : null}

      <p className="mt-6 max-w-3xl text-xs leading-relaxed text-dim">
        {site.ui.projects.metricsNote}
      </p>
    </SectionShell>
  );
}

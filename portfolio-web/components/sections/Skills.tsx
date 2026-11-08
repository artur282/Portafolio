import { SectionShell } from "@/components/sections/SectionShell";
import { SkillGrid } from "@/components/sections/SkillGrid";
import type { SiteContent } from "@/content/types";

export function Skills({ site }: { site: SiteContent }) {
  return (
    <SectionShell
      title="skills"
      summary={site.sections.skills.description}
    >
      <p className="mb-4 text-xs text-dim">{site.ui.skills.hint}</p>

      <SkillGrid groups={site.skillGroups} ui={site.ui.skills} />

      <p className="mt-6 max-w-3xl text-xs leading-relaxed text-dim">
        {site.ui.skills.note}
      </p>
    </SectionShell>
  );
}

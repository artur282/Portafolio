import { SectionShell } from "@/components/sections/SectionShell";
import type { SiteContent } from "@/content/types";

export function Blog({ site }: { site: SiteContent }) {
  return (
    <SectionShell title="blog" summary={site.sections.blog.description}>
      <div className="grid max-w-4xl gap-4">
        {site.posts.map((post) => (
          <article key={post.id} className="card">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[10px] uppercase tracking-[0.18em] text-dim">
                {post.date}
              </p>
              <span className="status-badge status-badge--building">
                {site.ui.blog.planned}
              </span>
            </div>
            <h3 className="mt-2 text-sm text-ink">{post.title}</h3>
            <p className="mt-2 text-xs leading-relaxed text-dim">
              {post.summary}
            </p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <li key={tag} className="chip">
                  {tag}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <p className="mt-6 max-w-3xl text-xs leading-relaxed text-dim">
        {site.ui.blog.note}
      </p>
    </SectionShell>
  );
}

import { SectionShell } from "@/components/sections/SectionShell";
import { CopyButton } from "@/components/ui/CopyButton";
import type { SiteContent } from "@/content/types";
import { publicPath } from "@/lib/paths";

function displayHref(href: string): string {
  return href.replace(/^https?:\/\/(www\.)?/, "");
}

export function Contact({ site }: { site: SiteContent }) {
  const { profile, ui } = site;
  const social = profile.links;
  const cvAvailable = profile.cv.some((file) => file.href !== null);

  return (
    <SectionShell
      title="contact"
      summary={site.sections.contact.description}
    >
      <h3 className="text-sm text-accent">
        <span className="text-dim">{"// "}</span>
        {ui.contact.direct}
      </h3>

      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        <div className="card">
          <p className="text-[10px] uppercase tracking-[0.18em] text-dim">
            {ui.common.email}
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="link-underline mt-1 block break-all text-sm text-ink hover:text-accent"
          >
            {profile.email}
          </a>
          <div className="mt-3 flex items-center justify-between gap-2">
            <a
              href={`mailto:${profile.email}`}
              className="text-xs text-accent"
            >
              {ui.contact.write} →
            </a>
            <CopyButton
              value={profile.email}
              label={ui.contact.copyEmail}
              copiedLabel={ui.common.copied}
            />
          </div>
        </div>

        <div className="card">
          <p className="text-[10px] uppercase tracking-[0.18em] text-dim">
            {ui.common.location}
          </p>
          <p className="mt-1 text-sm text-ink">{profile.location}</p>
          <p className="mt-2 text-xs leading-relaxed text-dim">
            {ui.welcome.moving}
          </p>
        </div>
      </div>

      <div className="mt-4 card">
        <p className="text-[10px] uppercase tracking-[0.18em] text-dim">
          {ui.common.availability}
        </p>
        <p className="mt-1 text-sm text-ink">{profile.availability}</p>
      </div>

      <h3 className="mt-6 text-sm text-accent">
        <span className="text-dim">{"// "}</span>
        {ui.contact.social}
      </h3>

      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        {social.map((link) => {
          const action =
            link.kind === "roadmap" ? ui.contact.read : ui.contact.open;

          return (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="card card-hover group"
            >
              <p className="text-[10px] uppercase tracking-[0.18em] text-dim">
                {link.label}
              </p>
              <p className="mt-1 break-all text-sm text-ink group-hover:text-accent">
                {displayHref(link.href)}
              </p>
              <p className="mt-2 text-xs text-accent">{action} →</p>
            </a>
          );
        })}
      </div>

      <div className="mt-4 card">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[10px] uppercase tracking-[0.18em] text-dim">
            {ui.common.cv}
          </p>
          <span
            className={
              cvAvailable
                ? "status-badge status-badge--open"
                : "status-badge status-badge--building"
            }
          >
            {cvAvailable ? ui.contact.cvAvailable : ui.contact.cvPending}
          </span>
        </div>
        <ul className="mt-3 flex flex-wrap gap-2">
          {profile.cv.map((file) =>
            file.href ? (
              <li key={file.language}>
                <a
                  href={publicPath(file.href)}
                  download
                  className="chip chip--link"
                >
                  {file.language} · {ui.contact.download} ↓
                </a>
              </li>
            ) : (
              <li key={file.language}>
                <span className="chip chip--pending">
                  {file.language} · {ui.common.pending}
                </span>
              </li>
            ),
          )}
        </ul>
        <p className="mt-3 text-xs leading-relaxed text-dim">
          {ui.contact.cvNote}
        </p>
      </div>
    </SectionShell>
  );
}

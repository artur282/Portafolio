import Image from "next/image";

import type { Profile, SiteContent } from "@/content/types";
import { publicPath } from "@/lib/paths";

function Portrait({
  profile,
  roleShort,
  compact = false,
}: {
  profile: Profile;
  roleShort: string;
  compact?: boolean;
}) {
  if (compact) {
    return (
      <div
        aria-hidden="true"
        className="size-10 flex-none overflow-hidden rounded border border-accent-soft bg-card"
      >
        <Image
          src={publicPath(profile.photo)}
          alt=""
          width={720}
          height={960}
          sizes="40px"
          priority
          className="h-full w-full object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="avatar-frame w-[160px]">
      <div className="flex items-center gap-1.5 border-b border-[rgba(34,197,94,0.18)] px-3 py-2">
        <span className="chrome-dot bg-mac-red" />
        <span className="chrome-dot bg-mac-yellow" />
        <span className="chrome-dot bg-mac-green" />
        <span className="ml-auto text-[10px] text-dim">luis@cruz:~</span>
      </div>
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={publicPath(profile.photo)}
          alt=""
          width={720}
          height={960}
          sizes="160px"
          priority
          className="h-full w-full object-cover object-top"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent p-3 pt-10">
          <p className="truncate text-sm font-semibold text-ink">
            {profile.name}
          </p>
          <p className="truncate text-[10px] text-accent">
            {roleShort}
          </p>
        </div>
      </div>
    </div>
  );
}

function SidebarLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      {...(href.startsWith("http")
        ? { target: "_blank", rel: "noreferrer" }
        : {})}
      className="link-underline inline-flex min-h-6 items-center text-dim"
    >
      {label}
    </a>
  );
}

export function Sidebar({ site }: { site: SiteContent }) {
  const { profile, ui } = site;

  return (
    <aside className="sidebar grid-bg" aria-label="Identity">
      <div className="flex items-center gap-3 px-4 py-3 lg:hidden">
        <Portrait profile={profile} roleShort={ui.sidebar.roleShort} compact />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-ink">
            {profile.name}
          </p>
          <p className="truncate text-xs text-dim">{profile.role}</p>
        </div>
        <span className="status-badge status-badge--open ml-auto">
          <span className="status-dot" aria-hidden="true" />
          {ui.status.open}
        </span>
      </div>

      <div className="hidden h-full flex-col px-8 py-7 lg:flex">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-accent">luis@dev:~$</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-dim">
              portfolio / 2026
            </p>
          </div>
          <div aria-hidden="true" className="flex gap-5">
            <span className="vertical-label">backend</span>
            <span className="vertical-label">rust · python</span>
          </div>
        </div>

        <div className="mt-5 flex justify-center">
          <Portrait profile={profile} roleShort={ui.sidebar.roleShort} />
        </div>

        <div className="mt-5">
          <h1 className="text-2xl font-semibold tracking-tight text-ink">
            {profile.name}
          </h1>
          <p className="mt-1 text-sm text-accent">{profile.role}</p>
          <p className="mt-2 text-xs leading-relaxed text-dim">
            {profile.headline}
          </p>
        </div>

        <div className="mt-5 space-y-3 text-xs">
          <div className="card">
            <p className="text-[10px] uppercase tracking-[0.18em] text-dim">
              {ui.sidebar.status}
            </p>
            <p className="mt-1 flex items-center gap-2 text-accent">
              <span className="status-dot" aria-hidden="true" />
              {ui.status.openToWork}
            </p>
            <p className="mt-1 text-dim">{ui.status.short}</p>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-dim">
              {ui.sidebar.basedIn}
            </p>
            <p className="mt-1 text-ink">{profile.location}</p>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-dim">
              {ui.sidebar.links}
            </p>
            <ul className="mt-1 space-y-1">
              {profile.links.map((link) => (
                <li key={link.href}>
                  <SidebarLink href={link.href} label={link.label} />
                </li>
              ))}
              <li>
                <SidebarLink
                  href={`mailto:${profile.email}`}
                  label={ui.common.email}
                />
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-auto pt-5">
          <blockquote className="border-l-2 border-[rgba(34,197,94,0.4)] pl-3 text-[11px] italic leading-relaxed text-dim">
            “{profile.quote}”
          </blockquote>
        </div>
      </div>
    </aside>
  );
}

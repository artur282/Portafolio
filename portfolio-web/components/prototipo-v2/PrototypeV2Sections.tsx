"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState, type CSSProperties, type MouseEvent as ReactMouseEvent } from "react";

import type { Locale, SiteContent } from "@/content/types";
import { publicPath } from "@/lib/paths";
import type { PrototypeV2Copy, PrototypeV2SectionKey } from "@/lib/prototipo-v2-copy";
import { BrandMark } from "./BrandMark";
import { CopyButton } from "./CopyButton";
import { DossierIcon } from "./DossierIcon";
import type { PrototypeV2ProjectId } from "@/lib/prototipo-v2-interactions";
import { DemoBench } from "./DemoBench";
import { FlagshipCase } from "./FlagshipCase";
import { ExpandableImage } from "./ImageLightbox";
import { InteractiveNoteReader } from "./InteractiveNoteReader";
import { StackLab } from "./StackLab";
import { SystemMap } from "./SystemMap";
import { V2Line, V2Reveal } from "./PrototypeV2Motion";
import { PrototypeV2Tour } from "./PrototypeV2Tour";

const ArchitectureExplorer = dynamic(
  () => import("./ArchitectureExplorer").then((mod) => mod.ArchitectureExplorer),
  {
    ssr: false,
    loading: () => (
      <div className="p2-arch-loading" role="status" aria-live="polite">
        <span className="p2-arch-loading-dot" aria-hidden="true" />
      </div>
    ),
  },
);

type Navigate = (section: PrototypeV2SectionKey) => void;

function SectionHeader({
  kicker,
  title,
  description,
}: {
  kicker: string;
  title: string;
  description: string;
}) {
  return (
    <header className="p2-section-head">
      <div className="p2-section-kicker">
        <span className="p2-kicker">{kicker}</span>
        <V2Line className="p2-section-rule" />
      </div>
      <V2Reveal as="h2" className="p2-section-title">
        {title}
      </V2Reveal>
      <V2Reveal as="p" className="p2-section-desc" delay={80}>
        {description}
      </V2Reveal>
    </header>
  );
}

function linkLabel(
  link: { kind: string; label: string; href: string },
  roadmapLabel: string,
) {
  if (link.kind === "roadmap") return roadmapLabel;
  if (link.href.includes("linkedin.com")) return "LinkedIn";
  if (link.href.includes("github.com")) return "GitHub";
  return link.label;
}

export function HeroSection({
  site,
  copy,
  locale,
  onNavigate,
}: {
  site: SiteContent;
  copy: PrototypeV2Copy;
  locale: Locale;
  onNavigate: Navigate;
}) {
  const words = site.profile.name.trim().split(/\s+/);
  const first = words[0] ?? site.profile.name;
  const rest = words.slice(1).join(" ");
  const availableCvs = site.profile.cv.flatMap((cv) =>
    cv.href ? [{ language: cv.language, href: cv.href }] : [],
  );

  const handleNavigate = (event: ReactMouseEvent<HTMLAnchorElement>, section: PrototypeV2SectionKey) => {
    event.preventDefault();
    onNavigate(section);
  };

  return (
    <section className="p2-hero" id="p2-top" aria-labelledby="p2-hero-title">
      <div className="p2-container p2-hero-grid">
        <div className="p2-hero-copy">
          <p className="p2-eyebrow p2-hero-eyebrow">
            <span className="p2-eyebrow-rule" aria-hidden="true" />
            {copy.hero.eyebrow}
          </p>

          <h1 className="p2-hero-name" id="p2-hero-title">
            <span className="p2-hero-line p2-hero-line--first" style={{ "--line": 0 } as CSSProperties}>
              {first}
            </span>
            {rest ? (
              <span className="p2-hero-line p2-hero-line--last" style={{ "--line": 1 } as CSSProperties}>
                {rest}
              </span>
            ) : null}
          </h1>

          <p className="p2-hero-role">{site.profile.role}</p>
          <p className="p2-hero-headline">{site.profile.headline}</p>
          <p className="p2-hero-lead">{site.profile.summary[0]}</p>

          <div className="p2-hero-actions">
            <a
              className="p2-btn p2-btn--primary"
              href="#p2-projects"
              onClick={(event) => handleNavigate(event, "projects")}
            >
              {copy.hero.ctaProjects} <DossierIcon name="arrowRight" size={16} />
            </a>
            <PrototypeV2Tour locale={locale} />
            <a
              className="p2-btn p2-btn--ghost"
              href="#p2-contact"
              onClick={(event) => handleNavigate(event, "contact")}
            >
              {copy.hero.ctaContact}
            </a>
            {availableCvs.length > 0 ? (
              <span className="p2-hero-cvs">
                {availableCvs.map((cv) => (
                  <a
                    key={cv.language}
                    className="p2-text-link p2-hero-cv"
                    href={publicPath(cv.href)}
                    download
                  >
                    <DossierIcon name="download" size={15} /> CV {cv.language}
                  </a>
                ))}
              </span>
            ) : null}
          </div>

          <div className="p2-hero-foot">
            <span className="p2-avail">
              <i aria-hidden="true" />
              {site.ui.status.openToWork}
            </span>
            <a
              className="p2-scroll-cue"
              href="#p2-profile"
              onClick={(event) => handleNavigate(event, "profile")}
            >
              {copy.hero.scrollCue}
              <DossierIcon name="arrowUp" size={14} />
            </a>
          </div>
        </div>

        <div className="p2-hero-map">
          <SystemMap copy={copy} onNavigate={onNavigate} />
        </div>
      </div>
    </section>
  );
}

export function ProfileSection({
  site,
  copy,
}: {
  site: SiteContent;
  copy: PrototypeV2Copy;
}) {
  const { profile } = site;

  return (
    <section
      id="p2-profile"
      data-p2-section="profile"
      className="p2-section p2-profile"
      aria-labelledby="p2-profile-title"
    >
      <div className="p2-container">
        <div className="p2-section-kicker">
          <span className="p2-kicker">{copy.profile.kicker}</span>
          <V2Line className="p2-section-rule" />
        </div>

        <V2Reveal as="h2" className="p2-profile-quote" id="p2-profile-title">
          <span className="p2-quote-mark" aria-hidden="true">
            “
          </span>
          {profile.quote}
        </V2Reveal>

        <div className="p2-profile-grid">
          <div className="p2-profile-main">
            <p className="p2-label">{copy.profile.focusLabel}</p>
            <V2Reveal as="p" className="p2-profile-lead" delay={40}>
              {profile.summary[0]}
            </V2Reveal>

            <p className="p2-label p2-label--spaced">{copy.profile.backgroundLabel}</p>
            {profile.summary.slice(1).map((paragraph, index) => (
              <V2Reveal as="p" className="p2-profile-body" key={paragraph} delay={index * 70}>
                {paragraph}
              </V2Reveal>
            ))}
          </div>

          <V2Reveal as="aside" className="p2-sheet" variant="right" delay={120}>
            <header className="p2-sheet-head">
              <div>
                <p className="p2-sheet-title">{copy.profile.sheetTitle}</p>
                <p className="p2-sheet-role">{profile.role}</p>
              </div>
              <DossierIcon name="profile" size={20} />
            </header>

            <dl className="p2-sheet-body">
              <div className="p2-sheet-row">
                <dt>{site.ui.sidebar.status}</dt>
                <dd>
                  <span className="p2-avail p2-avail--inline">
                    <i aria-hidden="true" />
                    {site.ui.status.openToWork}
                  </span>
                </dd>
              </div>
              <div className="p2-sheet-row">
                <dt>{site.ui.common.email}</dt>
                <dd>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </dd>
              </div>
              <div className="p2-sheet-row">
                <dt>{site.ui.about.languages}</dt>
                <dd>
                  <ul className="p2-sheet-list">
                    {profile.languages.map((language) => (
                      <li key={language.label}>
                        <span>{language.label}</span>
                        <span>{language.level}</span>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div className="p2-sheet-row">
                <dt>{site.ui.sidebar.links}</dt>
                <dd>
                  <ul className="p2-sheet-links">
                    {profile.links.map((link) => (
                      <li key={link.href}>
                        <a href={link.href} target="_blank" rel="noreferrer">
                          <span>{linkLabel(link, site.ui.common.roadmap)}</span>
                          <DossierIcon name="external" size={13} />
                        </a>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div className="p2-sheet-row">
                <dt>{site.ui.common.cv}</dt>
                <dd>
                  <ul className="p2-sheet-list">
                    {profile.cv.map((cv) => (
                      <li key={cv.language}>
                        <span>{cv.language}</span>
                        {cv.href ? (
                          <a href={publicPath(cv.href)} download>
                            {copy.contact.download} <DossierIcon name="download" size={12} />
                          </a>
                        ) : (
                          <span>{copy.contact.pending}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                  <p className="p2-sheet-note">{copy.profile.cvNote}</p>
                </dd>
              </div>
            </dl>
          </V2Reveal>
        </div>

        <div className="p2-profile-how">
          <div className="p2-profile-principles">
            <p className="p2-label">{site.ui.about.howIWork}</p>
            <div className="p2-principles">
              {profile.workingStyle.map((line, index) => (
                <V2Reveal as="article" className="p2-principle" key={line} delay={index * 70}>
                  <span className="p2-principle-num p2-mono">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p>{line}</p>
                </V2Reveal>
              ))}
            </div>
          </div>

          <div className="p2-profile-now">
            <V2Reveal className="p2-now-block" delay={80}>
              <p className="p2-label">{site.ui.about.rightNow}</p>
              <p>{site.ui.about.rightNowBody}</p>
            </V2Reveal>
            <V2Reveal className="p2-now-block" delay={150}>
              <p className="p2-label">{site.ui.about.focus}</p>
              <p>{site.ui.about.focusBody}</p>
            </V2Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function getProjectMedia(projectId: string, demos: SiteContent["demos"]) {
  const demo = demos.find((item) => item.id === projectId);
  const image = demo?.media.find((item) => item.kind === "image");
  if (!image) return null;
  return {
    src: image.src,
    alt: image.alt,
    caption: image.caption,
    width: image.width ?? 900,
    height: image.height ?? 600,
    portrait: (image.height ?? 0) > (image.width ?? 0),
  };
}

export function ProjectsSection({
  site,
  copy,
  locale,
}: {
  site: SiteContent;
  copy: PrototypeV2Copy;
  locale: Locale;
}) {
  return (
    <section
      id="p2-projects"
      data-p2-section="projects"
      className="p2-section p2-projects"
      aria-labelledby="p2-projects-title"
    >
      <div className="p2-container">
        <div id="p2-projects-title">
          <SectionHeader
            kicker={copy.projects.kicker}
            title={copy.projects.title}
            description={site.sections.projects.description}
          />
        </div>

        <FlagshipCase locale={locale} />

        <div className="p2-cases">
          {site.projects.map((project, index) => {
            const media = getProjectMedia(project.id, site.demos);
            const clone = project.cloneUrl ? `git clone ${project.cloneUrl}` : null;
            return (
              <article
                key={project.id}
                id={`p2-project-${project.id}`}
                className={`p2-case${index % 2 === 1 ? " p2-case--flip" : ""}`}
              >
                <header className="p2-case-head">
                  <div className="p2-case-top">
                    <span className="p2-case-index p2-mono">
                      {String(index + 1).padStart(2, "0")} / {copy.projects.caseLabel}
                    </span>
                    <span className="p2-case-status">{project.statusLabel}</span>
                    <span className="p2-case-period p2-mono">{project.period}</span>
                  </div>
                  <V2Reveal as="h3" className="p2-case-name">
                    {project.name}
                  </V2Reveal>
                  <p className="p2-case-kind">{project.kind}</p>
                  <V2Reveal as="p" className="p2-case-pitch" delay={60}>
                    {project.pitch}
                  </V2Reveal>
                </header>

                <div className="p2-case-grid">
                  <div className="p2-case-main">
                    <V2Reveal as="p" className="p2-case-desc">
                      {project.description}
                    </V2Reveal>

                    <ArchitectureExplorer
                      key={`${locale}-${project.id}`}
                      projectId={project.id as PrototypeV2ProjectId}
                      copy={copy}
                      locale={locale}
                    />

                    <div className="p2-case-stack">
                      <p className="p2-label">{copy.projects.stackLabel}</p>
                      <ul className="p2-tag-list">
                        {project.stack.map((tech) => (
                          <li key={tech}>{tech}</li>
                        ))}
                      </ul>
                    </div>

                    {project.metrics.length > 0 ? (
                      <div className="p2-case-metrics">
                        <p className="p2-label">{copy.projects.metricsLabel}</p>
                        <dl className="p2-metrics">
                          {project.metrics.map((metric, metricIndex) => (
                            <div
                              key={metric.label}
                              style={{ "--i": metricIndex } as CSSProperties}
                            >
                              <dt>{metric.label}</dt>
                              <dd className={metric.value === null ? "is-pending" : undefined}>
                                {metric.value ?? site.ui.common.pending}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    ) : null}

                    <footer className="p2-case-actions">
                      <div className="p2-case-buttons">
                        {project.links.map((link) => (
                          <a
                            key={link.href}
                            className="p2-text-link"
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                          >
                            <DossierIcon
                              name={link.kind === "repository" ? "repo" : "download"}
                              size={14}
                            />
                            {link.label}
                            <DossierIcon name="external" size={12} />
                          </a>
                        ))}
                      </div>

                      {clone ? (
                        <div className="p2-clone-row">
                          <code>{clone}</code>
                          <CopyButton
                            value={clone}
                            idleLabel={copy.projects.cloneLabel}
                            copiedLabel={copy.projects.copied}
                            failedLabel={copy.projects.copyFailed}
                          />
                        </div>
                      ) : null}
                    </footer>
                  </div>

                  <aside className="p2-case-side">
                    {media ? (
                      <V2Reveal className="p2-case-figure-wrap" variant="scale" delay={80}>
                        <ExpandableImage
                          src={media.src}
                          alt={media.alt}
                          width={media.width}
                          height={media.height}
                          caption={media.caption}
                          meta={`FIG. ${String(index + 1).padStart(2, "0")}`}
                          portrait={media.portrait}
                          sizes="(max-width: 900px) 92vw, 440px"
                          labels={copy.media}
                          figureClassName={`p2-case-figure${media.portrait ? " is-portrait" : ""}`}
                        />
                      </V2Reveal>
                    ) : (
                      <V2Reveal as="div" className="p2-case-plate" variant="fade" delay={80}>
                        <div className="p2-case-plate-inner">
                          <Image
                            src={publicPath("/demos/oxidezap.png")}
                            alt={project.name}
                            width={96}
                            height={96}
                          />
                          <span className="p2-mono">{project.id.toUpperCase()}</span>
                        </div>
                        <p>{copy.projects.noMedia}</p>
                      </V2Reveal>
                    )}
                  </aside>
                </div>
              </article>
            );
          })}
        </div>

        <p className="p2-section-note">{site.ui.projects.metricsNote}</p>
      </div>
    </section>
  );
}

export function DemosSection({
  site,
  copy,
}: {
  site: SiteContent;
  copy: PrototypeV2Copy;
}) {
  return (
    <section
      id="p2-demos"
      data-p2-section="demos"
      className="p2-section p2-demos p2-section--tinted"
      aria-labelledby="p2-demos-title"
    >
      <div className="p2-container">
        <div id="p2-demos-title">
          <SectionHeader
            kicker={copy.demos.kicker}
            title={copy.demos.title}
            description={site.sections.demos.description}
          />
        </div>
        <DemoBench site={site} copy={copy} />
      </div>
    </section>
  );
}

export function StackSection({
  site,
  copy,
}: {
  site: SiteContent;
  copy: PrototypeV2Copy;
}) {
  return (
    <section
      id="p2-stack"
      data-p2-section="stack"
      className="p2-section p2-stack"
      aria-labelledby="p2-stack-title"
    >
      <div className="p2-container">
        <div id="p2-stack-title">
          <SectionHeader
            kicker={copy.stack.kicker}
            title={copy.stack.title}
            description={site.sections.skills.description}
          />
        </div>
        <StackLab site={site} copy={copy} />
        <p className="p2-section-note">{copy.stack.note}</p>
      </div>
    </section>
  );
}

export function ExperienceSection({
  site,
  copy,
}: {
  site: SiteContent;
  copy: PrototypeV2Copy;
}) {
  return (
    <section
      id="p2-experience"
      data-p2-section="experience"
      className="p2-section p2-experience p2-section--tinted"
      aria-labelledby="p2-experience-title"
    >
      <div className="p2-container">
        <div id="p2-experience-title">
          <SectionHeader
            kicker={copy.experience.kicker}
            title={copy.experience.title}
            description={site.sections.experience.description}
          />
        </div>
        <div className="p2-timeline">
          {site.experience.map((job, index) => (
            <V2Reveal
              as="article"
              className={`p2-job${job.current ? " is-current" : ""}`}
              key={job.id}
              delay={index * 50}
            >
              <div className="p2-job-rail" aria-hidden="true">
                <span className="p2-job-dot" />
              </div>
              <div className="p2-job-period">
                <p className="p2-mono">{job.period}</p>
                {job.current ? (
                  <span className="p2-badge p2-badge--current">{copy.experience.current}</span>
                ) : null}
              </div>
              <div className="p2-job-body">
                <h3 className="p2-job-company">{job.company}</h3>
                <p className="p2-job-role">
                  {job.role} <span aria-hidden="true">·</span>{" "}
                  <span className="p2-job-loc">{job.location}</span>
                </p>
                <div className="p2-job-impact">
                  <span className="p2-job-impact-label p2-mono">{copy.experience.impactLabel}</span>
                  <p>{job.impact}</p>
                </div>
                <ul className="p2-job-bullets">
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <ul className="p2-tag-list p2-job-stack">
                  {job.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </div>
            </V2Reveal>
          ))}
        </div>
        <div className="p2-evidence">
          <header className="p2-evidence-head">
            <div>
              <p className="p2-kicker">{copy.experience.evidenceKicker}</p>
              <h3>{copy.experience.evidenceTitle}</h3>
            </div>
            <p>{copy.experience.evidenceNote}</p>
          </header>
          <div className="p2-evidence-grid">
            {site.evidence.map((item, index) => (
              <V2Reveal as="article" className="p2-evidence-card" key={item.label} delay={index * 50}>
                <strong>{item.value}</strong>
                <span className="p2-evidence-label">{item.label}</span>
                <p>{item.detail}</p>
                <a className="p2-text-link" href={item.href} target="_blank" rel="noreferrer">
                  {copy.experience.sourceLabel} <DossierIcon name="external" size={12} />
                </a>
              </V2Reveal>
            ))}
          </div>
        </div>
        <p className="p2-section-note">{copy.experience.note}</p>
      </div>
    </section>
  );
}

export function BlogSection({
  site,
  copy,
  locale,
}: {
  site: SiteContent;
  copy: PrototypeV2Copy;
  locale: Locale;
}) {
  const notePosts = site.posts.filter((post) => post.noteId !== undefined);
  const plannedPosts = site.posts.filter((post) => post.noteId === undefined);
  const allTags = Array.from(new Set(notePosts.flatMap((post) => post.tags)));
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const visiblePosts = activeTag
    ? notePosts.filter((post) => post.tags.includes(activeTag))
    : notePosts;

  return (
    <section
      id="p2-blog"
      data-p2-section="blog"
      className="p2-section p2-blog"
      aria-labelledby="p2-blog-title"
    >
      <div className="p2-container">
        <div id="p2-blog-title">
          <SectionHeader
            kicker={copy.blog.kicker}
            title={copy.blog.title}
            description={copy.blog.description}
          />
        </div>
        <div className="p2-note-archive">
          <div className="p2-note-archive-bar">
            <div className="p2-note-filters" role="group" aria-label={copy.blog.filterLabel}>
              <button
                type="button"
                className={`p2-note-filter${activeTag === null ? " is-active" : ""}`}
                aria-pressed={activeTag === null}
                onClick={() => setActiveTag(null)}
              >
                {copy.blog.allFilter}
              </button>
              {allTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className={`p2-note-filter${activeTag === tag ? " is-active" : ""}`}
                  aria-pressed={activeTag === tag}
                  onClick={() => setActiveTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
            <div className="p2-note-archive-meta">
              <span className="p2-mono">
                {visiblePosts.length} / {notePosts.length} {copy.blog.resultsLabel}
              </span>
              <a
                className="p2-text-link"
                href={publicPath("/rss.xml")}
                target="_blank"
                rel="noreferrer"
              >
                {copy.blog.rssLabel} <DossierIcon name="external" size={12} />
              </a>
            </div>
          </div>
          <p className="p2-note-archive-hint">{copy.blog.archiveHint}</p>
        </div>
        <div className="p2-notes-grid">
          {visiblePosts.map((post) =>
            post.noteId ? (
              <InteractiveNoteReader
                key={post.id}
                locale={locale}
                noteId={post.noteId}
                title={post.title}
                summary={post.summary}
                date={post.date}
                stackLabel={`MDX · ${post.tags.join(" · ")}`}
              />
            ) : null,
          )}
        </div>
        {plannedPosts.length > 0 ? (
          <div className="p2-posts">
            {plannedPosts.map((post, plannedIndex) => (
              <V2Reveal as="article" className="p2-post" key={post.id} delay={plannedIndex * 80}>
                <span className="p2-post-index p2-mono">
                  {String(site.posts.findIndex((item) => item.id === post.id) + 1).padStart(2, "0")}
                </span>
                <div className="p2-post-main">
                  <div className="p2-post-meta">
                    <span className="p2-badge p2-badge--planned">
                      {post.status === "planned" ? copy.blog.planned : site.ui.blog.planned}
                    </span>
                    <span className="p2-mono">{post.date}</span>
                  </div>
                  <h3 className="p2-post-title">{post.title}</h3>
                  <p className="p2-post-summary">{post.summary}</p>
                  <ul className="p2-post-tags">
                    {post.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
                <div className="p2-post-side">
                  {post.href ? (
                    <a className="p2-text-link" href={post.href} target="_blank" rel="noreferrer">
                      {copy.blog.read} <DossierIcon name="external" size={13} />
                    </a>
                  ) : (
                    <DossierIcon name="blog" size={24} />
                  )}
                </div>
              </V2Reveal>
            ))}
          </div>
        ) : null}
        <p className="p2-section-note">{copy.blog.note}</p>
      </div>
    </section>
  );
}

export function ContactSection({
  site,
  copy,
}: {
  site: SiteContent;
  copy: PrototypeV2Copy;
}) {
  const { profile } = site;

  return (
    <section
      id="p2-contact"
      data-p2-section="contact"
      className="p2-contact"
      aria-labelledby="p2-contact-title"
    >
      <div className="p2-container p2-contact-grid">
        <div className="p2-contact-main">
          <div className="p2-section-kicker p2-section-kicker--dark">
            <span className="p2-kicker">{copy.contact.kicker}</span>
            <V2Line className="p2-section-rule" />
          </div>
          <V2Reveal as="h2" className="p2-contact-title" id="p2-contact-title">
            {copy.contact.title}
          </V2Reveal>
          <V2Reveal as="p" className="p2-contact-desc" delay={80}>
            {site.sections.contact.description}
          </V2Reveal>

          <div className="p2-contact-actions">
            <a className="p2-btn p2-btn--coral" href={`mailto:${profile.email}`}>
              {copy.contact.emailCta} <DossierIcon name="arrowRight" size={16} />
            </a>
            <CopyButton
              value={profile.email}
              idleLabel={copy.contact.copyEmail}
              copiedLabel={copy.contact.copied}
              failedLabel={copy.contact.copyFailed}
              className="p2-copy-btn p2-copy-btn--dark"
            />
          </div>

          <div className="p2-contact-avail">
            <span className="p2-contact-label p2-mono">{copy.contact.availabilityLabel}</span>
            <span className="p2-avail p2-avail--dark">
              <i aria-hidden="true" />
              {site.ui.status.openToWork}
            </span>
          </div>
        </div>

        <div className="p2-contact-side">
          <V2Reveal className="p2-contact-block" delay={80}>
            <p className="p2-contact-label p2-mono">{copy.contact.linksTitle}</p>
            <a className="p2-contact-email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <ul className="p2-contact-links">
              {profile.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noreferrer">
                    <span>{linkLabel(link, site.ui.common.roadmap)}</span>
                    <DossierIcon name="external" size={14} />
                  </a>
                </li>
              ))}
            </ul>
          </V2Reveal>

          <V2Reveal className="p2-contact-block" delay={140}>
            <p className="p2-contact-label p2-mono">{copy.contact.cvTitle}</p>
            <ul className="p2-contact-cv">
              {profile.cv.map((cv) => (
                <li key={cv.language}>
                  <span className="p2-mono">{cv.language}</span>
                  {cv.href ? (
                    <a href={publicPath(cv.href)} download>
                      {copy.contact.download} <DossierIcon name="download" size={13} />
                    </a>
                  ) : (
                    <span>{copy.contact.pending}</span>
                  )}
                </li>
              ))}
            </ul>
            <p className="p2-contact-note">{copy.contact.cvNote}</p>
          </V2Reveal>
        </div>
      </div>
    </section>
  );
}

export function DossierFooter({
  copy,
  onBackTop,
}: {
  copy: PrototypeV2Copy;
  onBackTop: () => void;
}) {
  return (
    <footer className="p2-footer">
      <div className="p2-container p2-footer-inner">
        <div className="p2-footer-brand">
          <BrandMark size={26} />
          <div>
            <p className="p2-footer-name">Luis Cruz</p>
            <p className="p2-footer-role">{copy.footer.role}</p>
          </div>
        </div>
        <p className="p2-footer-note p2-mono">{copy.footer.note}</p>
        <button type="button" className="p2-footer-top" onClick={onBackTop}>
          {copy.footer.backTop} <DossierIcon name="arrowUp" size={14} />
        </button>
      </div>
    </footer>
  );
}

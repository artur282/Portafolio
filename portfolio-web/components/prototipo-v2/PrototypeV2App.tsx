"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import type { Locale, NoteId, SiteContent } from "@/content/types";
import {
  PROTOTYPE_V2_COPY,
  PROTOTYPE_V2_SECTIONS,
  type PrototypeV2SectionKey,
} from "@/lib/prototipo-v2-copy";
import { BrandMark } from "./BrandMark";
import { CommandPalette } from "./CommandPalette";
import { DossierIcon } from "./DossierIcon";
import { useV2ReducedMotion } from "./PrototypeV2Motion";
import {
  BlogSection,
  ContactSection,
  DemosSection,
  DossierFooter,
  ExperienceSection,
  HeroSection,
  ProfileSection,
  ProjectsSection,
  StackSection,
} from "./PrototypeV2Sections";

const LANGUAGES: Array<{ id: Locale; label: string; code: string }> = [
  { id: "es", label: "Español", code: "ES" },
  { id: "en", label: "English", code: "EN" },
  { id: "de", label: "Deutsch", code: "DE" },
];

export function PrototypeV2App({
  content,
}: {
  content: Record<Locale, SiteContent>;
}) {
  const [locale, setLocale] = useState<Locale>("es");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<PrototypeV2SectionKey | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useV2ReducedMotion();

  const site = content[locale];
  const copy = PROTOTYPE_V2_COPY[locale];
  const sections = PROTOTYPE_V2_SECTIONS[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    if (!hash.startsWith("p2-")) return;
    const key = hash.slice(3) as PrototypeV2SectionKey;
    if (!PROTOTYPE_V2_SECTIONS.es.includes(key)) return;
    const timer = window.setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: "auto", block: "start" });
      setActiveSection(key);
    }, 80);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      root.style.setProperty("--p2-progress", progress.toFixed(4));
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-p2-section]"),
    );
    if (elements.length === 0) return;
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          const key = visible.target.getAttribute("data-p2-section") as PrototypeV2SectionKey | null;
          if (key) setActiveSection(key);
          return;
        }
        const bandTop = window.innerHeight * 0.32;
        const bandBottom = window.innerHeight * 0.48;
        const stillInside = elements.some((element) => {
          const rect = element.getBoundingClientRect();
          return rect.top <= bandBottom && rect.bottom >= bandTop;
        });
        if (!stillInside) setActiveSection(null);
      },
      { rootMargin: "-32% 0px -52% 0px", threshold: [0, 0.15, 0.35] },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth > 900) setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    window.addEventListener("resize", handleResize);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileOpen]);

  const scrollToTop = useCallback(() => {
    setMobileOpen(false);
    setActiveSection(null);
    window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" });
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
  }, [reducedMotion]);

  const navigateTo = useCallback(
    (section: PrototypeV2SectionKey) => {
      setMobileOpen(false);
      setActiveSection(section);
      const target = document.getElementById(`p2-${section}`);
      if (!target) return;
      const distance = Math.abs(target.getBoundingClientRect().top);
      target.scrollIntoView({
        behavior: reducedMotion || distance > 3200 ? "instant" : "smooth",
        block: "start",
      });
      if (window.location.hash !== `#p2-${section}`) {
        window.history.replaceState(null, "", `#p2-${section}`);
      }
    },
    [reducedMotion],
  );

  const handleAnchor = (
    event: React.MouseEvent<HTMLAnchorElement>,
    section: PrototypeV2SectionKey,
  ) => {
    event.preventDefault();
    navigateTo(section);
  };

  const openProject = useCallback(
    (projectId: string) => {
      setMobileOpen(false);
      setActiveSection("projects");
      const target = document.getElementById(`p2-project-${projectId}`);
      if (!target) return;
      const distance = Math.abs(target.getBoundingClientRect().top);
      target.scrollIntoView({
        behavior: reducedMotion || distance > 3200 ? "instant" : "smooth",
        block: "start",
      });
      window.history.replaceState(null, "", `#p2-project-${projectId}`);
    },
    [reducedMotion],
  );

  const openNote = useCallback(
    (noteId: NoteId) => {
      setMobileOpen(false);
      setActiveSection("blog");
      const target = document.getElementById(`note-${noteId}`);
      if (target) {
        const distance = Math.abs(target.getBoundingClientRect().top);
        target.scrollIntoView({
          behavior: reducedMotion || distance > 3200 ? "instant" : "smooth",
          block: "center",
        });
      }
      const hash = `#note-${noteId}`;
      if (window.location.hash !== hash) {
        window.history.replaceState(null, "", hash);
      }
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    },
    [reducedMotion],
  );

  return (
    <div className="p2-root" ref={rootRef}>
      <a className="p2-skip" href="#p2-main">
        {copy.nav.skip}
      </a>

      <header className="p2-header">
        <div className="p2-header-inner">
          <a
            className="p2-brand"
            href="#p2-top"
            aria-label={`${site.profile.name} — ${copy.brand.role}`}
            onClick={(event) => {
              event.preventDefault();
              scrollToTop();
            }}
          >
            <BrandMark size={30} />
            <span className="p2-brand-text">
              <span className="p2-brand-name">{site.profile.name}</span>
              <span className="p2-brand-role p2-mono">{copy.brand.role}</span>
            </span>
          </a>

          <nav className="p2-nav" aria-label={copy.nav.menu}>
            {sections.map((section, index) => (
              <a
                key={section}
                href={`#p2-${section}`}
                className={`p2-nav-link${activeSection === section ? " is-active" : ""}`}
                aria-current={activeSection === section ? "location" : undefined}
                onClick={(event) => handleAnchor(event, section)}
              >
                <span className="p2-nav-num p2-mono">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {copy.nav[section]}
              </a>
            ))}
          </nav>

          <div className="p2-header-tools">
            <button
              type="button"
              className="p2-search-trigger"
              aria-label={copy.search.open}
              onClick={() => setPaletteOpen(true)}
            >
              <DossierIcon name="search" size={16} />
              <span className="p2-search-trigger-label p2-mono">{copy.search.open}</span>
              <kbd className="p2-search-kbd p2-mono">⌘K</kbd>
            </button>
            <div className="p2-lang" role="group" aria-label={copy.nav.language}>
              {LANGUAGES.map((language) => (
                <button
                  key={language.id}
                  type="button"
                  className={`p2-lang-btn${locale === language.id ? " is-active" : ""}`}
                  aria-pressed={locale === language.id}
                  aria-label={language.label}
                  onClick={() => setLocale(language.id)}
                >
                  {language.code}
                </button>
              ))}
            </div>
            <a
              className="p2-btn p2-btn--small p2-btn--primary p2-header-cta"
              href="#p2-contact"
              onClick={(event) => handleAnchor(event, "contact")}
            >
              {copy.nav.contactCta}
            </a>
            <button
              type="button"
              className="p2-menu-btn"
              aria-expanded={mobileOpen}
              aria-controls="p2-mobile-menu"
              aria-label={mobileOpen ? copy.nav.closeMenu : copy.nav.openMenu}
              onClick={() => setMobileOpen((current) => !current)}
            >
              <span className={`p2-menu-icon${mobileOpen ? " is-open" : ""}`} aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
        <div className="p2-progress" aria-hidden="true">
          <span />
        </div>
      </header>

      {paletteOpen ? (
        <CommandPalette
          open
          onClose={() => setPaletteOpen(false)}
          site={site}
          copy={copy}
          sections={sections}
          locale={locale}
          onNavigate={navigateTo}
          onOpenProject={openProject}
          onOpenNote={openNote}
        />
      ) : null}

      {mobileOpen ? (
        <div className="p2-mobile-menu" id="p2-mobile-menu">
          <nav className="p2-mobile-nav" aria-label={copy.nav.menu}>
            {sections.map((section, index) => (
              <a
                key={section}
                href={`#p2-${section}`}
                className={activeSection === section ? "is-active" : undefined}
                onClick={(event) => handleAnchor(event, section)}
              >
                <span className="p2-mono">{String(index + 1).padStart(2, "0")}</span>
                <span>{copy.nav[section]}</span>
                <DossierIcon name="arrowRight" size={18} />
              </a>
            ))}
          </nav>
          <a
            className="p2-btn p2-btn--primary p2-btn--wide"
            href="#p2-contact"
            onClick={(event) => handleAnchor(event, "contact")}
          >
            {copy.nav.contactCta} <DossierIcon name="arrowRight" size={16} />
          </a>
        </div>
      ) : null}

      <main id="p2-main">
        <HeroSection site={site} copy={copy} locale={locale} onNavigate={navigateTo} />
        <ProfileSection site={site} copy={copy} />
        <ProjectsSection site={site} copy={copy} locale={locale} />
        <DemosSection site={site} copy={copy} />
        <StackSection site={site} copy={copy} />
        <ExperienceSection site={site} copy={copy} />
        <BlogSection site={site} copy={copy} locale={locale} />
        <ContactSection site={site} copy={copy} />
      </main>

      <DossierFooter copy={copy} onBackTop={scrollToTop} />
    </div>
  );
}

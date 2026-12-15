"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from "react";

import { getSiteContent, getTerminalCopy } from "@/content";
import {
  LOCALES,
  LOCALE_LABELS,
  localizePath,
  switchLocalePath,
  type Locale,
} from "@/lib/i18n";
import { completeInput } from "@/lib/complete";
import { SECTIONS } from "@/lib/sections";
import {
  COMMANDS,
  VIRTUAL_FILES,
  runCommand,
  type TerminalContext,
  type TerminalLineDraft,
  type Tone,
} from "@/lib/terminal";

interface LogLine extends TerminalLineDraft {
  id: number;
}

const TONE_CLASS: Record<Tone, string> = {
  text: "text-ink",
  command: "text-ink",
  accent: "text-accent",
  muted: "text-dim",
  error: "text-red-400",
  success: "text-accent",
};

const FILE_NAMES = VIRTUAL_FILES;

function commandCandidates(value: string): readonly string[] {
  const words = value.trimStart().split(/\s+/);

  if (words.length <= 1) {
    return COMMANDS;
  }

  return [...SECTIONS.map((section) => section.command), ...FILE_NAMES];
}

export function TerminalWindow({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const reduce = useReducedMotion();
  const bodyRef = useRef<HTMLElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const nextId = useRef(0);

  const site = getSiteContent(locale);
  const copy = getTerminalCopy(locale);

  const [lines, setLines] = useState<LogLine[]>([]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const [draft, setDraft] = useState("");
  const [lastPath, setLastPath] = useState(pathname);

  if (lastPath !== pathname) {
    setLastPath(pathname);
    setLines([]);
  }

  useEffect(() => {
    const body = bodyRef.current;

    if (!body) {
      return;
    }

    if (lines.length === 0) {
      body.scrollTop = 0;
      return;
    }

    body.scrollTop = body.scrollHeight;
  }, [lines]);

  useEffect(() => {
    const active = navRef.current?.querySelector('[aria-current="page"]');
    active?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [pathname]);

  function append(drafts: TerminalLineDraft[]) {
    if (drafts.length === 0) {
      return;
    }

    const stamped = drafts.map((line) => ({
      ...line,
      id: nextId.current++,
    }));

    setLines((previous) => [...previous, ...stamped]);
  }

  function execute(raw: string) {
    const value = raw.trim();

    if (value.length === 0) {
      return;
    }

    const nextHistory = [...history, value];
    setHistory(nextHistory);
    setHistoryIndex(null);
    setDraft("");
    setInput("");
    append([{ tone: "command", text: `luis@dev:~$ ${value}` }]);

    const context: TerminalContext = {
      sections: SECTIONS,
      site,
      copy,
      history: nextHistory,
      locale,
    };
    const outcome = runCommand(value, context);

    if (outcome.type === "clear") {
      setLines([]);
      return;
    }

    if (outcome.type === "navigate") {
      setLines([]);
      router.push(localizePath(locale, outcome.path));
      return;
    }

    append(outcome.lines);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    execute(input);
  }

  function walkHistory(direction: -1 | 1) {
    if (history.length === 0) {
      return;
    }

    if (direction === -1) {
      const nextIndex =
        historyIndex === null
          ? history.length - 1
          : Math.max(0, historyIndex - 1);

      if (historyIndex === null) {
        setDraft(input);
      }

      setHistoryIndex(nextIndex);
      setInput(history[nextIndex]);
      return;
    }

    if (historyIndex === null) {
      return;
    }

    const nextIndex = historyIndex + 1;

    if (nextIndex >= history.length) {
      setHistoryIndex(null);
      setInput(draft);
      return;
    }

    setHistoryIndex(nextIndex);
    setInput(history[nextIndex]);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      walkHistory(-1);
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      walkHistory(1);
      return;
    }

    if (event.key === "Tab") {
      event.preventDefault();
      setInput(completeInput(input, commandCandidates(input)));
    }
  }

  function handleBodyClick(event: MouseEvent<HTMLElement>) {
    if (!window.matchMedia("(pointer: fine)").matches) {
      return;
    }

    const target = event.target as HTMLElement;

    if (target.closest("a, button, input, summary")) {
      return;
    }

    inputRef.current?.focus();
  }

  return (
    <section
      className="terminal-window"
      aria-label={site.ui.nav.terminal}
    >
      <header className="flex items-center gap-3 border-b border-[rgba(34,197,94,0.22)] px-5 py-3">
        <span className="chrome-dot bg-mac-red" aria-hidden="true" />
        <span className="chrome-dot bg-mac-yellow" aria-hidden="true" />
        <span className="chrome-dot bg-mac-green" aria-hidden="true" />
        <p className="ml-2 truncate text-xs text-dim">
          luis@dev: ~/portfolio
        </p>
        <div className="ml-auto flex shrink-0 items-center gap-3">
          <p className="hidden items-center gap-2 text-[11px] text-dim sm:flex">
            <span className="status-dot" aria-hidden="true" />
            {site.ui.status.online}
          </p>
          <nav
            aria-label={site.ui.nav.language}
            className="flex items-center gap-1 rounded border border-[rgba(34,197,94,0.2)] p-0.5"
          >
            {LOCALES.map((item) => (
              <Link
                key={item}
                href={switchLocalePath(pathname, item)}
                aria-current={item === locale ? "true" : undefined}
                className={
                  item === locale
                    ? "inline-flex min-h-6 min-w-7 items-center justify-center rounded px-1.5 py-0.5 text-[10px] text-accent"
                    : "inline-flex min-h-6 min-w-7 items-center justify-center rounded px-1.5 py-0.5 text-[10px] text-dim hover:text-accent"
                }
              >
                {LOCALE_LABELS[item]}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <nav
        ref={navRef}
        aria-label={site.ui.nav.sections}
        className="flex items-center gap-2 overflow-x-auto border-b border-[rgba(34,197,94,0.22)] px-5 py-3"
      >
        <motion.div
          whileHover={reduce ? undefined : { y: -1 }}
          whileTap={reduce ? undefined : { scale: 0.97 }}
        >
          <button
            type="button"
            className="nav-button"
            onClick={() => execute("help")}
          >
            {site.ui.nav.help}
          </button>
        </motion.div>
        {SECTIONS.map((section) => {
          const href = localizePath(locale, section.path);
          const active =
            pathname === href ||
            (section.path !== "/" && pathname.startsWith(`${href}/`));

          return (
            <motion.div
              key={section.id}
              whileHover={reduce ? undefined : { y: -1 }}
              whileTap={reduce ? undefined : { scale: 0.97 }}
            >
              <Link
                href={href}
                className="nav-button"
                aria-current={active ? "page" : undefined}
              >
                {section.command}
              </Link>
            </motion.div>
          );
        })}
        <motion.div
          whileHover={reduce ? undefined : { y: -1 }}
          whileTap={reduce ? undefined : { scale: 0.97 }}
        >
          <button
            type="button"
            className="nav-button"
            onClick={() => setLines([])}
          >
            {site.ui.nav.clear}
          </button>
        </motion.div>
      </nav>

      <main
        id="terminal"
        ref={bodyRef}
        tabIndex={0}
        aria-label={site.ui.nav.output}
        className="terminal-body"
        onClick={handleBodyClick}
      >
        <div className="mx-auto w-full max-w-5xl">
          {children}

          {lines.length > 0 ? (
            <div
              role="log"
              aria-live="polite"
              aria-label={site.ui.nav.output}
              className="mt-4 text-sm"
            >
              {lines.map((item) => (
                <p
                  key={item.id}
                  className={`whitespace-pre-wrap break-words leading-[1.5] ${TONE_CLASS[item.tone]}`}
                >
                  {item.text.length > 0 ? item.text : "\u00a0"}
                </p>
              ))}
            </div>
          ) : null}
        </div>
      </main>

      <form
        className="prompt-bar"
        onSubmit={handleSubmit}
        aria-label={site.ui.nav.command}
      >
        <span className="shrink-0 text-sm" aria-hidden="true">
          <span className="prompt-user">luis@dev</span>
          <span className="text-dim">:</span>
          <span className="prompt-path">~</span>
          <span className="text-dim">$</span>
        </span>
        <label htmlFor="terminal-input" className="sr-only">
          {site.ui.nav.command}
        </label>
        <input
          id="terminal-input"
          ref={inputRef}
          className="terminal-input"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={copy.placeholder}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          aria-describedby="terminal-hint"
        />
        <span id="terminal-hint" className="hidden text-[10px] text-dim md:inline">
          {copy.hint}
        </span>
      </form>
    </section>
  );
}

import type {
  Locale,
  SiteContent,
  TerminalCopy,
} from "@/content/types";
import { parseCommand, suggest } from "@/lib/command";
import { findSection, type SectionDefinition } from "@/lib/sections";

export type Tone = "text" | "muted" | "accent" | "error" | "success" | "command";

export interface TerminalLineDraft {
  tone: Tone;
  text: string;
}

export type TerminalOutcome =
  | { type: "output"; lines: TerminalLineDraft[] }
  | { type: "navigate"; path: string }
  | { type: "clear" };

export interface TerminalContext {
  sections: readonly SectionDefinition[];
  site: SiteContent;
  copy: TerminalCopy;
  history: readonly string[];
  locale: Locale;
}

export const COMMANDS = [
  "help",
  "ls",
  "cd",
  "cat",
  "whoami",
  "pwd",
  "date",
  "cal",
  "echo",
  "history",
  "man",
  "neofetch",
  "cowsay",
  "ai",
  "blog",
  "clear",
  "sudo",
  "exit",
] as const;

export const VIRTUAL_FILES = [
  "about.md",
  "stack.txt",
  "contact.txt",
  "cv.txt",
  "projects.md",
] as const;

const line = (text: string, tone: Tone = "text"): TerminalLineDraft => ({
  tone,
  text,
});

const output = (lines: TerminalLineDraft[]): TerminalOutcome => ({
  type: "output",
  lines,
});

const NEOFETCH_ART = [
  "  .--------------.",
  "  |  portfolio   |",
  "  |   terminal   |",
  "  '--------------'",
  "         |",
  "    .----+----.",
  "    |  ~ $     |",
  "    '----------'",
];

const COW = [
  "        \\   ^__^",
  "         \\  (oo)\\_______",
  "            (__)\\       )\\/\\",
  "                ||----w |",
  "                ||     ||",
];

function weekdayLabels(locale: Locale): string[] {
  const monday = new Date(2024, 0, 1);
  const formatter = new Intl.DateTimeFormat(locale, { weekday: "short" });

  return Array.from({ length: 7 }, (_, index) =>
    formatter.format(new Date(monday.getFullYear(), monday.getMonth(), 1 + index)),
  );
}

function calendar(locale: Locale): TerminalLineDraft[] {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const monthLabel = new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
  }).format(now);

  const firstDay = new Date(year, month, 1);
  const offset = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [
    ...Array.from({ length: offset }, () => ""),
    ...Array.from({ length: daysInMonth }, (_, index) => String(index + 1)),
  ];

  const weeks: string[] = [];
  for (let index = 0; index < cells.length; index += 7) {
    weeks.push(
      cells
        .slice(index, index + 7)
        .map((cell) => cell.padStart(2, " "))
        .join(" "),
    );
  }

  return [
    line(monthLabel, "accent"),
    line(weekdayLabels(locale).map((label) => label.padEnd(2)).join(" "), "muted"),
    ...weeks.map((week) => line(week)),
  ];
}

function cow(message: string): TerminalLineDraft[] {
  const text = message.slice(0, 60);
  const border = "_".repeat(text.length + 2);

  return [
    line(` ${border}`),
    line(`| ${text} |`),
    line(` ${"-".repeat(text.length + 2)}`),
    ...COW.map((row) => line(row)),
  ];
}

function virtualFiles(
  context: TerminalContext,
): Record<string, TerminalLineDraft[]> {
  const { site, copy } = context;
  const { profile } = site;

  return {
    "about.md": [
      line(copy.files.aboutTitle, "accent"),
      line(""),
      ...profile.summary.map((paragraph) => line(paragraph)),
      line(""),
      line(copy.files.aboutHow, "accent"),
      line(""),
      ...profile.workingStyle.map((item) => line(`- ${item}`)),
      line(""),
      line(copy.files.aboutLanguages, "accent"),
      line(""),
      ...profile.languages.map((language) =>
        line(`- ${language.label} — ${language.level}`),
      ),
    ],
    "stack.txt": [
      line(copy.files.stackTitle, "accent"),
      line(""),
      ...site.skillGroups.map((group) =>
        line(`${group.category}: ${group.items.join(", ")}`),
      ),
    ],
    "contact.txt": [
      line(copy.files.contactTitle, "accent"),
      line(""),
      line(`${copy.files.contactEmail.padEnd(12)} ${profile.email}`),
      line(`${copy.files.contactLocation.padEnd(12)} ${profile.location}`),
      line(`${copy.files.contactStatus.padEnd(12)} ${profile.availability}`),
      line(""),
      ...profile.links.map((link) => line(`${link.label}: ${link.href}`, "muted")),
    ],
    "cv.txt": [
      line(copy.files.cvTitle, "accent"),
      line(""),
      ...profile.cv.map((file) =>
        line(
          `${file.language}: ${file.href ? file.href : copy.files.cvPending}`,
          "muted",
        ),
      ),
      line(""),
      line(copy.files.cvNote, "muted"),
    ],
    "projects.md": [
      line(copy.files.projectsTitle, "accent"),
      ...site.projects.flatMap((project) => [
        line(""),
        line(`## ${project.name}`, "accent"),
        line(`${copy.files.projectsStatus}: ${project.statusLabel}`, "muted"),
        ...project.links.map((link) =>
          line(`${link.label}: ${link.href}`, "muted"),
        ),
      ]),
    ],
  };
}

function helpCommand(copy: TerminalCopy): TerminalOutcome {
  return output([
    line(copy.help.title, "accent"),
    line(""),
    ...copy.help.commands.map((command) =>
      line(`  ${command.command.padEnd(11)} ${command.description}`),
    ),
    line(""),
    line(`${copy.help.filesLabel}: ${VIRTUAL_FILES.join(", ")}`, "muted"),
    line(copy.help.hint, "muted"),
  ]);
}

function listCommand(context: TerminalContext): TerminalOutcome {
  const { copy, site } = context;

  return output([
    line(copy.ls.title, "accent"),
    line(""),
    ...context.sections.map((section) =>
      line(
        `  ${section.command.padEnd(12)} ${site.sections[section.id].description}`,
      ),
    ),
    line(""),
    line(`${copy.ls.filesLabel}: ${VIRTUAL_FILES.join(", ")}`, "muted"),
    line(copy.ls.hint, "muted"),
  ]);
}

function changeDirectory(
  argument: string | undefined,
  context: TerminalContext,
): TerminalOutcome {
  const { copy } = context;

  if (!argument) {
    return output([line(copy.errors.missingArg, "error")]);
  }

  const section = findSection(argument);

  if (section) {
    return { type: "navigate", path: section.path };
  }

  const close = suggest(
    argument,
    context.sections.map((item) => item.command),
  );

  return output([
    line(copy.errors.noSection(argument), "error"),
    close
      ? line(copy.errors.didYouMean(close), "muted")
      : line(copy.errors.tryLs, "muted"),
  ]);
}

function catCommand(
  argument: string | undefined,
  context: TerminalContext,
): TerminalOutcome {
  const { copy } = context;

  if (!argument) {
    return output([
      line(copy.errors.missingFile, "error"),
      line(copy.errors.available(VIRTUAL_FILES.join(", ")), "muted"),
    ]);
  }

  const file = virtualFiles(context)[argument];

  if (!file) {
    return output([
      line(copy.errors.noFile(argument), "error"),
      line(copy.errors.available(VIRTUAL_FILES.join(", ")), "muted"),
    ]);
  }

  return output(file);
}

function whoamiCommand(context: TerminalContext): TerminalOutcome {
  const { site, copy } = context;
  const { profile } = site;

  return output([
    line(profile.name, "accent"),
    line(`${profile.role} · ${profile.headline}`),
    line(""),
    line(profile.location, "muted"),
    line(profile.availability),
    line(""),
    line(`${copy.whoami.email}: ${profile.email}`, "muted"),
    line(copy.whoami.more, "muted"),
  ]);
}

function neofetchCommand(context: TerminalContext): TerminalOutcome {
  const { site, copy } = context;

  return output([
    ...NEOFETCH_ART.map((row) => line(row)),
    line(""),
    line(site.profile.name, "accent"),
    line("───────────────", "muted"),
    line(`${copy.neofetch.os}: ${copy.neofetch.terminal}`),
    line(`${copy.neofetch.host}: luis.dev`),
    line(`${copy.neofetch.kernel}: ${copy.neofetch.stack}`),
    line(`${copy.neofetch.uptime}: ${copy.neofetch.alwaysOn}`),
    line(`${copy.neofetch.shell}: ${copy.neofetch.browser}`),
    line(`${copy.neofetch.theme}: ${copy.neofetch.themeValue}`),
  ]);
}

function manualCommand(
  argument: string | undefined,
  context: TerminalContext,
): TerminalOutcome {
  const { copy } = context;

  if (!argument) {
    return output([line(copy.commands.manMissing, "error")]);
  }

  const entry = copy.help.commands.find(
    (command) => command.command === argument,
  );

  if (!entry) {
    return output([line(copy.commands.manUnknown(argument), "error")]);
  }

  return output([
    line(entry.command, "accent"),
    line(entry.description),
  ]);
}

function historyCommand(context: TerminalContext): TerminalOutcome {
  const { copy, history } = context;

  if (history.length === 0) {
    return output([line(copy.commands.emptyHistory, "muted")]);
  }

  return output([
    line(copy.commands.historyTitle, "accent"),
    line(""),
    ...history
      .slice(-20)
      .map((command, index) => line(`${String(index + 1).padStart(3)}  ${command}`)),
  ]);
}

function echoCommand(raw: string): TerminalOutcome {
  const text = raw.replace(/^echo\s*/i, "");
  return output([line(text)]);
}

export function runCommand(
  input: string,
  context: TerminalContext,
): TerminalOutcome {
  const parsed = parseCommand(input);

  if (!parsed) {
    return output([]);
  }

  switch (parsed.name) {
    case "help":
      return helpCommand(context.copy);
    case "ls":
      return listCommand(context);
    case "cd":
      return changeDirectory(parsed.args[0], context);
    case "cat":
      return catCommand(parsed.args[0], context);
    case "whoami":
      return whoamiCommand(context);
    case "pwd":
      return output([line("~")]);
    case "date":
      return output([
        line(
          new Intl.DateTimeFormat(context.locale, {
            dateStyle: "full",
            timeStyle: "medium",
          }).format(new Date()),
        ),
      ]);
    case "cal":
      return output(calendar(context.locale));
    case "echo":
      return parsed.raw.replace(/^echo\s*/i, "").length === 0
        ? output([line(context.copy.commands.echoMissing, "error")])
        : echoCommand(parsed.raw);
    case "history":
      return historyCommand(context);
    case "man":
      return manualCommand(parsed.args[0], context);
    case "neofetch":
      return neofetchCommand(context);
    case "cowsay":
      return output(
        cow(
          parsed.raw.replace(/^cowsay\s*/i, "").trim() ||
            context.copy.commands.cowsayDefault,
        ),
      );
    case "ai":
      return output([line(context.copy.ai.disabled, "muted")]);
    case "blog":
      return { type: "navigate", path: "/blog" };
    case "clear":
      return { type: "clear" };
    case "sudo":
      return output([line(context.copy.commands.sudo, "error")]);
    case "exit":
      return output([line(context.copy.commands.exit, "muted")]);
    default: {
      const close = suggest(parsed.name, [
        ...COMMANDS,
        ...context.sections.map((section) => section.command),
      ]);

      return output([
        line(context.copy.errors.notFound(parsed.name), "error"),
        close
          ? line(context.copy.errors.didYouMean(close), "muted")
          : line(context.copy.errors.tryHelp, "muted"),
      ]);
    }
  }
}

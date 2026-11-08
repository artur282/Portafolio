import type { ReactNode } from "react";

import { Sidebar } from "@/components/shell/Sidebar";
import { TerminalWindow } from "@/components/terminal/TerminalWindow";
import type { Locale, SiteContent } from "@/content/types";

export function AppShell({
  locale,
  site,
  children,
}: {
  locale: Locale;
  site: SiteContent;
  children: ReactNode;
}) {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#terminal">
        {site.ui.nav.skip}
      </a>
      <Sidebar site={site} />
      <TerminalWindow locale={locale}>{children}</TerminalWindow>
    </div>
  );
}

import type { ReactNode, SVGProps } from "react";

export type DossierIconName =
  | "profile"
  | "projects"
  | "demos"
  | "stack"
  | "experience"
  | "blog"
  | "contact"
  | "download"
  | "external"
  | "copy"
  | "arrowRight"
  | "arrowLeft"
  | "arrowUp"
  | "play"
  | "check"
  | "close"
  | "repo"
  | "expand"
  | "search";

export function DossierIcon({
  name,
  size = 18,
  ...props
}: {
  name: DossierIconName;
  size?: number;
} & Omit<SVGProps<SVGSVGElement>, "name">) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
      className="p2-icon"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}

const paths: Record<DossierIconName, ReactNode> = {
  arrowLeft: (
    <>
      <path d="M19 12H5" />
      <path d="M11 18l-6-6 6-6" />
    </>
  ),
  profile: (
    <>
      <circle cx="12" cy="8" r="3.2" />
      <path d="M5 20c.8-4 3.6-5.8 7-5.8s6.2 1.8 7 5.8" />
    </>
  ),
  projects: (
    <>
      <rect x="3.5" y="4" width="17" height="16" />
      <path d="M3.5 9h17M9.5 9v11M9.5 14h11" />
    </>
  ),
  demos: (
    <>
      <rect x="3" y="4" width="18" height="13.5" />
      <path d="M10 8l4.6 2.7L10 13.4z" />
      <path d="M8 21h8" />
    </>
  ),
  stack: (
    <>
      <path d="M12 3.5l8 4.2-8 4.2-8-4.2z" />
      <path d="M4 11.8l8 4.2 8-4.2" />
      <path d="M4 16l8 4.2 8-4.2" />
    </>
  ),
  experience: (
    <>
      <path d="M6 3v18" />
      <rect x="3.5" y="6" width="5" height="5" />
      <rect x="3.5" y="13" width="5" height="5" />
      <path d="M11.5 8.5H21M11.5 15.5H21" />
    </>
  ),
  blog: (
    <>
      <rect x="4" y="3.5" width="16" height="17" />
      <path d="M8 8h8M8 12h8M8 16h5" />
    </>
  ),
  contact: (
    <>
      <rect x="3" y="5" width="18" height="14" />
      <path d="M3.5 6l8.5 7 8.5-7" />
    </>
  ),
  download: (
    <>
      <path d="M12 3v12M7.5 10.5L12 15l4.5-4.5" />
      <path d="M4 20h16" />
    </>
  ),
  external: (
    <>
      <path d="M14 4h6v6M20 4l-9 9" />
      <path d="M10 6H5v13h13v-5" />
    </>
  ),
  copy: (
    <>
      <rect x="8" y="8" width="12" height="12" />
      <path d="M16 8V4H4v12h4" />
    </>
  ),
  arrowRight: <path d="M4 12h15M13 6l6 6-6 6" />,
  arrowUp: <path d="M12 20V5M6 11l6-6 6 6" />,
  play: <path d="M7 4.5l12 7.5-12 7.5z" />,
  check: <path d="M4.5 12.5l5 5L20 6.5" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  repo: (
    <>
      <circle cx="6" cy="5" r="2" />
      <circle cx="6" cy="19" r="2" />
      <circle cx="18" cy="8" r="2" />
      <path d="M6 7v10M8 8c4 0 8-1 8-2M18 10c0 4-5 4-10 4" />
    </>
  ),
  expand: (
    <>
      <path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5" />
      <path d="M9 9l-5-5M15 9l5-5M9 15l-5 5M15 15l5 5" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="5.5" />
      <path d="M15 15l5 5" />
    </>
  ),
};

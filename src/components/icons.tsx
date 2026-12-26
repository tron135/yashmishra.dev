import type { PropsWithChildren } from "react";

type IconProps = {
  className?: string;
};

function OutlineIcon({
  children,
  className = "",
}: PropsWithChildren<IconProps>) {
  return (
    <svg
      aria-hidden="true"
      className={`size-[18px] shrink-0 ${className}`}
      fill="none"
      focusable="false"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
    >
      {children}
    </svg>
  );
}

function BrandIcon({ children, className = "" }: PropsWithChildren<IconProps>) {
  return (
    <svg
      aria-hidden="true"
      className={`size-[18px] shrink-0 ${className}`}
      fill="currentColor"
      focusable="false"
      viewBox="0 0 24 24"
    >
      {children}
    </svg>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <OutlineIcon {...props}>
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </OutlineIcon>
  );
}

export function LinkedInIcon(props: IconProps) {
  return (
    <BrandIcon {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.26 2.37 4.26 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
    </BrandIcon>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <OutlineIcon {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </OutlineIcon>
  );
}

export function BriefcaseIcon(props: IconProps) {
  return (
    <OutlineIcon {...props}>
      <rect x="3" y="7" width="18" height="14" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18m-11 0v2h4v-2" />
    </OutlineIcon>
  );
}

export function CodeIcon(props: IconProps) {
  return (
    <OutlineIcon {...props}>
      <path d="m8 8-4 4 4 4m8-8 4 4-4 4m-2-12-4 16" />
    </OutlineIcon>
  );
}

export function ConstructionIcon(props: IconProps) {
  return (
    <OutlineIcon {...props}>
      <path d="M4 20h16M6 20l5-14h2l5 14M8.3 14h7.4M9.7 10h4.6" />
    </OutlineIcon>
  );
}

export function GitHubIcon(props: IconProps) {
  return (
    <BrandIcon {...props}>
      <path d="M12 .5C5.65.5.5 5.77.5 12.26c0 5.2 3.38 9.6 8.07 11.15.59.11.81-.26.81-.57v-2.01c-3.29.72-3.99-1.42-3.99-1.42-.54-1.37-1.31-1.74-1.31-1.74-1.07-.75.08-.74.08-.74 1.18.08 1.8 1.24 1.8 1.24 1.05 1.84 2.75 1.31 3.42 1 .11-.78.41-1.31.75-1.61-2.63-.31-5.4-1.35-5.4-6.01 0-1.33.47-2.42 1.24-3.27-.12-.31-.54-1.55.12-3.23 0 0 1.01-.33 3.3 1.25.96-.27 1.99-.41 3.01-.41s2.05.14 3.01.41c2.29-1.58 3.3-1.25 3.3-1.25.66 1.68.24 2.92.12 3.23.77.85 1.24 1.94 1.24 3.27 0 4.67-2.78 5.69-5.43 5.99.43.38.81 1.1.81 2.22v3.29c0 .31.21.69.82.57 4.68-1.56 8.05-5.95 8.05-11.15C23.5 5.77 18.35.5 12 .5Z" />
    </BrandIcon>
  );
}
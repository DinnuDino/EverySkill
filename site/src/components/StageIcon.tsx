import type { ReactNode } from "react";
import type { StageIconName } from "../data/content";

const paths: Record<StageIconName, ReactNode> = {
  compass: (
    <>
      <circle cx="12" cy="12" r="8.25" />
      <path d="m15.4 8.6-2.1 4.7-4.7 2.1 2.1-4.7 4.7-2.1Z" />
      <circle cx="12" cy="12" r=".9" fill="currentColor" stroke="none" />
    </>
  ),
  blocks: (
    <>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.4" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.4" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.4" />
      <path d="M17 13.5v7M13.5 17h7" />
    </>
  ),
  bug: (
    <>
      <path d="M8.5 8.5V6.8a3.5 3.5 0 0 1 7 0v1.7" />
      <path d="M7.4 10.3h9.2v4a4.6 4.6 0 0 1-9.2 0v-4Z" />
      <path d="M7.4 12H4.5M19.5 12h-2.9M7.4 15H4.8M19.2 15h-2.4M8 8 5.7 6.2M16 8l2.3-1.8M8.4 17.7l-1.8 2M15.6 17.7l1.8 2" />
    </>
  ),
  flask: (
    <>
      <path d="M9 3.5h6M10.2 3.5v5.2L5.4 17.2a1.5 1.5 0 0 0 1.3 2.3h10.6a1.5 1.5 0 0 0 1.3-2.3l-4.8-8.5V3.5" />
      <path d="M8 14.2h8M10 17.4h4" />
    </>
  ),
  shield: (
    <>
      <path d="M12 2.8 19.5 6v5.2c0 4.7-3.1 8.1-7.5 9.9-4.4-1.8-7.5-5.2-7.5-9.9V6L12 2.8Z" />
      <path d="m8.7 11.7 2.2 2.2 4.4-4.6" />
    </>
  ),
  layout: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M9.5 9v11" />
      <path d="M13.5 12.5h4M13.5 16h4" />
    </>
  ),
  gamepad: (
    <>
      <path d="M7.5 8.5h9a4.5 4.5 0 0 1 4.4 5.4l-.5 2.4a2.4 2.4 0 0 1-4.1 1.2l-2-2.1h-4.6l-2 2.1a2.4 2.4 0 0 1-4.1-1.2l-.5-2.4a4.5 4.5 0 0 1 4.4-5.4Z" />
      <path d="M7.6 11.3v3.2M6 12.9h3.2M15.8 12h.1M18 14.2h.1" />
    </>
  ),
  film: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="2" />
      <path d="M7.5 4.5v15M16.5 4.5v15M3 9.5h4.5M16.5 9.5H21M3 14.5h4.5M16.5 14.5H21" />
      <path d="m10.5 9 4 3-4 3V9Z" />
    </>
  ),
  radar: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.7" />
      <path d="M12 12h8.5M12 12 7.5 19" />
      <circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="16" cy="8" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  chip: (
    <>
      <rect x="6.5" y="6.5" width="11" height="11" rx="2" />
      <rect x="10" y="10" width="4" height="4" rx=".8" />
      <path d="M9.5 3v3.5M14.5 3v3.5M9.5 17.5V21M14.5 17.5V21M3 9.5h3.5M3 14.5h3.5M17.5 9.5H21M17.5 14.5H21" />
    </>
  ),
  loop: (
    <>
      <path d="M5.3 8.2A7.5 7.5 0 0 1 19 10.6M18.7 15.8A7.5 7.5 0 0 1 5 13.4" />
      <path d="M5.3 4.5v3.7H9M18.7 19.5v-3.7H15" />
      <circle cx="12" cy="12" r="2.2" />
    </>
  ),
  ship: (
    <>
      <path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z" />
      <path d="M4 7.5 12 12l8-4.5M12 12v9" />
      <path d="M8 5.2v9.3M16 5.2v9.3" opacity=".45" />
    </>
  ),
  learn: (
    <>
      <path d="M3 5.5c3.2-.7 6.2 0 9 2.2 2.8-2.2 5.8-2.9 9-2.2v13c-3.2-.7-6.2 0-9 2.2-2.8-2.2-5.8-2.9-9-2.2v-13Z" />
      <path d="M12 7.7v13M6.2 9.5c1.4-.1 2.7.2 3.8.9M6.2 13c1.4-.1 2.7.2 3.8.9M17.8 9.5c-1.4-.1-2.7.2-3.8.9M17.8 13c-1.4-.1-2.7.2-3.8.9" />
    </>
  ),
};

export function StageIcon({ name, size = 25 }: { name: StageIconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

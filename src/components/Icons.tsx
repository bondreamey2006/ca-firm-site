import type { ReactNode } from "react";

export type IconName =
  | "arrow"
  | "phone"
  | "mail"
  | "menu"
  | "close"
  | "check"
  | "whatsapp"
  | "location";

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    phone: (
      <>
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92z" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    menu: (
      <>
        <path d="M4 8h16" />
        <path d="M4 16h16" />
      </>
    ),
    close: (
      <>
        <path d="m6 6 12 12" />
        <path d="m18 6-12 12" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    whatsapp: (
      <>
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6A8.38 8.38 0 0 1 12.5 3h.5a8.48 8.48 0 0 1 8 8z" />
        <path d="M9 8.5c.5 2.5 2 4 4.5 5" />
      </>
    ),
    location: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z" />
        <circle cx="12" cy="10" r="2" />
      </>
    ),
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export function ServiceIcon({ number }: { number: string }) {
  const paths: Record<string, ReactNode> = {
    "01": (
      <>
        <path d="M5 19V9" />
        <path d="M12 19V5" />
        <path d="M19 19v-7" />
        <path d="M3 19h18" />
      </>
    ),
    "02": (
      <>
        <path d="M4 18V8l8-4 8 4v10" />
        <path d="M8 21v-8h8v8" />
        <path d="M2 21h20" />
      </>
    ),
    "03": (
      <>
        <rect x="4" y="4" width="6" height="6" rx="1" />
        <rect x="14" y="14" width="6" height="6" rx="1" />
        <path d="M10 7h4a3 3 0 0 1 3 3v4" />
        <path d="m14 11 3 3 3-3" />
      </>
    ),
    "04": (
      <>
        <path d="M7 3h10v4H7z" />
        <path d="M5 5H3v16h18V5h-2" />
        <path d="m8 14 3 3 6-7" />
      </>
    ),
    "05": (
      <>
        <path d="M12 3v18" />
        <path d="M5 9c0-3 3-5 7-5s7 2 7 5-3 5-7 5-7 2-7 5" />
        <path d="m8 18 4 3 4-3" />
      </>
    ),
    "06": (
      <>
        <path d="M4 4h16v16H4z" />
        <path d="m8 12 3 3 5-6" />
        <path d="M8 7h5" />
      </>
    ),
    "07": (
      <>
        <path d="M5 3h14v18H5z" />
        <path d="M8 8h8" />
        <path d="M8 12h5" />
        <path d="M8 16h7" />
      </>
    ),
  };
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[number]}
    </svg>
  );
}

export function ApproachIcon({ step }: { step: number }) {
  const drawings = [
    <>
      <circle cx="10" cy="10" r="6" />
      <path d="m15 15 5 5" />
      <path d="M7 10h6" />
    </>,
    <>
      <path d="M5 3h12v18H5z" />
      <path d="M8 8h6M8 12h6M8 16h4" />
    </>,
    <>
      <path d="M4 18 10 6l4 7 3-4 3 9" />
      <path d="m13 19 3 3 6-7" />
    </>,
    <>
      <path d="M4 12a8 8 0 0 1 16 0" />
      <path d="M4 12v5h4v-5H4ZM16 12v5h4v-5h-4Z" />
      <path d="M16 20h-5" />
    </>,
  ];
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {drawings[step]}
    </svg>
  );
}

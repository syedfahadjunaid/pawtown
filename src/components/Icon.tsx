import type { ReactNode } from 'react'
import { cx } from '../lib/util'

/** Small hand-drawn line icons, so the app looks the same on every device. */
const PATHS = {
  home: <path d="M4 11.2 12 4l8 7.2V19a1.5 1.5 0 0 1-1.5 1.5h-4V15h-5v5.5h-4A1.5 1.5 0 0 1 4 19z" />,
  paw: (
    <g fill="currentColor" stroke="none">
      <ellipse cx="12" cy="16.2" rx="5.2" ry="4.3" />
      <circle cx="5.4" cy="11" r="2.1" />
      <circle cx="9.3" cy="6.8" r="2.3" />
      <circle cx="14.7" cy="6.8" r="2.3" />
      <circle cx="18.6" cy="11" r="2.1" />
    </g>
  ),
  chat: (
    <>
      <path d="M5 4.5h14a2 2 0 0 1 2 2V15a2 2 0 0 1-2 2h-6.5L8 21v-4H5a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2z" />
      <path d="M8 9.5h8M8 13h5" />
    </>
  ),
  book: (
    <>
      <path d="M12 6.5c-1.5-1.500-3.500-2-8-2v13c4.500 0 6.500.5 8 2 1.500-1.500 3.500-2 8-2v-13c-4.500 0-6.500.5-8 2z" />
      <path d="M12 6.5v13" />
    </>
  ),
  sparkle: (
    <>
      <path d="M11 3.5 12.900 9l5.600 2-5.600 2L11 18.500 9.100 13 3.500 11l5.600-2z" />
      <path d="m18.500 15.500.8 2.200 2.200.8-2.200.8-.8 2.200-.8-2.200-2.200-.8 2.200-.8z" />
    </>
  ),
  heart: <path d="M12 20.200S4.200 15.600 4.200 9.700A4.400 4.400 0 0 1 12 7a4.400 4.400 0 0 1 7.800 2.700c0 5.900-7.800 10.500-7.800 10.500z" />,
  heartFill: (
    <path
      fill="currentColor"
      d="M12 20.200S4.200 15.600 4.200 9.700A4.400 4.400 0 0 1 12 7a4.400 4.400 0 0 1 7.800 2.700c0 5.900-7.800 10.500-7.800 10.500z"
    />
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.500v2.200M12 19.300v2.200M2.500 12h2.200M19.300 12h2.200M5.300 5.300l1.500 1.500M17.200 17.200l1.500 1.500M5.300 18.700l1.500-1.500M17.200 6.800l1.500-1.500" />
    </>
  ),
  moon: <path d="M20 14.200A8.200 8.200 0 0 1 9.800 4 8.200 8.200 0 1 0 20 14.200z" />,
  nap: (
    <>
      <path d="M18.500 15A7.500 7.500 0 0 1 9 5.500 7.500 7.500 0 1 0 18.500 15z" />
      <path d="M15 4h4.500L15 9h4.500" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.500" />
      <path d="m16 16 4.500 4.500" />
    </>
  ),
  send: (
    <>
      <path d="M20.500 3.500 3.500 10.500l6.500 3 3 6.500z" />
      <path d="M10 13.500 20.500 3.500" />
    </>
  ),
  play: <path fill="currentColor" d="M8 5.200v13.600L19 12z" />,
  pause: <path d="M8.500 5.500v13M15.500 5.500v13" />,
  shuffle: (
    <>
      <path d="M3.500 7.500h3c4.200 0 5.300 9 9.500 9h4.500" />
      <path d="m17.500 13.500 3 3-3 3" />
      <path d="M3.500 16.500h3c1.300 0 2.300-.6 3.200-1.600" />
      <path d="M20.500 7.500H16c-1.300 0-2.300.6-3.200 1.600" />
      <path d="m17.500 4.500 3 3-3 3" />
    </>
  ),
  bowl: (
    <>
      <path d="M3 11.500h18a9 9 0 0 1-18 0z" />
      <path d="M9 8.200c-.8-1.200.8-2 0-3.200M13.500 8.200c-.8-1.200.8-2 0-3.200" />
    </>
  ),
  ball: (
    <>
      <circle cx="12" cy="12" r="8.500" />
      <path d="M6 5.800c2.500 2 3.800 4.200 3.800 6.200S8.500 16.200 6 18.200M18 5.800c-2.500 2-3.800 4.200-3.800 6.200s1.300 4.200 3.800 6.200" />
    </>
  ),
  arrowRight: <path d="M4.500 12h15M13.500 6l6 6-6 6" />,
  arrowLeft: <path d="M19.500 12h-15M10.500 6l-6 6 6 6" />,
  edit: (
    <>
      <path d="m4 20 .8-4L16.500 4.300a2.100 2.100 0 0 1 3 3L7.800 19z" />
      <path d="m14.500 6.500 3 3" />
    </>
  ),
  trash: <path d="M4.500 7h15M9.500 7V4.500h5V7M6.500 7l1 12.500h9l1-12.500M10 11v5M14 11v5" />,
  check: <path d="m5 12.500 4.500 4.500L19 7.500" />,
  x: <path d="m6 6 12 12M18 6 6 18" />,
  warning: (
    <>
      <path d="M12 4 21.500 20h-19z" />
      <path d="M12 10v4.500M12 17.200v.1" />
    </>
  ),
  pulse: <path d="M3 12h4l2.500-6 4 12 2.500-6h5" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="8.500" />
      <path d="M12 7.500V12l3 2" />
    </>
  ),
  ruler: (
    <>
      <path d="M4 15.500 15.500 4 20 8.500 8.500 20z" />
      <path d="m8 12 1.800 1.800M11 9l1.800 1.800M14 6l1.800 1.800" />
    </>
  ),
  cake: (
    <>
      <path d="M5 20v-7.500A1.500 1.500 0 0 1 6.500 11h11a1.500 1.500 0 0 1 1.500 1.500V20z" />
      <path d="M3.500 20h17M5 15.500c1.200 1 2.300 1 3.500 0s2.300-1 3.500 0 2.300 1 3.500 0 2.300-1 3.500 0M12 11V7.500M12 4.300v.4" />
    </>
  ),
  star: <path d="m12 3.800 2.500 5.200 5.700.8-4.100 4 1 5.700-5.100-2.700-5.100 2.700 1-5.700-4.100-4 5.700-.8z" />,
} satisfies Record<string, ReactNode>

export type IconName = keyof typeof PATHS

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      className={cx('icon', className)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name]}
    </svg>
  )
}

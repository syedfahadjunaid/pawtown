import type { Mood } from '../../types'

/** Outline colour shared by every avatar. */
export const LINE = '#4a3347'
/** Feature colour used on dark coats, where the outline colour would vanish. */
export const PALE = '#fff3e2'
export const SW = 3.5

/** Shared outline props for filled shapes. */
export const OUTLINE = {
  stroke: LINE,
  strokeWidth: SW,
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
} as const

function rgb(hex: string): [number, number, number] {
  let h = hex.trim().replace('#', '')
  if (h.length === 3) h = [...h].map((c) => c + c).join('')
  const n = Number.parseInt(h, 16)
  if (h.length !== 6 || Number.isNaN(n)) return [200, 200, 200]
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

/** Blend two hex colours. `amount` is how much of `b` to mix in (0 to 1). */
export function mix(a: string, b: string, amount: number): string {
  const [r1, g1, b1] = rgb(a)
  const [r2, g2, b2] = rgb(b)
  const ch = (x: number, y: number) =>
    Math.round(x + (y - x) * amount)
      .toString(16)
      .padStart(2, '0')
  return `#${ch(r1, r2)}${ch(g1, g2)}${ch(b1, b2)}`
}

export const shade = (colour: string, amount = 0.22) => mix(colour, LINE, amount)
export const tint = (colour: string, amount = 0.6) => mix(colour, '#ffffff', amount)

/** True for coats dark enough that the usual dark eyes would not show. */
export function isDark(hex: string): boolean {
  const [r, g, b] = rgb(hex)
  return 0.299 * r + 0.587 * g + 0.114 * b < 118
}

interface EyesProps {
  mood: Mood
  cx?: number
  y: number
  /** Distance from the centre line to each eye. */
  dx: number
  r?: number
  dark?: boolean
  /** Shifts the blink so pets don't all blink together. */
  delay?: number
}

export function Eyes({ mood, cx = 100, y, dx, r = 8.5, dark = false, delay = 0 }: EyesProps) {
  const ink = dark ? PALE : LINE
  const xs = [cx - dx, cx + dx]

  if (mood === 'excited' || mood === 'sleepy') {
    const arc = (x: number) =>
      mood === 'excited'
        ? `M${x - r} ${y + 2} Q${x} ${y - r - 3} ${x + r} ${y + 2}`
        : `M${x - r} ${y - 1} Q${x} ${y + r} ${x + r} ${y - 1}`
    return (
      <g fill="none" stroke={ink} strokeWidth={SW} strokeLinecap="round">
        {xs.map((x) => (
          <path key={x} d={arc(x)} />
        ))}
      </g>
    )
  }

  const shine = mood === 'hungry' ? 1.25 : 1
  const pupil = dark ? r * 0.74 : r
  return (
    <g className="av-eyes" style={{ animationDelay: `${delay}s` }}>
      {xs.map((x) => (
        <g key={x}>
          {dark && <circle cx={x} cy={y} r={r + 1.5} fill="#ffe49a" />}
          <circle cx={x} cy={y} r={pupil} fill={LINE} />
          <circle cx={x - pupil * 0.3} cy={y - pupil * 0.32} r={pupil * 0.34 * shine} fill="#fff" />
          <circle cx={x + pupil * 0.34} cy={y + pupil * 0.3} r={pupil * 0.17 * shine} fill="#fff" />
        </g>
      ))}
    </g>
  )
}

interface BlushProps {
  cx?: number
  y: number
  dx: number
  rx?: number
  ry?: number
}

export function Blush({ cx = 100, y, dx, rx = 8, ry = 5 }: BlushProps) {
  return (
    <g fill="#ff7d9c" opacity="0.5">
      <ellipse cx={cx - dx} cy={y} rx={rx} ry={ry} />
      <ellipse cx={cx + dx} cy={y} rx={rx} ry={ry} />
    </g>
  )
}

interface MouthProps {
  mood: Mood
  x?: number
  y: number
  /** Half the width of the smile. */
  w?: number
  dark?: boolean
}

/** The little "w" mouth, with a variant for each mood. */
export function Mouth({ mood, x = 100, y, w = 8, dark = false }: MouthProps) {
  const ink = dark ? PALE : LINE
  const dip = w * 0.8
  return (
    <g fill="none" stroke={ink} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      {mood === 'excited' && (
        <path d={`M${x - w * 0.62} ${y + 3} Q${x} ${y + w * 1.9} ${x + w * 0.62} ${y + 3} Z`} fill="#f0708c" />
      )}
      {mood === 'hungry' ? (
        <ellipse cx={x} cy={y + 4} rx="3.2" ry="4" fill="#8a4257" />
      ) : mood === 'sleepy' ? (
        <path d={`M${x - 4} ${y + 2} Q${x} ${y + 5.5} ${x + 4} ${y + 2}`} />
      ) : (
        <path d={`M${x - w} ${y} Q${x - w / 2} ${y + dip} ${x} ${y} Q${x + w / 2} ${y + dip} ${x + w} ${y}`} />
      )}
    </g>
  )
}

/** A simple curved smile, for faces without a muzzle (fish, turtles). */
export function Smile({ mood, x = 100, y, w = 8 }: MouthProps) {
  const common = { stroke: LINE, strokeWidth: 2.6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
  if (mood === 'hungry') return <ellipse cx={x} cy={y + 3} rx="3.4" ry="4.2" fill="#8a4257" {...common} />
  if (mood === 'excited') {
    return <path d={`M${x - w} ${y} Q${x} ${y + w * 1.7} ${x + w} ${y} Z`} fill="#f0708c" {...common} />
  }
  if (mood === 'sleepy') return <path d={`M${x - 4} ${y + 1} Q${x} ${y + 4.5} ${x + 4} ${y + 1}`} fill="none" {...common} />
  return <path d={`M${x - w} ${y} Q${x} ${y + w * 0.9} ${x + w} ${y}`} fill="none" {...common} />
}

/** A drop of drool for hungry pets. */
export function Drool({ x, y }: { x: number; y: number }) {
  return (
    <path
      className="av-drool"
      d={`M${x} ${y} q4 7 0 10 q-4 -3 0 -10 Z`}
      fill="#a9defa"
      stroke={LINE}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  )
}

const HEART = 'M0 3.2 C0 -1.4 -6.4 -1.8 -6.4 2.6 C-6.4 6.4 -1 8.6 0 10.4 C1 8.6 6.4 6.4 6.4 2.6 C6.4 -1.8 0 -1.4 0 3.2 Z'

/** Extras floating beside the head: Zs when sleepy, hearts when excited. */
export function MoodFx({ mood, x = 154, y = 50 }: { mood: Mood; x?: number; y?: number }) {
  if (mood === 'sleepy') {
    return (
      <g className="av-zzz" fill="#8e72e0" fontFamily="var(--font-display)" fontWeight="700">
        <text x={x} y={y} fontSize="19">
          z
        </text>
        <text x={x + 13} y={y - 15} fontSize="15" style={{ animationDelay: '0.4s' }}>
          z
        </text>
        <text x={x + 23} y={y - 27} fontSize="11" style={{ animationDelay: '0.8s' }}>
          z
        </text>
      </g>
    )
  }
  if (mood === 'excited') {
    return (
      <g className="av-hearts" fill="#ff7d9c" stroke={LINE} strokeWidth="1.6" strokeLinejoin="round">
        <path d={HEART} transform={`translate(${x + 6} ${y - 14}) rotate(14) scale(1.15)`} />
        <path d={HEART} transform={`translate(${200 - x - 6} ${y - 6}) rotate(-16) scale(0.85)`} />
      </g>
    )
  }
  return null
}

interface LimbProps {
  d: string
  colour: string
  width?: number
  className?: string
  /** Pivot for the wag animation, in drawing units ("132px 170px"). */
  origin?: string
}

/** A thick rounded stroke with an outline: tails and other bendy bits. */
export function Limb({ d, colour, width = 12, className, origin }: LimbProps) {
  return (
    <g className={className} style={origin ? { transformOrigin: origin } : undefined} fill="none" strokeLinecap="round">
      <path d={d} stroke={LINE} strokeWidth={width + SW * 2} />
      <path d={d} stroke={colour} strokeWidth={width} />
    </g>
  )
}

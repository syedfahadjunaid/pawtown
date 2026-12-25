import type { ComponentType } from 'react'
import type { Mood, PetColors, SpeciesId } from '../../types'
import { Blush, Drool, Eyes, isDark, Limb, LINE, mix, MoodFx, Mouth, OUTLINE, PALE, shade, Smile, tint } from './parts'

/**
 * One drawing per species, on a 200 × 200 canvas. Each is a sitting, front-facing
 * character built from simple shapes, coloured by the pet's own palette.
 */
export interface ArtProps {
  c: PetColors
  mood: Mood
  /** Blink offset in seconds. */
  delay: number
  /** Unique id fragment, for clip paths. */
  uid: string
}

const PAW = '#ffd9d2'
const NOSE = { stroke: LINE, strokeWidth: 2, strokeLinejoin: 'round' } as const
const FINE = { fill: 'none', stroke: LINE, strokeWidth: 2.6, strokeLinecap: 'round' } as const

function Cat({ c, mood, delay }: ArtProps) {
  const dark = isDark(c.fur)
  return (
    <>
      <Limb className="av-tail" origin="132px 170px" d="M132 170 C160 172 172 156 164 132" colour={c.fur} />
      <ellipse cx="100" cy="158" rx="40" ry="33" fill={c.fur} {...OUTLINE} />
      <ellipse cx="100" cy="167" rx="22" ry="19" fill={c.fur2} />
      <ellipse cx="84" cy="186" rx="12" ry="8" fill={c.fur2} {...OUTLINE} />
      <ellipse cx="116" cy="186" rx="12" ry="8" fill={c.fur2} {...OUTLINE} />

      <path d="M52 66 L54 24 L92 46 Z" fill={c.fur} {...OUTLINE} />
      <path d="M61 55 L62 37 L79 47 Z" fill={c.accent} />
      <path d="M148 66 L146 24 L108 46 Z" fill={c.fur} {...OUTLINE} />
      <path d="M139 55 L138 37 L121 47 Z" fill={c.accent} />

      <ellipse cx="100" cy="92" rx="58" ry="48" fill={c.fur} {...OUTLINE} />
      {c.spots && (
        <g stroke={shade(c.fur)} strokeWidth="5" strokeLinecap="round">
          <path d="M100 49 V61" />
          <path d="M86 51 L88 62" />
          <path d="M114 51 L112 62" />
        </g>
      )}
      <ellipse cx="100" cy="110" rx="24" ry="16" fill={c.fur2} />
      <g stroke={dark ? PALE : LINE} strokeWidth="2" strokeLinecap="round" opacity="0.55">
        <path d="M58 100 L38 96" />
        <path d="M58 107 L38 111" />
        <path d="M142 100 L162 96" />
        <path d="M142 107 L162 111" />
      </g>

      <Eyes mood={mood} y={90} dx={24} dark={dark} delay={delay} />
      <Blush y={106} dx={42} />
      <path d="M95.5 100.5 Q100 98.5 104.5 100.5 Q102.5 105.5 100 105.5 Q97.5 105.5 95.5 100.5 Z" fill={c.accent} {...NOSE} />
      <Mouth mood={mood} y={107} dark={isDark(c.fur2)} />
      {mood === 'hungry' && <Drool x={108} y={115} />}

      <g fill={c.accent} stroke={LINE} strokeWidth="2.5" strokeLinejoin="round">
        <path d="M100 141 L86 133 L86 149 Z" />
        <path d="M100 141 L114 133 L114 149 Z" />
        <circle cx="100" cy="141" r="4.5" />
      </g>
      <MoodFx mood={mood} />
    </>
  )
}

function Dog({ c, mood, delay }: ArtProps) {
  const light = tint(c.fur, 0.62)
  return (
    <>
      <Limb
        className="av-tail av-tail--fast"
        origin="134px 164px"
        d="M134 164 C154 158 162 144 158 128"
        colour={c.fur}
        width={11}
      />
      <ellipse cx="100" cy="158" rx="40" ry="33" fill={c.fur} {...OUTLINE} />
      <ellipse cx="100" cy="168" rx="21" ry="18" fill={light} />
      <ellipse cx="84" cy="186" rx="12" ry="8" fill={light} {...OUTLINE} />
      <ellipse cx="116" cy="186" rx="12" ry="8" fill={light} {...OUTLINE} />

      <path d="M74 138 Q100 153 126 138" fill="none" stroke={LINE} strokeWidth="13" strokeLinecap="round" />
      <path d="M74 138 Q100 153 126 138" fill="none" stroke={c.accent} strokeWidth="7" strokeLinecap="round" />
      <circle cx="100" cy="151" r="5.5" fill="#ffd866" stroke={LINE} strokeWidth="2.5" />

      <ellipse cx="100" cy="90" rx="54" ry="48" fill={c.fur} {...OUTLINE} />
      {c.spots && <ellipse cx="123" cy="88" rx="17" ry="18" fill={c.fur2} />}
      <ellipse cx="100" cy="109" rx="25" ry="18" fill={light} />

      <path
        className="av-ear"
        style={{ transformOrigin: '62px 54px' }}
        d="M58 52 C34 52 28 84 36 108 C40 120 54 118 58 104 C62 88 66 70 70 56 Z"
        fill={c.fur2}
        {...OUTLINE}
      />
      <path
        className="av-ear av-ear--r"
        style={{ transformOrigin: '138px 54px' }}
        d="M142 52 C166 52 172 84 164 108 C160 120 146 118 142 104 C138 88 134 70 130 56 Z"
        fill={c.fur2}
        {...OUTLINE}
      />

      <Eyes mood={mood} y={88} dx={23} dark={isDark(c.fur)} delay={delay} />
      <Blush y={106} dx={34} rx={6.5} ry={4.5} />
      {mood !== 'sleepy' && (
        <path d="M94.5 114 Q94.5 127 100 127 Q105.5 127 105.5 114 Z" fill="#ff8fa3" stroke={LINE} strokeWidth="2.4" />
      )}
      <ellipse cx="100" cy="100" rx="8.5" ry="6" fill={LINE} />
      <ellipse cx="97.5" cy="98" rx="2.6" ry="1.4" fill="#fff" opacity="0.7" />
      <path d="M100 106 V110" {...FINE} />
      <Mouth mood={mood === 'sleepy' ? 'sleepy' : 'happy'} y={110} />
      {mood === 'hungry' && <Drool x={109} y={117} />}
      <MoodFx mood={mood} />
    </>
  )
}

function Rabbit({ c, mood, delay }: ArtProps) {
  return (
    <>
      <circle cx="141" cy="170" r="12" fill={c.fur2} {...OUTLINE} />
      <ellipse cx="100" cy="160" rx="38" ry="31" fill={c.fur} {...OUTLINE} />
      <ellipse cx="100" cy="168" rx="20" ry="17" fill={c.fur2} />
      <ellipse cx="82" cy="187" rx="13" ry="8" fill={c.fur} {...OUTLINE} />
      <ellipse cx="118" cy="187" rx="13" ry="8" fill={c.fur} {...OUTLINE} />

      <g transform="rotate(-9 80 64)">
        <g className="av-twitch" style={{ transformOrigin: '80px 72px' }}>
          <ellipse cx="80" cy="42" rx="15" ry="34" fill={c.fur} {...OUTLINE} />
          <ellipse cx="80" cy="45" rx="7.5" ry="23" fill={c.accent} />
        </g>
      </g>
      <g transform="rotate(9 120 64)">
        <ellipse cx="120" cy="42" rx="15" ry="34" fill={c.fur} {...OUTLINE} />
        <ellipse cx="120" cy="45" rx="7.5" ry="23" fill={c.accent} />
      </g>

      <ellipse cx="100" cy="100" rx="50" ry="44" fill={c.fur} {...OUTLINE} />
      {c.spots && <ellipse cx="124" cy="96" rx="17" ry="18" fill={mix(c.fur, '#b9764a', 0.45)} />}
      <ellipse cx="100" cy="115" rx="19" ry="13" fill={c.fur2} />

      <Eyes mood={mood} y={98} dx={22} r={8} dark={isDark(c.fur)} delay={delay} />
      <Blush y={111} dx={37} rx={7} ry={4.5} />
      <path d="M96 107.5 Q100 105.5 104 107.5 Q102 112 100 112 Q98 112 96 107.5 Z" fill={c.accent} {...NOSE} />
      <path d="M100 112 V116" {...FINE} />
      <Mouth mood={mood} y={116} w={6} dark={isDark(c.fur2)} />
      {(mood === 'happy' || mood === 'excited') && (
        <rect x="97" y="118.6" width="6" height="5.4" rx="1.5" fill="#fff" stroke={LINE} strokeWidth="1.6" />
      )}
      {mood === 'hungry' && <Drool x={107} y={122} />}
      <MoodFx mood={mood} x={150} y={56} />
    </>
  )
}

function Hamster({ c, mood, delay }: ArtProps) {
  return (
    <>
      <ellipse cx="76" cy="172" rx="13" ry="7" fill={PAW} {...OUTLINE} />
      <ellipse cx="124" cy="172" rx="13" ry="7" fill={PAW} {...OUTLINE} />
      <circle cx="62" cy="54" r="15" fill={c.fur} {...OUTLINE} />
      <circle cx="62" cy="55" r="8" fill={c.accent} />
      <circle cx="138" cy="54" r="15" fill={c.fur} {...OUTLINE} />
      <circle cx="138" cy="55" r="8" fill={c.accent} />

      <ellipse cx="100" cy="112" rx="66" ry="62" fill={c.fur} {...OUTLINE} />
      {c.spots && <ellipse cx="100" cy="68" rx="25" ry="11" fill={shade(c.fur, 0.2)} />}
      <ellipse cx="100" cy="134" rx="46" ry="38" fill={c.fur2} />

      <Eyes mood={mood} y={92} dx={25} r={7.5} dark={isDark(c.fur)} delay={delay} />
      <Blush y={111} dx={43} rx={11} ry={7} />
      <ellipse cx="100" cy="103" rx="4" ry="3" fill={c.accent} {...NOSE} />
      <Mouth mood={mood} y={108} w={6} dark={isDark(c.fur2)} />

      <g transform="rotate(12 100 143)">
        <ellipse cx="100" cy="143" rx="7" ry="11" fill="#6b5560" stroke={LINE} strokeWidth="2.5" />
        <path d="M100 135 V151" stroke="#f3e9dc" strokeWidth="2" strokeLinecap="round" />
      </g>
      <ellipse cx="88" cy="148" rx="8" ry="6" fill={PAW} stroke={LINE} strokeWidth="2.5" />
      <ellipse cx="112" cy="148" rx="8" ry="6" fill={PAW} stroke={LINE} strokeWidth="2.5" />
      <MoodFx mood={mood} x={158} y={46} />
    </>
  )
}

function GuineaPig({ c, mood, delay, uid }: ArtProps) {
  const clip = `gp-${uid}`
  const ear = shade(c.fur, 0.3)
  return (
    <>
      <defs>
        <clipPath id={clip}>
          <ellipse cx="100" cy="118" rx="72" ry="54" />
        </clipPath>
      </defs>
      {[62, 86, 114, 138].map((x) => (
        <ellipse key={x} cx={x} cy={x === 62 || x === 138 ? 170 : 174} rx="10" ry="6" fill={PAW} {...OUTLINE} />
      ))}
      <path d="M90 68 Q91 52 99 59 Q103 49 108 59 Q115 55 111 69 Z" fill={c.fur} {...OUTLINE} />

      <ellipse cx="100" cy="118" rx="72" ry="54" fill={c.fur} />
      <g clipPath={`url(#${clip})`}>
        {c.spots && <path d="M20 56 H80 Q66 104 88 180 H20 Z" fill={shade(c.fur, 0.24)} />}
        <path d="M88 60 Q100 56 112 60 Q117 96 126 120 Q114 146 100 146 Q86 146 74 120 Q83 96 88 60 Z" fill={c.fur2} />
      </g>
      <ellipse cx="100" cy="118" rx="72" ry="54" fill="none" {...OUTLINE} />

      <ellipse cx="46" cy="84" rx="14" ry="10" transform="rotate(-28 46 84)" fill={ear} {...OUTLINE} />
      <ellipse cx="154" cy="84" rx="14" ry="10" transform="rotate(28 154 84)" fill={ear} {...OUTLINE} />

      <Eyes mood={mood} y={104} dx={30} r={8} dark={isDark(c.fur)} delay={delay} />
      <Blush y={122} dx={45} />
      <ellipse cx="100" cy="120" rx="6" ry="4.5" fill={c.accent} {...NOSE} />
      <path d="M100 124.5 V128" {...FINE} />
      <Mouth mood={mood} y={128} w={7} dark={isDark(c.fur2)} />
      {mood === 'hungry' && <Drool x={108} y={135} />}
      <MoodFx mood={mood} x={158} y={52} />
    </>
  )
}

function Budgie({ c, mood, delay, uid }: ArtProps) {
  const clip = `bd-${uid}`
  const wing = shade(c.fur, 0.2)
  return (
    <>
      <defs>
        <clipPath id={clip}>
          <ellipse cx="100" cy="116" rx="46" ry="58" />
        </clipPath>
      </defs>
      <path d="M102 160 L132 192 L118 196 L94 170 Z" fill={wing} {...OUTLINE} />
      <path d="M48 182 H152" stroke={LINE} strokeWidth="12" strokeLinecap="round" />
      <path d="M48 182 H152" stroke="#c99b78" strokeWidth="6" strokeLinecap="round" />
      <path d="M94 62 Q92 46 100 53 Q105 43 108 60 Z" fill={c.fur2} {...OUTLINE} />

      <ellipse cx="100" cy="116" rx="46" ry="58" fill={c.fur} />
      <g clipPath={`url(#${clip})`}>
        <path d="M40 40 H160 V98 Q130 112 100 102 Q70 112 40 98 Z" fill={c.fur2} />
        <ellipse cx="100" cy="148" rx="24" ry="24" fill={tint(c.fur, 0.35)} />
      </g>
      <ellipse cx="100" cy="116" rx="46" ry="58" fill="none" {...OUTLINE} />

      <path
        className="av-wing"
        style={{ transformOrigin: '60px 114px' }}
        d="M57 112 C44 128 47 156 63 164 C70 150 70 128 62 112 Z"
        fill={wing}
        {...OUTLINE}
      />
      <path
        className="av-wing av-wing--r"
        style={{ transformOrigin: '140px 114px' }}
        d="M143 112 C156 128 153 156 137 164 C130 150 130 128 138 112 Z"
        fill={wing}
        {...OUTLINE}
      />

      {c.spots && (
        <g fill="none" stroke={LINE} strokeWidth="2.4" strokeLinecap="round" opacity="0.4">
          <path d="M82 72 q5 -5 10 0" />
          <path d="M95 68 q5 -5 10 0" />
          <path d="M108 72 q5 -5 10 0" />
        </g>
      )}
      <Eyes mood={mood} y={88} dx={22} r={7} dark={isDark(c.fur2)} delay={delay} />
      <Blush y={103} dx={33} rx={7} ry={4.5} />
      <g fill={c.accent} stroke={LINE} strokeWidth="1.4">
        <circle cx="87" cy="115" r="3" />
        <circle cx="100" cy="118" r="3" />
        <circle cx="113" cy="115" r="3" />
      </g>
      <ellipse cx="100" cy="96" rx="7" ry="4" fill={c.accent} {...NOSE} />
      <path
        d="M94 98 Q100 96 106 98 Q104.5 110 100 110 Q95.5 110 94 98 Z"
        fill="#ffc94d"
        stroke={LINE}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      <ellipse cx="86" cy="178" rx="8" ry="5" fill="#f6b25e" stroke={LINE} strokeWidth="2.5" />
      <ellipse cx="114" cy="178" rx="8" ry="5" fill="#f6b25e" stroke={LINE} strokeWidth="2.5" />
      <MoodFx mood={mood} x={150} y={54} />
    </>
  )
}

function Goldfish({ c, mood, delay, uid }: ArtProps) {
  const clip = `gf-${uid}`
  const fin = c.fur2
  return (
    <>
      <defs>
        <clipPath id={clip}>
          <ellipse cx="92" cy="106" rx="54" ry="44" />
        </clipPath>
      </defs>
      <g className="av-bubbles" fill="#ffffff" fillOpacity="0.75" stroke="#6bb6dd" strokeWidth="2">
        <circle cx="36" cy="62" r="5" />
        <circle cx="26" cy="44" r="3.5" style={{ animationDelay: '0.5s' }} />
        <circle cx="42" cy="36" r="2.5" style={{ animationDelay: '1s' }} />
      </g>

      <g className="av-tail" style={{ transformOrigin: '140px 106px' }}>
        <path
          d="M138 106 C154 82 174 66 186 72 C181 90 180 100 184 108 C180 118 181 128 186 144 C172 150 154 132 138 106 Z"
          fill={fin}
          {...OUTLINE}
        />
        <path
          d="M152 100 L174 82 M154 106 H178 M152 112 L174 132"
          fill="none"
          stroke={shade(fin, 0.3)}
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.6"
        />
      </g>
      <path d="M66 68 C76 40 106 38 122 64 Z" fill={fin} {...OUTLINE} />
      <path d="M82 146 C84 163 100 166 108 149 Z" fill={fin} {...OUTLINE} />

      <ellipse cx="92" cy="106" rx="54" ry="44" fill={c.fur} />
      <g clipPath={`url(#${clip})`}>
        <ellipse cx="84" cy="138" rx="46" ry="22" fill={tint(c.fur, 0.5)} />
        {c.spots && <path d="M96 58 Q126 60 146 90 Q122 80 104 84 Q98 70 96 58 Z" fill={tint(c.fur, 0.78)} />}
      </g>
      <ellipse cx="92" cy="106" rx="54" ry="44" fill="none" {...OUTLINE} />
      {c.spots && (
        <g fill="none" stroke={shade(c.fur, 0.3)} strokeWidth="2.4" strokeLinecap="round" opacity="0.55">
          <path d="M116 98 q7 7 0 14" />
          <path d="M128 106 q6 6 0 12" />
          <path d="M118 118 q6 6 0 12" />
        </g>
      )}
      <path
        className="av-fin"
        style={{ transformOrigin: '98px 120px' }}
        d="M98 120 C114 122 120 136 106 143 C100 136 98 128 98 120 Z"
        fill={fin}
        {...OUTLINE}
      />

      <Eyes mood={mood} cx={80} y={98} dx={18} r={8} dark={isDark(c.fur)} delay={delay} />
      <Blush cx={80} y={111} dx={30} rx={6} ry={4} />
      <Smile mood={mood} x={80} y={113} w={6} />
      <MoodFx mood={mood} x={150} y={52} />
    </>
  )
}

function Turtle({ c, mood, delay }: ArtProps) {
  const shell = c.fur2
  const seam = shade(shell, 0.38)
  return (
    <>
      <path d="M152 148 L171 156 L154 162 Z" fill={c.fur} {...OUTLINE} />
      <path d="M38 134 C38 78 64 44 100 44 C136 44 162 78 162 134 Z" fill={shell} {...OUTLINE} />
      <path
        d="M100 60 L122 73 L122 99 L100 112 L78 99 L78 73 Z"
        fill={c.spots ? tint(shell, 0.3) : 'none'}
        stroke={seam}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <g stroke={seam} strokeWidth="2.6" strokeLinecap="round">
        <path d="M100 60 V49" />
        <path d="M122 73 L136 64" />
        <path d="M122 99 L152 107" />
        <path d="M78 73 L64 64" />
        <path d="M78 99 L48 107" />
      </g>
      <rect x="34" y="126" width="132" height="17" rx="8.5" fill={tint(shell, 0.35)} {...OUTLINE} />

      <ellipse cx="57" cy="161" rx="17" ry="11" fill={c.fur} {...OUTLINE} />
      <ellipse cx="143" cy="161" rx="17" ry="11" fill={c.fur} {...OUTLINE} />
      <circle cx="100" cy="142" r="33" fill={c.fur} {...OUTLINE} />
      {c.spots && (
        <g fill={c.accent}>
          <ellipse cx="72" cy="135" rx="3.4" ry="7" transform="rotate(18 72 135)" />
          <ellipse cx="128" cy="135" rx="3.4" ry="7" transform="rotate(-18 128 135)" />
        </g>
      )}

      <Eyes mood={mood} y={138} dx={14} r={6.5} dark={isDark(c.fur)} delay={delay} />
      <Blush y={151} dx={21} rx={6} ry={4} />
      <Smile mood={mood} y={152} w={7} />
      <MoodFx mood={mood} x={156} y={48} />
    </>
  )
}

export const ART: Record<SpeciesId, ComponentType<ArtProps>> = {
  cat: Cat,
  dog: Dog,
  rabbit: Rabbit,
  hamster: Hamster,
  guineapig: GuineaPig,
  budgie: Budgie,
  goldfish: Goldfish,
  turtle: Turtle,
}

/** How wide the shadow on the ground is for each species. */
export const SHADOW_WIDTH: Record<SpeciesId, number> = {
  cat: 50,
  dog: 50,
  rabbit: 50,
  hamster: 58,
  guineapig: 66,
  budgie: 40,
  goldfish: 34,
  turtle: 64,
}

'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { candlesLitAt } from '@/lib/christmasSchedule';

/*
 * Christmas welcome overlay: an Advent wreath whose candles light one by one
 * (Hope, Peace, Joy, Love), followed by the white Christ candle in the centre.
 * How many candles light depends on the date (see src/lib/christmasSchedule.ts).
 * The whole sequence lasts 10 seconds (9.4s on screen + 0.6s fade out) and is
 * shown once per browser session.
 */

const STORAGE_KEY = 'christmasGreetingSeen';
const DISPLAY_MS = 9400;
const EXIT_SECONDS = 0.6;


// Wording
const EYEBROW = 'Our Lady of the Assumption Parish';
const HEADLINE = 'Wishing you a Blessed Christmas';
const VERSE = '“The people who walked in darkness have seen a great light.”';
const VERSE_REF = 'Isaiah 9:2';

// Timeline, in seconds from the moment the overlay appears
const T = {
  wreath: 0.3,
  christ: 5.8,
};

// Wreath geometry (SVG user units). The ring is an ellipse to give a tabletop perspective.
const CX = 200;
const CY = 205;
const RX = 140;
const RY = 52;
const deg = (d: number) => (d * Math.PI) / 180;
const onRing = (angle: number) => ({
  x: CX + RX * Math.cos(deg(angle)),
  y: CY + RY * Math.sin(deg(angle)),
});

type Tone = 'purple' | 'rose' | 'white';

const WAX: Record<Tone, { stops: string[]; top: string; word: string }> = {
  purple: {
    stops: ['#2a1245', '#5a3290', '#7d55b5', '#4a2673', '#22103a'],
    top: '#8d68c2',
    word: '#c9b0ec',
  },
  rose: {
    stops: ['#5e2a40', '#a85a7b', '#d695ad', '#94486a', '#4d2034'],
    top: '#e2aac0',
    word: '#f3b3cb',
  },
  white: {
    stops: ['#a9a091', '#e8e1d4', '#fffdf8', '#ddd5c6', '#9c937f'],
    top: '#fffaf0',
    word: '#fde68a',
  },
};

type Candle = {
  id: string;
  word: string;
  tone: Tone;
  angle: number; // position on the ring, degrees (negative = back of the wreath)
  litAt: number;
  sway: number; // flicker loop length, so the flames never move in unison
};

// Traditional Advent order: three purple candles and the rose candle on the third week.
const ADVENT: Candle[] = [
  { id: 'hope', word: 'Hope', tone: 'purple', angle: 150, litAt: 1.6, sway: 2.3 },
  { id: 'peace', word: 'Peace', tone: 'purple', angle: -125, litAt: 2.6, sway: 2.7 },
  { id: 'joy', word: 'Joy', tone: 'rose', angle: -55, litAt: 3.6, sway: 2.1 },
  { id: 'love', word: 'Love', tone: 'purple', angle: 30, litAt: 4.6, sway: 2.5 },
];
const CHRIST = { word: 'Christ', tone: 'white' as Tone, litAt: T.christ, sway: 2.9 };

// Every candle in lighting order. With `lit` candles lit, the first `lit` of these burn.
const LIGHTING_ORDER = [...ADVENT, CHRIST];

// The wording follows the last candle to be lit, so the overlay never waits on an unlit candle.
function textTimes(lit: number) {
  const last = LIGHTING_ORDER[Math.max(lit, 1) - 1].litAt;
  return { headline: last + 0.8, verse: last + 1.4, hint: last + 2 };
}

// ---------------------------------------------------------------------------
// Greenery: generated once with a seeded random generator so it is identical on
// every visit. Each sprig is a single <path> made of a stem and its needles.
// ---------------------------------------------------------------------------

function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (n: number) => Math.round(n * 10) / 10;

type Sprig = { d: string; color: string; width: number; depth: number; layer: number };

function sprigPath(x: number, y: number, angle: number, length: number) {
  const dx = Math.cos(angle);
  const dy = Math.sin(angle) * 0.7;
  const ex = x + dx * length;
  const ey = y + dy * length;
  let d = `M${r1(x)} ${r1(y)}L${r1(ex)} ${r1(ey)}`;
  for (let s = 0.12; s <= 1.001; s += 0.085) {
    const px = x + dx * length * s;
    const py = y + dy * length * s;
    const needle = 8.5 * (1 - s * 0.45);
    for (const side of [-1, 1]) {
      const a = angle + side * 0.85;
      d += `M${r1(px)} ${r1(py)}L${r1(px + Math.cos(a) * needle)} ${r1(py + Math.sin(a) * needle * 0.7)}`;
    }
  }
  return d;
}

const LAYERS = [
  { count: 115, colors: ['#0f2e20', '#143826'], width: 1.7, spread: 1, len: [20, 30] },
  { count: 160, colors: ['#1d4d34', '#245a3d', '#2c6a48', '#1a4430'], width: 1.35, spread: 1, len: [16, 27] },
  { count: 80, colors: ['#3f8a5c', '#4d9a68', '#6aae7e'], width: 1.05, spread: 0.8, len: [12, 20] },
];

function buildWreath(): Sprig[] {
  const rand = seeded(2512);
  const sprigs: Sprig[] = [];
  LAYERS.forEach((layer, li) => {
    for (let i = 0; i < layer.count; i++) {
      const theta = (i / layer.count) * Math.PI * 2 + (rand() - 0.5) * 0.06;
      const band = (rand() * 2 - 1) * layer.spread;
      const x = CX + (RX + band * 27) * Math.cos(theta);
      const y = CY + (RY + band * 14) * Math.sin(theta);
      const dir = theta + (rand() < 0.5 ? 1 : -1) * (Math.PI / 2) + (rand() - 0.5) * 1.6;
      const length = layer.len[0] + rand() * (layer.len[1] - layer.len[0]);
      sprigs.push({
        d: sprigPath(x, y, dir, length),
        color: layer.colors[Math.floor(rand() * layer.colors.length)],
        width: layer.width,
        depth: Math.sin(theta),
        layer: li,
      });
    }
  });
  return sprigs;
}

// A small collar of sprigs drawn in front of a candle's base so it sits inside the greenery.
function buildCollar(x: number, y: number, seed: number): Sprig[] {
  const rand = seeded(seed);
  return Array.from({ length: 7 }, (_, i) => {
    const sx = x + (rand() - 0.5) * 30;
    const sy = y + 2 + rand() * 6;
    const dir = (i % 2 ? 0 : Math.PI) + (rand() - 0.5) * 1.2;
    return {
      d: sprigPath(sx, sy, dir, 12 + rand() * 8),
      color: ['#1d4d34', '#2c6a48', '#3f8a5c'][i % 3],
      width: 1.2,
      depth: 1,
      layer: 1,
    };
  });
}

const WREATH = buildWreath();
const BACK_SPRIGS = WREATH.filter((s) => s.depth < 0).sort((a, b) => a.layer - b.layer);
const FRONT_SPRIGS = WREATH.filter((s) => s.depth >= 0).sort((a, b) => a.layer - b.layer);

const PINE_CONES = [-165, -90, -15, 72, 112].map((a, i) => ({ ...onRing(a), angle: a, rot: -30 + i * 17 }));
const BERRIES = [-145, -105, -35, 5, 52, 92, 130, 178].map((a) => ({ ...onRing(a), angle: a }));

// Twinkling stars behind the wreath (percent positions).
const STARS = (() => {
  const rand = seeded(1225);
  return Array.from({ length: 34 }, () => ({
    left: rand() * 100,
    top: rand() * 100,
    size: 1 + rand() * 2.2,
    delay: rand() * 4,
    dur: 2.2 + rand() * 2.5,
  }));
})();

// ---------------------------------------------------------------------------
// Pieces
// ---------------------------------------------------------------------------

const FLAME_OUTER =
  'M0 0C-6.5 -1 -7 -9 -4.2 -15C-2.4 -19.5 -0.6 -23 0 -28C1.2 -22 3.4 -19 5 -14.5C7.2 -8.5 6.2 -1 0 0Z';
const FLAME_INNER =
  'M0 -1.5C-3.4 -2 -3.8 -7 -2.2 -11C-1.2 -13.5 -0.3 -15.5 0 -18C0.8 -15 2 -13 2.8 -10.5C3.8 -6.5 3.2 -2 0 -1.5Z';

// Bottom-centre origin for SVG transforms, so flames grow from and sway around the wick.
const FROM_WICK = { transformBox: 'fill-box' as const, originX: 0.5, originY: 1 };

function Flame({ litAt, sway, still }: { litAt: number; sway: number; still: boolean }) {
  return (
    <g>
      {/* Ignition spark */}
      <motion.circle
        r={2.6}
        cy={-4}
        fill="#fff8dc"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: [0, 1, 0], scale: [0, 2.4, 0] }}
        transition={{ delay: litAt - 0.15, duration: 0.5, ease: 'easeOut' }}
        style={{ transformBox: 'fill-box', originX: 0.5, originY: 0.5 }}
      />
      {/* Flame catches and grows from the wick */}
      <motion.g
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: [0, 1.25, 0.9, 1] }}
        transition={{ delay: litAt, duration: 0.9, ease: 'easeOut' }}
        style={FROM_WICK}
      >
        {/* Continuous candle-like flicker and sway */}
        <motion.g
          animate={
            still
              ? undefined
              : {
                  rotate: [-3, 4, -2, 5, -4, 2, -3],
                  scaleY: [1, 1.09, 0.93, 1.06, 0.96, 1.04, 1],
                  scaleX: [1, 0.93, 1.05, 0.95, 1.03, 0.97, 1],
                }
          }
          transition={{ delay: litAt + 0.9, duration: sway, repeat: Infinity, ease: 'easeInOut' }}
          style={FROM_WICK}
        >
          <path d={FLAME_OUTER} fill="url(#xw-flame-outer)" />
          <path d={FLAME_INNER} fill="url(#xw-flame-inner)" />
          <ellipse cx={0} cy={-2.5} rx={1.9} ry={2.8} fill="#6b93ff" opacity={0.55} />
        </motion.g>
      </motion.g>
    </g>
  );
}

function Halo({ x, y, litAt, sway, size, still }: { x: number; y: number; litAt: number; sway: number; size: number; still: boolean }) {
  return (
    <g transform={`translate(${r1(x)} ${r1(y)})`}>
      <motion.g
        initial={{ opacity: 0, scale: 0.3 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: litAt + 0.1, duration: 1.1, ease: 'easeOut' }}
        style={{ transformBox: 'fill-box', originX: 0.5, originY: 0.5 }}
      >
        <motion.circle
          r={size}
          fill="url(#xw-halo)"
          animate={still ? undefined : { opacity: [1, 0.8, 1, 0.86, 1], scale: [1, 1.05, 0.97, 1.03, 1] }}
          transition={{ delay: litAt + 1.2, duration: sway * 1.3, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformBox: 'fill-box', originX: 0.5, originY: 0.5 }}
        />
      </motion.g>
    </g>
  );
}

function CandleBody({ w, h, tone }: { w: number; h: number; tone: Tone }) {
  const top = WAX[tone].top;
  return (
    <g>
      <ellipse cx={0} cy={0} rx={w / 2} ry={3.6} fill={`url(#xw-wax-${tone})`} />
      <rect x={-w / 2} y={-h} width={w} height={h} fill={`url(#xw-wax-${tone})`} />
      <ellipse cx={0} cy={-h} rx={w / 2} ry={3.6} fill={top} />
      {/* A wax drip over the rim */}
      <path
        d={`M${-w / 2 + 2.5} ${-h + 1}q0 7 1.6 10.5q1.6 2.6 3.2 0q1.2 -4 0.6 -10.2z`}
        fill={top}
        opacity={0.9}
      />
      <line x1={0} y1={-h} x2={0.6} y2={-h - 6.5} stroke="#2b1d14" strokeWidth={1.4} strokeLinecap="round" />
    </g>
  );
}

function SprigGroup({ sprigs }: { sprigs: Sprig[] }) {
  return (
    <g fill="none" strokeLinecap="round">
      {sprigs.map((s, i) => (
        <path key={i} d={s.d} stroke={s.color} strokeWidth={s.width} />
      ))}
    </g>
  );
}

function Decorations({ front }: { front: boolean }) {
  const inHalf = (a: number) => (front ? Math.sin(deg(a)) >= 0 : Math.sin(deg(a)) < 0);
  return (
    <g>
      {PINE_CONES.filter((c) => inHalf(c.angle)).map((c, i) => (
        <g key={`c${i}`} transform={`translate(${r1(c.x)} ${r1(c.y)}) rotate(${c.rot})`}>
          <ellipse rx={5.5} ry={8.5} fill="#6e4126" />
          {[-5, -2, 1, 4].map((k) => (
            <path key={k} d={`M-4.6 ${k}Q0 ${k + 3} 4.6 ${k}`} stroke="#3a2012" strokeWidth={0.9} fill="none" />
          ))}
          <ellipse cx={-1.8} cy={-2.5} rx={1.5} ry={3.2} fill="#a8724a" opacity={0.45} />
        </g>
      ))}
      {BERRIES.filter((b) => inHalf(b.angle)).map((b, i) => (
        <g key={`b${i}`} transform={`translate(${r1(b.x)} ${r1(b.y)})`}>
          {[
            [0, 0],
            [4.2, 1.6],
            [1.4, 4.4],
          ].map(([bx, by], j) => (
            <g key={j}>
              <circle cx={bx} cy={by} r={2.5} fill="#b3202a" />
              <circle cx={bx - 0.8} cy={by - 0.8} r={0.7} fill="#ffb3b3" opacity={0.8} />
            </g>
          ))}
        </g>
      ))}
    </g>
  );
}

// Geometry for each candle, resolved once.
const ADVENT_GEOM = ADVENT.map((c, i) => {
  const { x, y } = onRing(c.angle);
  const back = Math.sin(deg(c.angle)) < 0;
  const w = back ? 22 : 25;
  const h = back ? 70 : 78;
  return { ...c, order: i, x, y, w, h, back, collar: buildCollar(x, y, 77 + i * 13) };
});
const CHRIST_GEOM = { x: CX, y: CY + 2, w: 30, h: 112 };

const CHRIST_ORDER = ADVENT.length;

function AdventCandle({ c, lit, still }: { c: (typeof ADVENT_GEOM)[number]; lit: boolean; still: boolean }) {
  return (
    <g>
      <g transform={`translate(${r1(c.x)} ${r1(c.y)})`}>
        <CandleBody w={c.w} h={c.h} tone={c.tone} />
        {lit && (
          <g transform={`translate(0.6 ${-c.h - 6})`}>
            <Flame litAt={c.litAt} sway={c.sway} still={still} />
          </g>
        )}
      </g>
      <SprigGroup sprigs={c.collar} />
    </g>
  );
}

// ---------------------------------------------------------------------------
// The wreath scene
// ---------------------------------------------------------------------------

// Ambient warmth that builds as each candle is lit (glow level reached per candle).
const GLOW_LEVELS = [0.22, 0.38, 0.52, 0.64, 0.95];

function glowSteps(lit: number): [number, number][] {
  return [
    [0, 0],
    [LIGHTING_ORDER[0].litAt - 0.1, 0],
    ...LIGHTING_ORDER.slice(0, lit).map((c, i): [number, number] => [c.litAt + 0.4, GLOW_LEVELS[i]]),
  ];
}

function Wreath({ lit, still }: { lit: number; still: boolean }) {
  const back = ADVENT_GEOM.filter((c) => c.back);
  const front = ADVENT_GEOM.filter((c) => !c.back);
  const isLit = (order: number) => order < lit;
  const steps = glowSteps(lit);
  const glowEnd = steps[steps.length - 1][0];

  return (
    <svg
      viewBox="0 10 400 300"
      className="h-auto w-full overflow-visible"
      role="img"
      aria-label={`An Advent wreath with ${lit} of its five candles being lit`}
    >
      <defs>
        {(Object.keys(WAX) as Tone[]).map((tone) => (
          <linearGradient key={tone} id={`xw-wax-${tone}`} x1="0" y1="0" x2="1" y2="0">
            {WAX[tone].stops.map((color, i) => (
              <stop key={i} offset={[0, 0.22, 0.4, 0.75, 1][i]} stopColor={color} />
            ))}
          </linearGradient>
        ))}
        <linearGradient id="xw-flame-outer" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ff7a1a" stopOpacity={0.95} />
          <stop offset="0.5" stopColor="#ffae2e" stopOpacity={0.95} />
          <stop offset="1" stopColor="#ffe9a8" stopOpacity={0.55} />
        </linearGradient>
        <radialGradient id="xw-flame-inner" cx="0.5" cy="0.8" r="0.8">
          <stop offset="0" stopColor="#fffef6" />
          <stop offset="0.55" stopColor="#fff1b8" />
          <stop offset="1" stopColor="#ffd25e" stopOpacity={0.6} />
        </radialGradient>
        <radialGradient id="xw-halo">
          <stop offset="0" stopColor="#ffd98a" stopOpacity={0.6} />
          <stop offset="0.35" stopColor="#ffb547" stopOpacity={0.22} />
          <stop offset="1" stopColor="#ff9a2e" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="xw-ambient">
          <stop offset="0" stopColor="#ffbf5e" stopOpacity={0.4} />
          <stop offset="0.6" stopColor="#ff9a3c" stopOpacity={0.1} />
          <stop offset="1" stopColor="#ff9a3c" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="xw-holder" cx="0.4" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fde68a" />
          <stop offset="0.6" stopColor="#d4a23a" />
          <stop offset="1" stopColor="#8a6318" />
        </radialGradient>
        <filter id="xw-soft" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      {/* Shadow and the warm light that builds with each candle */}
      <ellipse cx={CX} cy={CY + 16} rx={178} ry={64} fill="#000" opacity={0.45} filter="url(#xw-soft)" />
      <motion.ellipse
        cx={CX}
        cy={CY - 30}
        rx={230}
        ry={150}
        fill="url(#xw-ambient)"
        initial={{ opacity: 0 }}
        animate={{ opacity: steps.map(([, v]) => v) }}
        transition={{ duration: glowEnd, times: steps.map(([t]) => t / glowEnd), ease: 'easeOut' }}
      />

      {/* Back half of the wreath, then the candles standing in it */}
      <SprigGroup sprigs={BACK_SPRIGS} />
      <Decorations front={false} />
      {back.map((c) => (
        <AdventCandle key={c.id} c={c} lit={isLit(c.order)} still={still} />
      ))}

      {/* Christ candle on its holder in the centre */}
      <g transform={`translate(${CHRIST_GEOM.x} ${CHRIST_GEOM.y})`}>
        <ellipse cx={0} cy={3} rx={27} ry={7.5} fill="#6b4a10" />
        <ellipse cx={0} cy={1} rx={27} ry={7.5} fill="url(#xw-holder)" />
        <CandleBody w={CHRIST_GEOM.w} h={CHRIST_GEOM.h} tone="white" />
        {isLit(CHRIST_ORDER) && (
          <g transform={`translate(0.6 ${-CHRIST_GEOM.h - 6}) scale(1.25)`}>
            <Flame litAt={CHRIST.litAt} sway={CHRIST.sway} still={still} />
          </g>
        )}
      </g>

      {/* Front half of the wreath and its candles */}
      <SprigGroup sprigs={FRONT_SPRIGS} />
      <Decorations front />
      {front.map((c) => (
        <AdventCandle key={c.id} c={c} lit={isLit(c.order)} still={still} />
      ))}

      {/* Candle light spilling over everything */}
      <g style={{ mixBlendMode: 'screen' }}>
        {ADVENT_GEOM.filter((c) => isLit(c.order)).map((c) => (
          <Halo key={c.id} x={c.x + 0.6} y={c.y - c.h - 18} litAt={c.litAt} sway={c.sway} size={46} still={still} />
        ))}
        {isLit(CHRIST_ORDER) && (
          <Halo
            x={CHRIST_GEOM.x + 0.6}
            y={CHRIST_GEOM.y - CHRIST_GEOM.h - 22}
            litAt={CHRIST.litAt}
            sway={CHRIST.sway}
            size={64}
            still={still}
          />
        )}
      </g>
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Overlay
// ---------------------------------------------------------------------------

const WORDS = LIGHTING_ORDER.map((c) => ({ word: c.word, tone: c.tone, litAt: c.litAt }));

export default function ChristmasGreeting() {
  const [visible, setVisible] = useState(false);
  const [lit, setLit] = useState(0);
  const still = useReducedMotion() ?? false;
  const text = textTimes(lit);

  useEffect(() => {
    // Decide on the visitor's clock, after hydration, since the site is statically exported.
    const candles = candlesLitAt(Date.now());
    if (candles === 0) return; // Christmas season is over

    let seen = false;
    try {
      seen = sessionStorage.getItem(STORAGE_KEY) === 'true';
    } catch {
      // Storage unavailable (private mode) - just show the greeting.
    }
    if (seen) return;

    try {
      sessionStorage.setItem(STORAGE_KEY, 'true');
    } catch {
      // Ignore - the greeting still auto-dismisses below.
    }

    setLit(candles);
    setVisible(true);
    const timer = setTimeout(() => setVisible(false), DISPLAY_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVisible(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: EXIT_SECONDS, ease: 'easeOut' }}
          onClick={() => setVisible(false)}
          role="dialog"
          aria-label="Christmas greeting"
          className="fixed inset-0 z-[100] flex cursor-pointer items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,_#13234a_0%,_#0a1430_55%,_#050a1c_100%)]"
        >
          {/* Twinkling night sky */}
          {STARS.map((s, i) => (
            <motion.span
              key={i}
              aria-hidden
              className="absolute rounded-full bg-amber-50"
              style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size }}
              initial={{ opacity: 0 }}
              animate={still ? { opacity: 0.5 } : { opacity: [0.15, 0.85, 0.15] }}
              transition={{ delay: s.delay, duration: s.dur, repeat: still ? 0 : Infinity, ease: 'easeInOut' }}
            />
          ))}

          <div className="relative flex flex-col items-center px-5 text-center">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-amber-300/80 sm:text-xs"
            >
              {EYEBROW}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.1, delay: T.wreath, ease: 'easeOut' }}
              className="mt-2"
              style={{ width: 'min(94vw, 42rem, 66vh)' }}
            >
              <Wreath lit={lit} still={still} />
            </motion.div>

            {/* Hope · Peace · Joy · Love · Christ, each word lit with its candle */}
            <div className="-mt-1 flex flex-wrap items-center justify-center gap-x-2 text-[0.7rem] font-semibold uppercase tracking-[0.25em] sm:gap-x-3 sm:text-sm">
              {WORDS.map((w, i) => (
                <span key={w.word} className="flex items-center gap-2 sm:gap-3">
                  {i > 0 && <span className="text-blue-300/30">·</span>}
                  <motion.span
                    initial={{ opacity: 0.18, color: '#8a9bc0' }}
                    // Words of candles not yet lit stay dim
                    animate={i < lit ? { opacity: 1, color: WAX[w.tone].word } : undefined}
                    transition={{ delay: w.litAt + 0.15, duration: 0.8 }}
                  >
                    {w.word}
                  </motion.span>
                </span>
              ))}
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: text.headline, ease: 'easeOut' }}
              className="mt-6 text-balance bg-gradient-to-r from-amber-200 via-amber-300 to-amber-100 bg-clip-text text-3xl font-bold leading-tight text-transparent sm:text-5xl md:text-6xl"
            >
              {HEADLINE}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: text.verse }}
              className="mx-auto mt-4 max-w-xl text-balance text-sm italic leading-relaxed text-blue-100/85 sm:text-base"
            >
              {VERSE}
              <span className="mt-1 block text-xs not-italic tracking-wide text-amber-300/70">{VERSE_REF}</span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.55 }}
              transition={{ duration: 0.8, delay: text.hint }}
              className="mt-6 text-xs tracking-wide text-blue-200"
            >
              Tap anywhere to continue
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

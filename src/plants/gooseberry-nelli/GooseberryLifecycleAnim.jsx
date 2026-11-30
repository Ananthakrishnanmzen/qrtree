import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, ShieldCheck } from 'lucide-react';

const STAGES = [
  { id: 0, code: '01', label: '01 · Ribbed Nelli Drop', shortLabel: 'Berry Drop', duration: 1300 },
  { id: 1, code: '02', label: '02 · Stone Germination', shortLabel: 'Germination', duration: 1400 },
  { id: 2, code: '03', label: '03 · Feathery Pinnate Sapling', shortLabel: 'Feathery Sprig', duration: 1400 },
  { id: 3, code: '04', label: '04 · Feathery Branches & Berries', shortLabel: 'Pinnate Crown', duration: 1500 },
  { id: 4, code: '05', label: '05 · Nelli Crest', shortLabel: 'Crest', duration: null },
];

/* Translucent pale-green 6-ribbed round gooseberry/nelli fruit */
function NelliBerry({ scale = 1, fill = 'url(#gn-berry-grad)', stroke = '#BEF264' }) {
  return (
    <g transform={`scale(${scale})`}>
      <circle cx="0" cy="0" r="24" fill={fill} stroke={stroke} strokeWidth="1.4" />
      {/* 6 delicate translucent vertical ribs */}
      <path d="M 0 -24 L 0 24" fill="none" stroke="#39FF14" strokeWidth="1.15" strokeOpacity="0.82" />
      <path d="M 0 -24 C -11 -14 -11 14 0 24" fill="none" stroke="#ECFCCB" strokeWidth="1" strokeOpacity="0.65" />
      <path d="M 0 -24 C 11 -14 11 14 0 24" fill="none" stroke="#ECFCCB" strokeWidth="1" strokeOpacity="0.65" />
      <path d="M 0 -24 C -20 -10 -20 10 0 24" fill="none" stroke="#39FF14" strokeWidth="0.9" strokeOpacity="0.55" />
      <path d="M 0 -24 C 20 -10 20 10 0 24" fill="none" stroke="#39FF14" strokeWidth="0.9" strokeOpacity="0.55" />
      {/* Top stem dimple & glossy highlight */}
      <circle cx="0" cy="-22" r="2.2" fill="#4D7C0F" />
      <path d="M -13 -11 C -16 -3 -15 7 -9 14" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.45" />
    </g>
  );
}

/* Delicate feathery pinnate branchlet with rows of tiny leaflets */
function FeatherySprig({ length = 72, pairs = 8, leafColor = 'url(#gn-leaf-grad)' }) {
  const step = length / (pairs + 1);
  return (
    <g>
      <path d={`M 0 0 Q ${length * 0.5} -5 ${length} 3`} fill="none" stroke="#84CC16" strokeWidth="1.4" strokeLinecap="round" />
      {Array.from({ length: pairs }).map((_, idx) => {
        const x = step * (idx + 1);
        const y = -Math.sin(((idx + 1) / (pairs + 1)) * Math.PI) * 3.5 + (idx / pairs) * 2;
        const size = 1 - Math.abs(idx - pairs * 0.45) / (pairs * 1.1);
        const w = 10 * size + 4;
        return (
          <g key={idx} transform={`translate(${x}, ${y})`}>
            <ellipse cx="0" cy={-w * 0.55} rx="2.4" ry={w * 0.55} fill={leafColor} stroke="#39FF14" strokeWidth="0.45" transform="rotate(-18)" />
            <ellipse cx="0" cy={w * 0.55} rx="2.4" ry={w * 0.55} fill={leafColor} stroke="#39FF14" strokeWidth="0.45" transform="rotate(18)" />
          </g>
        );
      })}
    </g>
  );
}

function StageZeroDrop() {
  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 0.2 }}
    >
      <circle cx="180" cy="144" r="96" fill="url(#gn-lime-aura)" opacity="0.58" />

      <motion.g
        initial={{ rotate: 1.5 }}
        animate={{ rotate: [1.5, 1.5, -2.2, 0] }}
        transition={{ duration: 0.72, times: [0, 0.2, 0.55, 1], ease: 'easeOut' }}
        style={{ originX: 0, originY: 0.5 }}
      >
        <g transform="translate(96, 30) rotate(8)">
          <FeatherySprig length={106} pairs={10} />
        </g>
      </motion.g>

      <path d="M 16 246 Q 180 234 344 246 L 344 300 L 16 300 Z" fill="url(#gn-soil-grad)" />
      <path d="M 28 245 Q 180 234 332 245" fill="none" stroke="#39FF14" strokeWidth="1.5" strokeOpacity="0.45" filter="url(#gn-neon-glow)" />

      <motion.ellipse
        cx="180"
        cy="242"
        rx="28"
        ry="6"
        fill="#000000"
        initial={{ scale: 0.25, opacity: 0.12 }}
        animate={{ scale: 1, opacity: 0.72 }}
        transition={{ delay: 0.16, type: 'spring', stiffness: 205, damping: 14 }}
      />
      <motion.ellipse
        cx="180"
        cy="241"
        rx="24"
        ry="5.5"
        fill="none"
        stroke="#BEF264"
        strokeWidth="1.6"
        initial={{ scale: 0.3, opacity: 0 }}
        animate={{ scale: [0.3, 1.85, 2.25], opacity: [0, 0.8, 0] }}
        transition={{ delay: 0.44, duration: 0.65, ease: 'easeOut' }}
      />
      <motion.ellipse
        cx="180"
        cy="241"
        rx="18"
        ry="4.5"
        fill="none"
        stroke="#39FF14"
        strokeWidth="1.2"
        initial={{ scale: 0.2, opacity: 0 }}
        animate={{ scale: [0.2, 1.45, 1.85], opacity: [0, 0.68, 0] }}
        transition={{ delay: 0.5, duration: 0.6, ease: 'easeOut' }}
      />

      <g transform="translate(180, 0)">
        <motion.g
          initial={{ y: 74, rotate: -10, scale: 0.96 }}
          animate={{ y: 214, rotate: 16, scale: 1 }}
          transition={{ delay: 0.14, type: 'spring', stiffness: 215, damping: 12, mass: 1.05 }}
          filter="url(#gn-neon-glow)"
        >
          <NelliBerry scale={1.08} />
        </motion.g>
      </g>
    </motion.g>
  );
}

function StageOneGermination() {
  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 0.22 }}
    >
      <circle cx="180" cy="186" r="98" fill="url(#gn-lime-aura)" opacity="0.5" />
      <path d="M 12 172 Q 180 140 348 172 L 348 300 L 12 300 Z" fill="url(#gn-soil-grad)" />
      <path d="M 24 170 Q 180 141 336 170" fill="none" stroke="#39FF14" strokeWidth="1.6" strokeOpacity="0.55" filter="url(#gn-neon-glow)" />

      <g filter="url(#gn-neon-glow)">
        <motion.path
          d="M 180 198 C 179 220 182 244 178 266 C 177 274 179 282 178 288"
          fill="none"
          stroke="#39FF14"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
        {[
          { d: 'M 179 216 C 160 222 144 233 128 249', delay: 0.24, w: 1.8 },
          { d: 'M 181 220 C 200 226 218 238 234 252', delay: 0.28, w: 1.8 },
          { d: 'M 180 242 C 164 252 150 264 138 278', delay: 0.44, w: 1.4 },
          { d: 'M 180 244 C 196 254 210 266 222 280', delay: 0.48, w: 1.4 },
        ].map((r, i) => (
          <motion.path
            key={i}
            d={r.d}
            fill="none"
            stroke="#39FF14"
            strokeWidth={r.w}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.9 }}
            transition={{ delay: r.delay, duration: 0.62, ease: 'easeOut' }}
          />
        ))}
      </g>

      {/* Hexagonal cream-tan nelli stone */}
      <g transform="translate(180, 184)">
        <motion.g initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.35 }}>
          <polygon points="0,-16 14,-8 14,8 0,16 -14,8 -14,-8" fill="url(#gn-stone-grad)" stroke="#E5D3B3" strokeWidth="1.2" />
          <line x1="0" y1="-16" x2="0" y2="16" stroke="#39FF14" strokeWidth="1" strokeOpacity="0.7" />
        </motion.g>
      </g>

      <motion.path
        d="M 180 168 C 179 144 182 118 180 86"
        fill="none"
        stroke="#39FF14"
        strokeWidth="3.2"
        strokeLinecap="round"
        filter="url(#gn-neon-glow)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.32, duration: 0.72, ease: 'easeOut' }}
      />

      <g transform="translate(180, 96)">
        <motion.g
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.76, type: 'spring', stiffness: 200, damping: 14 }}
        >
          <g transform="rotate(-148)">
            <FeatherySprig length={42} pairs={5} />
          </g>
          <g transform="rotate(-32)">
            <FeatherySprig length={42} pairs={5} />
          </g>
        </motion.g>
      </g>
    </motion.g>
  );
}

function StageTwoFeatherySapling() {
  const sprigs = [
    { y: 196, rot: -156, len: 74, pairs: 8, delay: 0.36 },
    { y: 186, rot: -24, len: 74, pairs: 8, delay: 0.42 },
    { y: 156, rot: -146, len: 80, pairs: 9, delay: 0.5 },
    { y: 146, rot: -34, len: 80, pairs: 9, delay: 0.56 },
    { y: 114, rot: -134, len: 68, pairs: 7, delay: 0.64 },
    { y: 108, rot: -46, len: 68, pairs: 7, delay: 0.7 },
  ];

  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 0.22 }}
    >
      <circle cx="180" cy="136" r="105" fill="url(#gn-lime-aura)" opacity="0.48" />
      <path d="M 16 258 Q 180 248 344 258 L 344 300 L 16 300 Z" fill="url(#gn-soil-grad)" />
      <path d="M 36 257 Q 180 248 324 257" fill="none" stroke="#39FF14" strokeWidth="1.4" strokeOpacity="0.45" />

      <motion.path
        d="M 180 256 C 179 210 182 146 180 80"
        fill="none"
        stroke="url(#gn-stem-grad)"
        strokeWidth="4.6"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      />

      {sprigs.map((s, idx) => (
        <g key={idx} transform={`translate(180, ${s.y}) rotate(${s.rot})`}>
          <motion.g
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1, rotate: [-1.8, 1.8, -1.8] }}
            transition={{
              scale: { delay: s.delay, type: 'spring', stiffness: 175, damping: 14 },
              opacity: { delay: s.delay, duration: 0.25 },
              rotate: { delay: s.delay + 0.2, duration: 2.3, repeat: Infinity, ease: 'easeInOut' },
            }}
          >
            <FeatherySprig length={s.len} pairs={s.pairs} />
          </motion.g>
        </g>
      ))}
    </motion.g>
  );
}

function StageThreeFeatheryTree() {
  /* Delicate arching pinnate branchlets draped along light-barked branches */
  const branchlets = [
    { x: -34, y: -38, rot: -158, len: 74, pairs: 9, delay: 0.36 },
    { x: 32, y: -40, rot: -22, len: 74, pairs: 9, delay: 0.4 },
    { x: -46, y: -64, rot: -168, len: 70, pairs: 8, delay: 0.46 },
    { x: 46, y: -64, rot: -12, len: 70, pairs: 8, delay: 0.5 },
    { x: -18, y: -82, rot: -136, len: 68, pairs: 8, delay: 0.54 },
    { x: 18, y: -82, rot: -44, len: 68, pairs: 8, delay: 0.58 },
    { x: -24, y: -22, rot: 172, len: 64, pairs: 7, delay: 0.62 },
    { x: 24, y: -22, rot: 8, len: 64, pairs: 7, delay: 0.66 },
  ];

  /* Translucent pale-green 6-ribbed round berries tucked closely along twigs */
  const berries = [
    { x: -56, y: -48, scale: 0.28, delay: 0.68 },
    { x: -74, y: -56, scale: 0.26, delay: 0.74 },
    { x: 56, y: -48, scale: 0.28, delay: 0.72 },
    { x: 74, y: -56, scale: 0.26, delay: 0.78 },
    { x: -34, y: -84, scale: 0.27, delay: 0.82 },
    { x: 34, y: -84, scale: 0.27, delay: 0.86 },
    { x: -42, y: -20, scale: 0.26, delay: 0.9 },
    { x: 42, y: -20, scale: 0.26, delay: 0.94 },
  ];

  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.22 } }}
      transition={{ duration: 0.25 }}
    >
      <circle cx="180" cy="130" r="118" fill="url(#gn-lime-aura)" opacity="0.5" />
      <path d="M 14 266 Q 180 256 346 266 L 346 300 L 14 300 Z" fill="url(#gn-soil-grad)" />
      <path d="M 28 265 Q 180 256 332 265" fill="none" stroke="#39FF14" strokeWidth="1.4" strokeOpacity="0.45" />

      {/* Graceful pale light-barked trunk and arching branches */}
      <motion.g
        initial={{ scaleY: 0.3, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        style={{ originX: 0.5, originY: 1 }}
      >
        <path
          d="M 158 266 C 166 238 170 202 170 162 L 134 114 L 142 110 L 173 148 L 178 96 L 184 96 L 189 148 L 222 110 L 228 114 L 190 162 C 190 202 194 238 202 266 Z"
          fill="url(#gn-bark-grad)"
          stroke="#CBD5E1"
          strokeWidth="1.1"
          strokeOpacity="0.65"
        />
      </motion.g>

      {/* Airy feathery crown with tucked translucent nelli berries */}
      <g transform="translate(180, 166)">
        <motion.g
          animate={{ rotate: [-1.4, 1.4, -1.4] }}
          transition={{ duration: 2.9, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Soft airy foliage halo behind sprigs */}
          <ellipse cx="0" cy="-64" rx="92" ry="58" fill="#064E3B" opacity="0.35" />

          {branchlets.map((b, idx) => (
            <g key={idx} transform={`translate(${b.x}, ${b.y}) rotate(${b.rot})`}>
              <motion.g
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: b.delay, type: 'spring', stiffness: 175, damping: 14 }}
              >
                <FeatherySprig length={b.len} pairs={b.pairs} />
              </motion.g>
            </g>
          ))}

          {berries.map((br, idx) => (
            <g key={idx} transform={`translate(${br.x}, ${br.y})`}>
              <motion.g
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: br.delay, type: 'spring', stiffness: 240, damping: 13 }}
                filter="url(#gn-neon-glow)"
              >
                <NelliBerry scale={br.scale} />
              </motion.g>
            </g>
          ))}
        </motion.g>
      </g>
    </motion.g>
  );
}

function StageFourCrest() {
  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 0.35 }}
    >
      <motion.circle
        cx="180"
        cy="144"
        r="116"
        fill="url(#gn-crest-aura)"
        animate={{ scale: [0.96, 1.05, 0.96], opacity: [0.65, 0.92, 0.65] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: 0.5, originY: 0.5 }}
      />

      <g transform="translate(180, 144)">
        <motion.g animate={{ rotate: 360 }} transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}>
          <circle
            cx="0"
            cy="0"
            r="102"
            fill="none"
            stroke="#39FF14"
            strokeWidth="1.6"
            strokeDasharray="6 9"
            strokeOpacity="0.72"
            filter="url(#gn-neon-glow)"
          />
          {[0, 90, 180, 270].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <circle cx="0" cy="-102" r="2.6" fill="#BEF264" />
            </g>
          ))}
        </motion.g>
      </g>

      <g transform="translate(180, 144)">
        <motion.g
          initial={{ scale: 0.72, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 170, damping: 16 }}
        >
          <circle cx="0" cy="0" r="86" fill="#070B0F" stroke="#39FF14" strokeWidth="2.4" filter="url(#gn-neon-glow)" />
          <circle cx="0" cy="0" r="77" fill="none" stroke="#BEF264" strokeWidth="0.95" strokeOpacity="0.38" />

          {/* Graceful feathery pinnate sprig arching across the emblem */}
          <g transform="translate(-54, -22) rotate(-18)">
            <motion.g
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, type: 'spring', stiffness: 185, damping: 14 }}
              filter="url(#gn-neon-glow)"
            >
              <FeatherySprig length={106} pairs={10} />
            </motion.g>
          </g>

          {/* Luminous 6-ribbed pale-green nelli berry */}
          <g transform="translate(0, 16)">
            <motion.g
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.56, opacity: 1 }}
              transition={{ delay: 0.14, type: 'spring', stiffness: 165, damping: 15 }}
              filter="url(#gn-neon-glow)"
            >
              <NelliBerry scale={1} fill="url(#gn-crest-berry-fill)" stroke="#BEF264" />
            </motion.g>
          </g>
        </motion.g>
      </g>
    </motion.g>
  );
}

export default function GooseberryLifecycleAnim({ onSequenceComplete }) {
  const [stage, setStage] = useState(0);
  const [runId, setRunId] = useState(0);
  const onCompleteRef = useRef(onSequenceComplete);

  useEffect(() => {
    onCompleteRef.current = onSequenceComplete;
  }, [onSequenceComplete]);

  useEffect(() => {
    const currentStage = STAGES[stage];
    if (!currentStage || currentStage.duration === null) {
      onCompleteRef.current?.();
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setStage((prev) => Math.min(prev + 1, STAGES.length - 1));
    }, currentStage.duration);

    return () => window.clearTimeout(timer);
  }, [stage, runId]);

  const handleReplay = () => {
    setStage(0);
    setRunId((prev) => prev + 1);
  };

  const handleSelectStage = (index) => {
    setStage(index);
    setRunId((prev) => prev + 1);
  };

  const activeStage = STAGES[stage];
  const isFinalCrest = stage === STAGES.length - 1;

  return (
    <section
      aria-label="Gooseberry Nelli 5-stage botanical life-cycle animation"
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0D1117] shadow-2xl neon-emerald-glow"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#39FF14]/60 to-transparent"
      />

      <div className="relative z-10 flex items-center justify-between gap-3 px-4 pt-4 sm:px-6 sm:pt-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#050505]/80 px-3 py-1.5 backdrop-blur-sm">
          <span
            className={`h-2 w-2 rounded-full ${
              isFinalCrest
                ? 'bg-[#39FF14] shadow-[0_0_10px_#39FF14]'
                : 'animate-pulse bg-[#BEF264] shadow-[0_0_10px_#BEF264]'
            }`}
          />
          <span className="font-mono-tech text-[11px] font-medium tracking-wider text-zinc-200 uppercase sm:text-xs">
            {activeStage.label}
          </span>
        </div>

        <button
          type="button"
          onClick={handleReplay}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-[#050505]/85 px-3.5 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-[#39FF14]/60 hover:text-[#39FF14] active:scale-95"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Replay</span>
        </button>
      </div>

      <div className="relative mx-auto flex max-w-md flex-col items-center px-3 pt-2 pb-4 sm:px-6">
        <svg
          viewBox="0 0 360 292"
          className="h-auto w-full max-w-[360px] select-none overflow-visible"
          role="img"
          aria-label={activeStage.label}
        >
          <defs>
            <filter id="gn-neon-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.1" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <radialGradient id="gn-berry-grad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#ECFCCB" />
              <stop offset="52%" stopColor="#BEF264" />
              <stop offset="100%" stopColor="#4D7C0F" />
            </radialGradient>
            <radialGradient id="gn-crest-berry-fill" cx="35%" cy="30%" r="72%">
              <stop offset="0%" stopColor="#D9F99D" stopOpacity="0.88" />
              <stop offset="55%" stopColor="#65A30D" stopOpacity="0.78" />
              <stop offset="100%" stopColor="#14532D" stopOpacity="0.92" />
            </radialGradient>
            <linearGradient id="gn-leaf-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#39FF14" />
              <stop offset="55%" stopColor="#22C55E" />
              <stop offset="100%" stopColor="#065F46" />
            </linearGradient>
            <linearGradient id="gn-stem-grad" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#94A3B8" />
              <stop offset="55%" stopColor="#65A30D" />
              <stop offset="100%" stopColor="#39FF14" />
            </linearGradient>
            <linearGradient id="gn-bark-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#64748B" />
              <stop offset="50%" stopColor="#CBD5E1" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
            <linearGradient id="gn-stone-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5EBE0" />
              <stop offset="65%" stopColor="#C8B6A6" />
              <stop offset="100%" stopColor="#8D7B68" />
            </linearGradient>
            <linearGradient id="gn-soil-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#171C23" />
              <stop offset="40%" stopColor="#0B0E13" />
              <stop offset="100%" stopColor="#050505" />
            </linearGradient>
            <radialGradient id="gn-lime-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#BEF264" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="gn-crest-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#BEF264" stopOpacity="0.24" />
              <stop offset="55%" stopColor="#39FF14" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>
          </defs>

          <AnimatePresence mode="wait">
            {stage === 0 && <StageZeroDrop key={`s0-${runId}`} />}
            {stage === 1 && <StageOneGermination key={`s1-${runId}`} />}
            {stage === 2 && <StageTwoFeatherySapling key={`s2-${runId}`} />}
            {stage === 3 && <StageThreeFeatheryTree key={`s3-${runId}`} />}
            {stage === 4 && <StageFourCrest key={`s4-${runId}`} />}
          </AnimatePresence>
        </svg>

        <div className="flex min-h-[34px] items-center justify-center">
          <AnimatePresence mode="wait">
            {isFinalCrest ? (
              <motion.div
                key={`badge-${runId}`}
                initial={{ opacity: 0, y: 8, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ delay: 0.22, duration: 0.35 }}
                className="inline-flex items-center gap-2 rounded-full border border-[#39FF14]/45 bg-[#39FF14]/10 px-4 py-1.5 shadow-[0_0_20px_rgba(57,255,20,0.18)]"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[#39FF14]" />
                <span className="font-mono-tech text-[10px] font-semibold tracking-[0.18em] text-[#39FF14] uppercase sm:text-[11px]">
                  SPECIES VERIFIED · FLORA ARCHIVE
                </span>
              </motion.div>
            ) : (
              <motion.p
                key={`status-${stage}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="font-mono-tech text-[11px] tracking-widest text-zinc-500 uppercase"
              >
                Life-Cycle Time-Lapse · Stage {activeStage.code} / 05
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="border-t border-white/[0.08] bg-[#050505]/75 px-4 py-3.5 sm:px-6">
        <div className="grid grid-cols-5 gap-2">
          {STAGES.map((step, idx) => {
            const isPast = idx < stage;
            const isCurrent = idx === stage;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => handleSelectStage(idx)}
                className="group flex cursor-pointer flex-col gap-1.5 text-left focus:outline-none"
                title={step.label}
              >
                <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  {isPast && <div className="h-full w-full rounded-full bg-[#39FF14]" />}
                  {isCurrent && step.duration !== null && (
                    <motion.div
                      key={`fill-${idx}-${runId}`}
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: step.duration / 1000, ease: 'linear' }}
                      className="h-full rounded-full bg-gradient-to-r from-[#39FF14] to-[#BEF264]"
                    />
                  )}
                  {isCurrent && step.duration === null && (
                    <motion.div
                      key={`crest-fill-${runId}`}
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 0.45, ease: 'easeOut' }}
                      className="h-full rounded-full bg-[#39FF14] shadow-[0_0_10px_#39FF14]"
                    />
                  )}
                </div>
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`font-mono-tech text-[10px] font-semibold transition-colors ${
                      isCurrent ? 'text-[#39FF14]' : isPast ? 'text-zinc-300' : 'text-zinc-500 group-hover:text-zinc-300'
                    }`}
                  >
                    {step.code}
                  </span>
                  <span
                    className={`hidden truncate text-[10px] transition-colors sm:inline ${
                      isCurrent ? 'text-zinc-100' : isPast ? 'text-zinc-400' : 'text-zinc-600 group-hover:text-zinc-400'
                    }`}
                  >
                    {step.shortLabel}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}


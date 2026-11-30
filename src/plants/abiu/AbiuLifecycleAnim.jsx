import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, ShieldCheck } from 'lucide-react';

const STAGES = [
  { id: 0, code: '01', label: '01 · Golden Abiu Drop', shortLabel: 'Abiu Drop', duration: 1300 },
  { id: 1, code: '02', label: '02 · Seed Germination', shortLabel: 'Germination', duration: 1400 },
  { id: 2, code: '03', label: '03 · Drip-Tip Sapling', shortLabel: 'Sapling', duration: 1400 },
  { id: 3, code: '04', label: '04 · Upright Branches & Fruit', shortLabel: 'Yellow Fruits', duration: 1500 },
  { id: 4, code: '05', label: '05 · Abiu Crest', shortLabel: 'Crest', duration: null },
];

/* Smooth bright-yellow oval-round abiu silhouette with characteristic gentle apical point */
const ABIU_PATH =
  'M 0 -29 C 16 -28 24 -14 24 2 C 24 18 14 28 3 32 C 0 34 0 34 -3 32 C -14 28 -24 18 -24 2 C -24 -14 -16 -28 0 -29 Z';

function AbiuFruit({ scale = 1, fill = 'url(#ab-fruit-grad)', stroke = '#FDE047' }) {
  return (
    <g transform={`scale(${scale})`}>
      <path d={ABIU_PATH} fill={fill} stroke={stroke} strokeWidth="1.4" />
      <path d="M -11 -16 C -16 -4 -15 11 -8 21" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.58" />
      <line x1="0" y1="-36" x2="0" y2="-28" stroke="#84CC16" strokeWidth="2.4" strokeLinecap="round" />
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
      <circle cx="180" cy="144" r="98" fill="url(#ab-yellow-aura)" opacity="0.6" />

      <motion.g
        initial={{ rotate: 1.8 }}
        animate={{ rotate: [1.8, 1.8, -2, 0] }}
        transition={{ duration: 0.72, times: [0, 0.2, 0.55, 1], ease: 'easeOut' }}
        style={{ originX: 0, originY: 0.5 }}
      >
        <path d="M 86 24 Q 144 36 196 42" fill="none" stroke="#5C4033" strokeWidth="4.4" strokeLinecap="round" />
        {/* Glossy elongated pointed leaves */}
        <path d="M 136 33 C 122 16 96 14 78 26 C 98 37 120 39 136 33 Z" fill="url(#ab-leaf-grad)" stroke="#39FF14" strokeWidth="0.9" />
        <path d="M 164 38 C 178 20 206 16 222 26 C 204 38 182 42 164 38 Z" fill="url(#ab-leaf-grad)" stroke="#39FF14" strokeWidth="0.9" />
      </motion.g>

      <path d="M 16 246 Q 180 234 344 246 L 344 300 L 16 300 Z" fill="url(#ab-soil-grad)" />
      <path d="M 28 245 Q 180 234 332 245" fill="none" stroke="#39FF14" strokeWidth="1.5" strokeOpacity="0.45" filter="url(#ab-neon-glow)" />

      <motion.ellipse
        cx="180"
        cy="242"
        rx="30"
        ry="6.5"
        fill="#000000"
        initial={{ scale: 0.25, opacity: 0.12 }}
        animate={{ scale: 1, opacity: 0.74 }}
        transition={{ delay: 0.16, type: 'spring', stiffness: 195, damping: 14 }}
      />
      <motion.ellipse
        cx="180"
        cy="241"
        rx="26"
        ry="6"
        fill="none"
        stroke="#FDE047"
        strokeWidth="1.7"
        initial={{ scale: 0.3, opacity: 0 }}
        animate={{ scale: [0.3, 1.9, 2.3], opacity: [0, 0.82, 0] }}
        transition={{ delay: 0.44, duration: 0.65, ease: 'easeOut' }}
      />
      <motion.ellipse
        cx="180"
        cy="241"
        rx="20"
        ry="4.8"
        fill="none"
        stroke="#39FF14"
        strokeWidth="1.2"
        initial={{ scale: 0.2, opacity: 0 }}
        animate={{ scale: [0.2, 1.45, 1.85], opacity: [0, 0.7, 0] }}
        transition={{ delay: 0.5, duration: 0.6, ease: 'easeOut' }}
      />

      <g transform="translate(180, 0)">
        <motion.g
          initial={{ y: 76, rotate: -6, scale: 0.96 }}
          animate={{ y: 207, rotate: 14, scale: 1 }}
          transition={{ delay: 0.14, type: 'spring', stiffness: 210, damping: 12, mass: 1.1 }}
          filter="url(#ab-yellow-glow)"
        >
          <AbiuFruit scale={1.04} />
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
      <circle cx="180" cy="186" r="98" fill="url(#ab-emerald-aura)" opacity="0.5" />
      <path d="M 12 172 Q 180 140 348 172 L 348 300 L 12 300 Z" fill="url(#ab-soil-grad)" />
      <path d="M 24 170 Q 180 141 336 170" fill="none" stroke="#39FF14" strokeWidth="1.6" strokeOpacity="0.55" filter="url(#ab-neon-glow)" />

      <g filter="url(#ab-neon-glow)">
        <motion.path
          d="M 180 198 C 179 220 183 244 178 266 C 177 274 179 282 178 289"
          fill="none"
          stroke="#39FF14"
          strokeWidth="3.2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
        {[
          { d: 'M 179 216 C 158 222 140 232 124 248', delay: 0.24, w: 2.0 },
          { d: 'M 181 220 C 202 226 220 238 236 252', delay: 0.28, w: 2.0 },
          { d: 'M 180 242 C 162 252 148 264 136 278', delay: 0.44, w: 1.5 },
          { d: 'M 180 244 C 198 254 212 266 224 280', delay: 0.48, w: 1.5 },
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

      {/* Glossy dark oblong Sapotaceae seed with pale ventral hilum scar */}
      <g transform="translate(180, 184) rotate(-8)">
        <motion.g initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.35 }}>
          <ellipse cx="0" cy="0" rx="23" ry="12" fill="url(#ab-seed-grad)" stroke="#92400E" strokeWidth="1.2" />
          <ellipse cx="0" cy="4" rx="16" ry="3.5" fill="#E7D7C1" opacity="0.78" />
        </motion.g>
      </g>

      <motion.path
        d="M 180 168 L 180 86"
        fill="none"
        stroke="#39FF14"
        strokeWidth="3.5"
        strokeLinecap="round"
        filter="url(#ab-neon-glow)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.32, duration: 0.72, ease: 'easeOut' }}
      />

      <g transform="translate(180, 90)">
        <motion.g
          initial={{ scale: 0, rotate: 24, opacity: 0 }}
          animate={{ scale: 1, rotate: -14, opacity: 1 }}
          transition={{ delay: 0.76, type: 'spring', stiffness: 200, damping: 14 }}
        >
          <path d="M 0 0 C -14 -14 -38 -16 -52 -2 C -34 7 -14 6 0 0 Z" fill="url(#ab-leaf-grad)" stroke="#39FF14" strokeWidth="1" />
        </motion.g>
        <motion.g
          initial={{ scale: 0, rotate: -24, opacity: 0 }}
          animate={{ scale: 1, rotate: 14, opacity: 1 }}
          transition={{ delay: 0.82, type: 'spring', stiffness: 200, damping: 14 }}
        >
          <path d="M 0 0 C 14 -14 38 -16 52 -2 C 34 7 14 6 0 0 Z" fill="url(#ab-leaf-grad)" stroke="#39FF14" strokeWidth="1" />
        </motion.g>
      </g>
    </motion.g>
  );
}

function StageTwoSapling() {
  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 0.22 }}
    >
      <circle cx="180" cy="136" r="105" fill="url(#ab-emerald-aura)" opacity="0.48" />
      <path d="M 16 258 Q 180 248 344 258 L 344 300 L 16 300 Z" fill="url(#ab-soil-grad)" />
      <path d="M 36 257 Q 180 248 324 257" fill="none" stroke="#39FF14" strokeWidth="1.4" strokeOpacity="0.45" />

      <motion.path
        d="M 180 256 L 180 74"
        fill="none"
        stroke="url(#ab-stem-grad)"
        strokeWidth="5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      />

      {/* Glossy elongated pointed drip-tip leaves */}
      {[
        { y: 196, dir: -1, rot: -18, len: 76, delay: 0.34 },
        { y: 186, dir: 1, rot: 18, len: 76, delay: 0.4 },
        { y: 152, dir: -1, rot: -26, len: 82, delay: 0.48 },
        { y: 142, dir: 1, rot: 26, len: 82, delay: 0.54 },
        { y: 108, dir: -1, rot: -34, len: 72, delay: 0.62 },
        { y: 102, dir: 1, rot: 34, len: 72, delay: 0.68 },
      ].map((lf, idx) => (
        <g key={idx} transform={`translate(180, ${lf.y})`}>
          <motion.g
            initial={{ scale: 0, rotate: lf.dir * -30, opacity: 0 }}
            animate={{ scale: 1, rotate: lf.rot, opacity: 1 }}
            transition={{ delay: lf.delay, type: 'spring', stiffness: 180, damping: 14 }}
          >
            <path
              d={
                lf.dir < 0
                  ? `M 0 0 C -16 -16 -52 -14 -${lf.len} 6 C -48 16 -16 14 0 0 Z`
                  : `M 0 0 C 16 -16 52 -14 ${lf.len} 6 C 48 16 16 14 0 0 Z`
              }
              fill="url(#ab-leaf-grad)"
              stroke="#39FF14"
              strokeWidth="1.1"
            />
            <path
              d={lf.dir < 0 ? `M -2 0 Q -36 -2 -${lf.len - 4} 5` : `M 2 0 Q 36 -2 ${lf.len - 4} 5`}
              fill="none"
              stroke="#D9F99D"
              strokeWidth="1"
            />
          </motion.g>
        </g>
      ))}
    </motion.g>
  );
}

function StageThreeUprightAbiuTree() {
  /* Smooth bright-yellow oval-round abiu fruits growing closely along slender upright branches */
  const fruits = [
    { x: -34, y: -48, scale: 0.36, delay: 0.62 },
    { x: 34, y: -52, scale: 0.36, delay: 0.68 },
    { x: -50, y: -82, scale: 0.34, delay: 0.74 },
    { x: 52, y: -80, scale: 0.34, delay: 0.8 },
    { x: -12, y: -98, scale: 0.34, delay: 0.86 },
    { x: 16, y: -74, scale: 0.36, delay: 0.92 },
  ];

  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.22 } }}
      transition={{ duration: 0.25 }}
    >
      <circle cx="180" cy="128" r="118" fill="url(#ab-yellow-aura)" opacity="0.48" />
      <path d="M 14 266 Q 180 256 346 266 L 346 300 L 14 300 Z" fill="url(#ab-soil-grad)" />
      <path d="M 28 265 Q 180 256 332 265" fill="none" stroke="#39FF14" strokeWidth="1.4" strokeOpacity="0.45" />

      {/* Slender upright branching silhouette */}
      <motion.g
        initial={{ scaleY: 0.3, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        style={{ originX: 0.5, originY: 1 }}
      >
        <path
          d="M 164 266 C 170 236 173 200 174 156 L 146 98 L 152 94 L 176 142 L 178 76 L 184 76 L 186 142 L 210 94 L 216 98 L 188 156 C 189 200 192 236 198 266 Z"
          fill="url(#ab-trunk-grad)"
          stroke="#6B4C3B"
          strokeWidth="1.25"
        />
        <path d="M 176 168 L 128 118 M 184 168 L 232 118" fill="none" stroke="#5C4033" strokeWidth="3.8" strokeLinecap="round" />
      </motion.g>

      {/* Upright glossy elongated oval-pyramidal foliage & bright-yellow fruits */}
      <g transform="translate(180, 194)">
        <motion.g
          initial={{ scale: 0.48, opacity: 0 }}
          animate={{ scale: 1, opacity: 1, rotate: [-1.2, 1.2, -1.2] }}
          transition={{
            scale: { duration: 0.56, type: 'spring', stiffness: 155, damping: 14 },
            opacity: { duration: 0.35 },
            rotate: { delay: 0.35, duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          <path
            d="M -72 -46 C -80 -96 -42 -142 0 -150 C 42 -142 80 -96 72 -46 C 64 -24 36 -20 0 -22 C -36 -20 -64 -24 -72 -46 Z"
            fill="#064E3B"
            stroke="#39FF14"
            strokeWidth="1.2"
            strokeOpacity="0.5"
          />
          <ellipse cx="-38" cy="-68" rx="38" ry="44" fill="url(#ab-canopy-grad)" opacity="0.92" />
          <ellipse cx="38" cy="-68" rx="38" ry="44" fill="url(#ab-canopy-grad)" opacity="0.92" />
          <ellipse cx="0" cy="-102" rx="44" ry="46" fill="url(#ab-canopy-grad)" />
          <path
            d="M -62 -64 C -54 -112 -26 -144 0 -148 C 26 -144 54 -112 62 -64"
            fill="none"
            stroke="#39FF14"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeOpacity="0.65"
            filter="url(#ab-neon-glow)"
          />

          {/* Smooth bright-yellow oval-round abiu fruits along branches */}
          {fruits.map((f, idx) => (
            <g key={idx} transform={`translate(${f.x}, ${f.y})`}>
              <motion.g
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: f.delay, type: 'spring', stiffness: 230, damping: 13 }}
                filter="url(#ab-yellow-glow)"
              >
                <AbiuFruit scale={f.scale} />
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
        fill="url(#ab-crest-aura)"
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
            filter="url(#ab-neon-glow)"
          />
          {[0, 90, 180, 270].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <circle cx="0" cy="-102" r="2.6" fill="#FDE047" />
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
          <circle cx="0" cy="0" r="86" fill="#070B0F" stroke="#39FF14" strokeWidth="2.4" filter="url(#ab-neon-glow)" />
          <circle cx="0" cy="0" r="77" fill="none" stroke="#FDE047" strokeWidth="0.95" strokeOpacity="0.4" />

          {/* Glossy elongated drip-tip abiu leaf */}
          <motion.g
            initial={{ scale: 0, rotate: -18, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 185, damping: 14 }}
          >
            <path
              d="M 4 -36 C -16 -58 -46 -56 -64 -34 C -42 -24 -16 -24 4 -36 Z"
              fill="url(#ab-leaf-grad)"
              stroke="#39FF14"
              strokeWidth="1.3"
              filter="url(#ab-neon-glow)"
            />
            <path d="M 2 -36 Q -28 -44 -58 -35" fill="none" stroke="#D9F99D" strokeWidth="1.05" />
          </motion.g>

          {/* Smooth bright-yellow oval abiu emblem */}
          <g transform="translate(2, 12)">
            <motion.g
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.44, opacity: 1 }}
              transition={{ delay: 0.14, type: 'spring', stiffness: 165, damping: 15 }}
              filter="url(#ab-yellow-glow)"
            >
              <AbiuFruit scale={1} fill="url(#ab-crest-fruit-fill)" stroke="#FDE047" />
              <motion.path
                d="M 0 -20 L 0 24"
                fill="none"
                stroke="#39FF14"
                strokeWidth="1.25"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.42, duration: 0.48 }}
              />
            </motion.g>
          </g>
        </motion.g>
      </g>
    </motion.g>
  );
}

export default function AbiuLifecycleAnim({ onSequenceComplete }) {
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
      aria-label="Abiu 5-stage botanical life-cycle animation"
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
                : 'animate-pulse bg-[#FDE047] shadow-[0_0_10px_#FDE047]'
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
            <filter id="ab-neon-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.1" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="ab-yellow-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <radialGradient id="ab-fruit-grad" cx="34%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#FEF9C3" />
              <stop offset="46%" stopColor="#FACC15" />
              <stop offset="86%" stopColor="#EAB308" />
              <stop offset="100%" stopColor="#A16207" />
            </radialGradient>
            <radialGradient id="ab-crest-fruit-fill" cx="34%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.92" />
              <stop offset="56%" stopColor="#EAB308" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#713F12" stopOpacity="0.95" />
            </radialGradient>
            <linearGradient id="ab-leaf-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#39FF14" />
              <stop offset="55%" stopColor="#16A34A" />
              <stop offset="100%" stopColor="#064E3B" />
            </linearGradient>
            <linearGradient id="ab-stem-grad" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#5C4033" />
              <stop offset="55%" stopColor="#4D7C0F" />
              <stop offset="100%" stopColor="#39FF14" />
            </linearGradient>
            <linearGradient id="ab-trunk-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3B271D" />
              <stop offset="50%" stopColor="#634535" />
              <stop offset="100%" stopColor="#2A1C15" />
            </linearGradient>
            <linearGradient id="ab-seed-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#78350F" />
              <stop offset="60%" stopColor="#451A03" />
              <stop offset="100%" stopColor="#1C1917" />
            </linearGradient>
            <linearGradient id="ab-soil-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#171C23" />
              <stop offset="40%" stopColor="#0B0E13" />
              <stop offset="100%" stopColor="#050505" />
            </linearGradient>
            <radialGradient id="ab-canopy-grad" cx="45%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#22C55E" />
              <stop offset="55%" stopColor="#15803D" />
              <stop offset="100%" stopColor="#064E3B" />
            </radialGradient>
            <radialGradient id="ab-yellow-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FACC15" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="ab-emerald-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#39FF14" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="ab-crest-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FACC15" stopOpacity="0.24" />
              <stop offset="55%" stopColor="#39FF14" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>
          </defs>

          <AnimatePresence mode="wait">
            {stage === 0 && <StageZeroDrop key={`s0-${runId}`} />}
            {stage === 1 && <StageOneGermination key={`s1-${runId}`} />}
            {stage === 2 && <StageTwoSapling key={`s2-${runId}`} />}
            {stage === 3 && <StageThreeUprightAbiuTree key={`s3-${runId}`} />}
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
                      className="h-full rounded-full bg-gradient-to-r from-[#39FF14] to-[#FACC15]"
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


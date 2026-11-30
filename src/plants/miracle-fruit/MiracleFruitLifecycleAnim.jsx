import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, ShieldCheck } from 'lucide-react';

const STAGES = [
  { id: 0, code: '01', label: '01 · Crimson Berry Drop', shortLabel: 'Berry Drop', duration: 1300 },
  { id: 1, code: '02', label: '02 · Seed Germination', shortLabel: 'Germination', duration: 1400 },
  { id: 2, code: '03', label: '03 · Rosette Leaf Sapling', shortLabel: 'Leaf Cluster', duration: 1400 },
  { id: 3, code: '04', label: '04 · Evergreen Shrub & Berries', shortLabel: 'Shrub & Berries', duration: 1500 },
  { id: 4, code: '05', label: '05 · Miracle Fruit Crest', shortLabel: 'Crest', duration: null },
];

/* Glossy crimson-red oval miracle fruit berry */
function CrimsonBerry({ scale = 1, fill = 'url(#mf-crimson-grad)', stroke = '#FCA5A5' }) {
  return (
    <g transform={`scale(${scale})`}>
      <ellipse cx="0" cy="0" rx="15" ry="24" fill={fill} stroke={stroke} strokeWidth="1.35" />
      <path d="M -6 -13 C -10 -4 -9 7 -4 14" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.62" />
      <path d="M -3 -24 Q 0 -29 3 -24" fill="none" stroke="#39FF14" strokeWidth="1.8" strokeLinecap="round" />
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
      <circle cx="180" cy="144" r="96" fill="url(#mf-crimson-aura)" opacity="0.6" />

      <motion.g
        initial={{ rotate: 1.8 }}
        animate={{ rotate: [1.8, 1.8, -2, 0] }}
        transition={{ duration: 0.72, times: [0, 0.2, 0.55, 1], ease: 'easeOut' }}
        style={{ originX: 0, originY: 0.5 }}
      >
        <path d="M 92 26 Q 146 38 196 42" fill="none" stroke="#5C4033" strokeWidth="4" strokeLinecap="round" />
        {/* Clustered elongated shrub leaves */}
        <path d="M 142 35 C 126 16 102 14 90 28 C 106 38 126 40 142 35 Z" fill="url(#mf-leaf-grad)" stroke="#39FF14" strokeWidth="0.9" />
        <path d="M 164 38 C 178 18 204 16 216 28 C 200 38 180 42 164 38 Z" fill="url(#mf-leaf-grad)" stroke="#39FF14" strokeWidth="0.9" />
      </motion.g>

      <path d="M 16 246 Q 180 234 344 246 L 344 300 L 16 300 Z" fill="url(#mf-soil-grad)" />
      <path d="M 28 245 Q 180 234 332 245" fill="none" stroke="#39FF14" strokeWidth="1.5" strokeOpacity="0.45" filter="url(#mf-neon-glow)" />

      <motion.ellipse
        cx="180"
        cy="242"
        rx="26"
        ry="5.8"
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
        stroke="#EF4444"
        strokeWidth="1.7"
        initial={{ scale: 0.3, opacity: 0 }}
        animate={{ scale: [0.3, 1.9, 2.3], opacity: [0, 0.85, 0] }}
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
          initial={{ y: 74, rotate: -8, scale: 0.96 }}
          animate={{ y: 214, rotate: 18, scale: 1 }}
          transition={{ delay: 0.14, type: 'spring', stiffness: 215, damping: 12, mass: 1.05 }}
          filter="url(#mf-crimson-glow)"
        >
          <CrimsonBerry scale={1.12} />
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
      <circle cx="180" cy="186" r="98" fill="url(#mf-emerald-aura)" opacity="0.5" />
      <path d="M 12 172 Q 180 140 348 172 L 348 300 L 12 300 Z" fill="url(#mf-soil-grad)" />
      <path d="M 24 170 Q 180 141 336 170" fill="none" stroke="#39FF14" strokeWidth="1.6" strokeOpacity="0.55" filter="url(#mf-neon-glow)" />

      <g filter="url(#mf-neon-glow)">
        <motion.path
          d="M 180 198 C 179 220 183 242 178 266 C 177 274 179 282 178 288"
          fill="none"
          stroke="#39FF14"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
        {[
          { d: 'M 179 214 C 158 220 140 230 124 246', delay: 0.24, w: 1.8 },
          { d: 'M 181 218 C 202 224 220 236 236 250', delay: 0.28, w: 1.8 },
          { d: 'M 180 240 C 162 250 148 264 136 278', delay: 0.44, w: 1.4 },
          { d: 'M 180 244 C 198 254 212 266 224 280', delay: 0.48, w: 1.4 },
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

      {/* Shiny oval brown seed */}
      <g transform="translate(180, 184) rotate(-8)">
        <motion.g initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.35 }}>
          <ellipse cx="0" cy="0" rx="18" ry="11" fill="url(#mf-seed-grad)" stroke="#B45309" strokeWidth="1.2" />
          <path d="M -9 -5 C -2 -7 5 -6 10 -2" fill="none" stroke="#FEF3C7" strokeWidth="1.3" strokeOpacity="0.5" />
        </motion.g>
      </g>

      {/* Twin multi-stem early shoots foreshadowing shrub habit */}
      <motion.path
        d="M 180 168 C 176 144 170 122 164 96"
        fill="none"
        stroke="#39FF14"
        strokeWidth="3.2"
        strokeLinecap="round"
        filter="url(#mf-neon-glow)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.3, duration: 0.7, ease: 'easeOut' }}
      />
      <motion.path
        d="M 180 168 C 184 144 190 122 196 96"
        fill="none"
        stroke="#39FF14"
        strokeWidth="3.2"
        strokeLinecap="round"
        filter="url(#mf-neon-glow)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.38, duration: 0.7, ease: 'easeOut' }}
      />

      {[
        { x: 164, y: 98, rot: -26, delay: 0.78 },
        { x: 196, y: 98, rot: 26, delay: 0.84 },
      ].map((pt, idx) => (
        <g key={idx} transform={`translate(${pt.x}, ${pt.y}) rotate(${pt.rot})`}>
          <motion.g
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: pt.delay, type: 'spring', stiffness: 205, damping: 14 }}
          >
            <path d="M 0 0 C -10 -16 -6 -32 0 -38 C 6 -32 10 -16 0 0 Z" fill="url(#mf-leaf-grad)" stroke="#39FF14" strokeWidth="1" />
          </motion.g>
        </g>
      ))}
    </motion.g>
  );
}

function StageTwoRosetteSapling() {
  const stems = [
    { d: 'M 180 256 C 172 214 156 174 134 136', x: 134, y: 136, delay: 0.42 },
    { d: 'M 180 256 C 180 206 180 156 180 108', x: 180, y: 108, delay: 0.5 },
    { d: 'M 180 256 C 188 214 204 174 226 136', x: 226, y: 136, delay: 0.58 },
  ];

  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 0.22 }}
    >
      <circle cx="180" cy="144" r="105" fill="url(#mf-emerald-aura)" opacity="0.48" />
      <path d="M 16 258 Q 180 248 344 258 L 344 300 L 16 300 Z" fill="url(#mf-soil-grad)" />
      <path d="M 36 257 Q 180 248 324 257" fill="none" stroke="#39FF14" strokeWidth="1.4" strokeOpacity="0.45" />

      {stems.map((s, idx) => (
        <g key={idx}>
          <motion.path
            d={s.d}
            fill="none"
            stroke="url(#mf-stem-grad)"
            strokeWidth="4.4"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.52, delay: idx * 0.08, ease: 'easeOut' }}
          />
          {/* Terminal rosette cluster of elongated leaves */}
          <g transform={`translate(${s.x}, ${s.y})`}>
            {[-54, -20, 20, 54].map((ang, lIdx) => (
              <motion.g
                key={lIdx}
                initial={{ scale: 0, rotate: 0, opacity: 0 }}
                animate={{ scale: 1, rotate: ang, opacity: 1 }}
                transition={{ delay: s.delay + lIdx * 0.05, type: 'spring', stiffness: 185, damping: 14 }}
              >
                <path
                  d="M 0 0 C -9 -18 -7 -40 0 -48 C 7 -40 9 -18 0 0 Z"
                  fill="url(#mf-leaf-grad)"
                  stroke="#39FF14"
                  strokeWidth="1.05"
                />
                <line x1="0" y1="-2" x2="0" y2="-42" stroke="#D9F99D" strokeWidth="0.9" />
              </motion.g>
            ))}
          </g>
        </g>
      ))}
    </motion.g>
  );
}

function StageThreeMultiStemShrub() {
  /* Bright glossy crimson-red oval berries nestled along woody stems inside dense compact shrub */
  const berries = [
    { x: -66, y: -38, rot: -16, scale: 0.42, delay: 0.62 },
    { x: -50, y: -56, rot: 12, scale: 0.4, delay: 0.68 },
    { x: -20, y: -42, rot: -10, scale: 0.42, delay: 0.72 },
    { x: 18, y: -44, rot: 14, scale: 0.42, delay: 0.76 },
    { x: 52, y: -56, rot: -12, scale: 0.4, delay: 0.8 },
    { x: 68, y: -36, rot: 18, scale: 0.42, delay: 0.84 },
    { x: -4, y: -80, rot: -8, scale: 0.38, delay: 0.88 },
    { x: 24, y: -76, rot: 10, scale: 0.38, delay: 0.92 },
  ];

  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.22 } }}
      transition={{ duration: 0.25 }}
    >
      <circle cx="180" cy="166" r="118" fill="url(#mf-crimson-aura)" opacity="0.52" />
      <path d="M 14 266 Q 180 256 346 266 L 346 300 L 14 300 Z" fill="url(#mf-soil-grad)" />
      <path d="M 28 265 Q 180 256 332 265" fill="none" stroke="#39FF14" strokeWidth="1.4" strokeOpacity="0.45" />

      {/* Compact multi-stemmed evergreen shrub woody base */}
      <motion.g
        initial={{ scaleY: 0.3, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        style={{ originX: 0.5, originY: 1 }}
      >
        <path
          d="M 164 266 L 138 200 M 174 266 L 160 182 M 182 266 L 184 172 M 190 266 L 204 184 M 198 266 L 226 202"
          fill="none"
          stroke="#634535"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </motion.g>

      {/* Compact bushy multi-stemmed evergreen shrub crown */}
      <g transform="translate(180, 232)">
        <motion.g
          initial={{ scale: 0.48, opacity: 0 }}
          animate={{ scale: 1, opacity: 1, rotate: [-1.1, 1.1, -1.1] }}
          transition={{
            scale: { duration: 0.56, type: 'spring', stiffness: 155, damping: 14 },
            opacity: { duration: 0.35 },
            rotate: { delay: 0.35, duration: 2.9, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          {/* Low rounded compact bushy shrub mound */}
          <path
            d="M -112 -22 C -118 -72 -76 -112 0 -116 C 76 -112 118 -72 112 -22 C 102 2 62 6 0 4 C -62 6 -102 2 -112 -22 Z"
            fill="#064E3B"
            stroke="#39FF14"
            strokeWidth="1.2"
            strokeOpacity="0.5"
          />
          <ellipse cx="-62" cy="-42" rx="46" ry="34" fill="url(#mf-canopy-grad)" opacity="0.92" />
          <ellipse cx="62" cy="-42" rx="46" ry="34" fill="url(#mf-canopy-grad)" opacity="0.92" />
          <ellipse cx="0" cy="-70" rx="58" ry="40" fill="url(#mf-canopy-grad)" />
          <ellipse cx="-24" cy="-34" rx="40" ry="28" fill="#15803D" opacity="0.88" />
          <ellipse cx="26" cy="-34" rx="40" ry="28" fill="#15803D" opacity="0.88" />

          {/* Visible interior woody twigs carrying crimson berries */}
          <path
            d="M -72 -34 L -18 -54 M 72 -34 L 18 -54 M -22 -74 L 24 -70"
            fill="none"
            stroke="#5C4033"
            strokeWidth="2.8"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path
            d="M -98 -44 C -82 -94 -38 -114 0 -114 C 38 -114 82 -94 98 -44"
            fill="none"
            stroke="#39FF14"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeOpacity="0.65"
            filter="url(#mf-neon-glow)"
          />

          {/* Bright glossy crimson-red oval miracle berries nestled along woody stems */}
          {berries.map((b, idx) => (
            <g key={idx} transform={`translate(${b.x}, ${b.y}) rotate(${b.rot})`}>
              <motion.g
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: b.delay, type: 'spring', stiffness: 235, damping: 13 }}
                filter="url(#mf-crimson-glow)"
              >
                <CrimsonBerry scale={b.scale} />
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
        fill="url(#mf-crest-aura)"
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
            filter="url(#mf-neon-glow)"
          />
          {[0, 90, 180, 270].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <circle cx="0" cy="-102" r="2.6" fill="#EF4444" />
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
          <circle cx="0" cy="0" r="86" fill="#070B0F" stroke="#39FF14" strokeWidth="2.4" filter="url(#mf-neon-glow)" />
          <circle cx="0" cy="0" r="77" fill="none" stroke="#EF4444" strokeWidth="0.95" strokeOpacity="0.42" />

          {/* Clustered elongated glossy leaves behind the crimson pair */}
          <g transform="translate(0, -14)">
            {[-52, -16, 16, 52].map((ang, idx) => (
              <motion.g
                key={idx}
                initial={{ scale: 0, rotate: 0, opacity: 0 }}
                animate={{ scale: 1, rotate: ang, opacity: 1 }}
                transition={{ delay: 0.26 + idx * 0.05, type: 'spring', stiffness: 185, damping: 14 }}
              >
                <path
                  d="M 0 0 C -11 -18 -9 -44 0 -54 C 9 -44 11 -18 0 0 Z"
                  fill="url(#mf-leaf-grad)"
                  stroke="#39FF14"
                  strokeWidth="1.2"
                  filter="url(#mf-neon-glow)"
                />
                <line x1="0" y1="-2" x2="0" y2="-48" stroke="#D9F99D" strokeWidth="0.95" />
              </motion.g>
            ))}
          </g>

          {/* Pair of bright glossy crimson oval miracle berries */}
          <g transform="translate(-17, 20) rotate(-14)">
            <motion.g
              initial={{ scale: 0.75, opacity: 0 }}
              animate={{ scale: 1.38, opacity: 1 }}
              transition={{ delay: 0.14, type: 'spring', stiffness: 170, damping: 14 }}
              filter="url(#mf-crimson-glow)"
            >
              <CrimsonBerry scale={1} fill="url(#mf-crest-crimson-fill)" stroke="#FCA5A5" />
            </motion.g>
          </g>
          <g transform="translate(18, 22) rotate(14)">
            <motion.g
              initial={{ scale: 0.75, opacity: 0 }}
              animate={{ scale: 1.38, opacity: 1 }}
              transition={{ delay: 0.22, type: 'spring', stiffness: 170, damping: 14 }}
              filter="url(#mf-crimson-glow)"
            >
              <CrimsonBerry scale={1} fill="url(#mf-crest-crimson-fill)" stroke="#FCA5A5" />
            </motion.g>
          </g>
        </motion.g>
      </g>
    </motion.g>
  );
}

export default function MiracleFruitLifecycleAnim({ onSequenceComplete }) {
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
      aria-label="Miracle Fruit 5-stage botanical life-cycle animation"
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
                : 'animate-pulse bg-[#EF4444] shadow-[0_0_10px_#EF4444]'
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
            <filter id="mf-neon-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.1" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="mf-crimson-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <radialGradient id="mf-crimson-grad" cx="34%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#FCA5A5" />
              <stop offset="38%" stopColor="#EF4444" />
              <stop offset="82%" stopColor="#B91C1C" />
              <stop offset="100%" stopColor="#7F1D1D" />
            </radialGradient>
            <radialGradient id="mf-crest-crimson-fill" cx="34%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#F87171" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#DC2626" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#7F1D1D" stopOpacity="0.98" />
            </radialGradient>
            <linearGradient id="mf-leaf-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#39FF14" />
              <stop offset="55%" stopColor="#16A34A" />
              <stop offset="100%" stopColor="#064E3B" />
            </linearGradient>
            <linearGradient id="mf-stem-grad" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#5C4033" />
              <stop offset="55%" stopColor="#4D7C0F" />
              <stop offset="100%" stopColor="#39FF14" />
            </linearGradient>
            <linearGradient id="mf-seed-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#A16207" />
              <stop offset="60%" stopColor="#713F12" />
              <stop offset="100%" stopColor="#3B1D0A" />
            </linearGradient>
            <linearGradient id="mf-soil-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#171C23" />
              <stop offset="40%" stopColor="#0B0E13" />
              <stop offset="100%" stopColor="#050505" />
            </linearGradient>
            <radialGradient id="mf-canopy-grad" cx="45%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#22C55E" />
              <stop offset="55%" stopColor="#15803D" />
              <stop offset="100%" stopColor="#064E3B" />
            </radialGradient>
            <radialGradient id="mf-crimson-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#EF4444" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="mf-emerald-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#39FF14" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="mf-crest-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#EF4444" stopOpacity="0.24" />
              <stop offset="55%" stopColor="#39FF14" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>
          </defs>

          <AnimatePresence mode="wait">
            {stage === 0 && <StageZeroDrop key={`s0-${runId}`} />}
            {stage === 1 && <StageOneGermination key={`s1-${runId}`} />}
            {stage === 2 && <StageTwoRosetteSapling key={`s2-${runId}`} />}
            {stage === 3 && <StageThreeMultiStemShrub key={`s3-${runId}`} />}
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
                      className="h-full rounded-full bg-gradient-to-r from-[#39FF14] to-[#EF4444]"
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


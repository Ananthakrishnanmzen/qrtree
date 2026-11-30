import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, ShieldCheck } from 'lucide-react';

const STAGES = [
  { id: 0, code: '01', label: '01 · Breadfruit Drop', shortLabel: 'Fruit Drop', duration: 1300 },
  { id: 1, code: '02', label: '02 · Root-Shoot Sprout', shortLabel: 'Germination', duration: 1400 },
  { id: 2, code: '03', label: '03 · Incised-Leaf Sapling', shortLabel: 'Lobed Sapling', duration: 1400 },
  { id: 3, code: '04', label: '04 · Sculptural Crown & Fruit', shortLabel: 'Tip Fruits', duration: 1500 },
  { id: 4, code: '05', label: '05 · Kadachakka Crest', shortLabel: 'Crest', duration: null },
];

/* Deeply incised pinnately lobed breadfruit leaf silhouette anchored at stem base (0, 0) */
const BREADFRUIT_LEAF_PATH =
  'M 0 0 C -12 -10 -24 -12 -38 -20 L -14 -24 C -30 -32 -44 -36 -54 -48 L -18 -42 C -32 -54 -40 -62 -44 -76 L -12 -58 C -18 -72 -18 -84 -14 -96 L 0 -76 L 14 -96 C 18 -84 18 -72 12 -58 L 44 -76 C 40 -62 32 -54 18 -42 L 54 -48 C 44 -36 30 -32 14 -24 L 38 -20 C 24 -12 12 -10 0 0 Z';

/* Round bumpy polygonal-textured green breadfruit centered at (0, 0) */
function BumpyBreadfruit({ scale = 1, fill = 'url(#bf-fruit-grad)', stroke = '#A3E635' }) {
  const bumps = [];
  for (let i = 0; i < 14; i += 1) {
    const a = (i / 14) * Math.PI * 2;
    bumps.push({ cx: Math.cos(a) * 23, cy: Math.sin(a) * 24 });
  }
  return (
    <g transform={`scale(${scale})`}>
      {bumps.map((b, idx) => (
        <circle key={idx} cx={b.cx} cy={b.cy} r="3.2" fill={fill} stroke={stroke} strokeWidth="0.9" />
      ))}
      <ellipse cx="0" cy="0" rx="23" ry="25" fill={fill} stroke={stroke} strokeWidth="1.4" />
      {/* Polygonal bumpy skin texture */}
      <g stroke="#39FF14" strokeOpacity="0.55" strokeWidth="0.95" fill="none">
        <polygon points="0,-16 8,-10 5,-1 -5,-1 -8,-10" />
        <polygon points="-14,-6 -6,-2 -8,8 -16,5" />
        <polygon points="14,-6 6,-2 8,8 16,5" />
        <polygon points="-6,2 6,2 9,12 0,17 -9,12" />
      </g>
      <circle cx="0" cy="-8" r="1.4" fill="#D9F99D" opacity="0.7" />
      <circle cx="-11" cy="2" r="1.3" fill="#D9F99D" opacity="0.7" />
      <circle cx="11" cy="2" r="1.3" fill="#D9F99D" opacity="0.7" />
      <circle cx="0" cy="10" r="1.4" fill="#D9F99D" opacity="0.7" />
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
      <circle cx="180" cy="144" r="98" fill="url(#bf-emerald-aura)" opacity="0.55" />

      <motion.g
        initial={{ rotate: 1.8 }}
        animate={{ rotate: [1.8, 1.8, -2, 0] }}
        transition={{ duration: 0.72, times: [0, 0.2, 0.55, 1], ease: 'easeOut' }}
        style={{ originX: 0, originY: 0.5 }}
      >
        <path d="M 86 24 Q 142 36 196 42" fill="none" stroke="#5C4033" strokeWidth="5.5" strokeLinecap="round" />
        <g transform="translate(138, 36) scale(0.45) rotate(-52)">
          <path d={BREADFRUIT_LEAF_PATH} fill="url(#bf-leaf-grad)" stroke="#39FF14" strokeWidth="1.4" />
        </g>
      </motion.g>

      <path d="M 16 246 Q 180 234 344 246 L 344 300 L 16 300 Z" fill="url(#bf-soil-grad)" />
      <path d="M 28 245 Q 180 234 332 245" fill="none" stroke="#39FF14" strokeWidth="1.5" strokeOpacity="0.45" filter="url(#bf-neon-glow)" />

      <motion.ellipse
        cx="180"
        cy="242"
        rx="34"
        ry="7"
        fill="#000000"
        initial={{ scale: 0.25, opacity: 0.12 }}
        animate={{ scale: 1, opacity: 0.75 }}
        transition={{ delay: 0.16, type: 'spring', stiffness: 190, damping: 14 }}
      />
      <motion.ellipse
        cx="180"
        cy="241"
        rx="28"
        ry="6"
        fill="none"
        stroke="#A3E635"
        strokeWidth="1.7"
        initial={{ scale: 0.3, opacity: 0 }}
        animate={{ scale: [0.3, 1.9, 2.3], opacity: [0, 0.8, 0] }}
        transition={{ delay: 0.44, duration: 0.65, ease: 'easeOut' }}
      />
      <motion.ellipse
        cx="180"
        cy="241"
        rx="20"
        ry="5"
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
          animate={{ y: 211, rotate: 12, scale: 1 }}
          transition={{ delay: 0.14, type: 'spring', stiffness: 200, damping: 12, mass: 1.2 }}
          filter="url(#bf-neon-glow)"
        >
          <line x1="0" y1="-34" x2="0" y2="-25" stroke="#84CC16" strokeWidth="3.2" strokeLinecap="round" />
          <BumpyBreadfruit scale={1.06} />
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
      <circle cx="180" cy="186" r="98" fill="url(#bf-emerald-aura)" opacity="0.5" />
      <path d="M 12 172 Q 180 140 348 172 L 348 300 L 12 300 Z" fill="url(#bf-soil-grad)" />
      <path d="M 24 170 Q 180 141 336 170" fill="none" stroke="#39FF14" strokeWidth="1.6" strokeOpacity="0.55" filter="url(#bf-neon-glow)" />

      <g filter="url(#bf-neon-glow)">
        <motion.path
          d="M 180 198 C 179 220 183 242 178 266 C 176 274 179 282 178 289"
          fill="none"
          stroke="#39FF14"
          strokeWidth="3.4"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
        {[
          { d: 'M 179 214 C 154 218 134 228 114 242', delay: 0.24, w: 2.2 },
          { d: 'M 181 218 C 206 222 226 232 246 246', delay: 0.28, w: 2.2 },
          { d: 'M 180 242 C 160 250 144 264 132 278', delay: 0.44, w: 1.6 },
          { d: 'M 180 244 C 200 252 216 266 228 280', delay: 0.48, w: 1.6 },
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

      {/* Root-shoot propagule / seed node */}
      <g transform="translate(180, 185)">
        <motion.g initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.35 }}>
          <ellipse cx="0" cy="0" rx="26" ry="13" fill="url(#bf-rootstock-grad)" stroke="#D4A373" strokeWidth="1.3" />
          <path d="M -16 0 Q 0 -5 16 0" fill="none" stroke="#39FF14" strokeWidth="1.2" strokeOpacity="0.65" />
        </motion.g>
      </g>

      <motion.path
        d="M 180 172 L 180 96"
        fill="none"
        stroke="#39FF14"
        strokeWidth="4"
        strokeLinecap="round"
        filter="url(#bf-neon-glow)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.32, duration: 0.72, ease: 'easeOut' }}
      />

      <g transform="translate(180, 102)">
        <motion.g
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 0.56, opacity: 1 }}
          transition={{ delay: 0.76, type: 'spring', stiffness: 195, damping: 14 }}
        >
          <path d={BREADFRUIT_LEAF_PATH} fill="url(#bf-leaf-grad)" stroke="#39FF14" strokeWidth="1.6" />
        </motion.g>
      </g>
    </motion.g>
  );
}

function StageTwoLobedSapling() {
  const leaves = [
    { y: 186, rot: -58, scale: 0.72, delay: 0.36 },
    { y: 180, rot: 58, scale: 0.72, delay: 0.44 },
    { y: 136, rot: -36, scale: 0.84, delay: 0.54 },
    { y: 132, rot: 36, scale: 0.84, delay: 0.62 },
    { y: 106, rot: 0, scale: 0.78, delay: 0.72 },
  ];

  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 0.22 }}
    >
      <circle cx="180" cy="134" r="105" fill="url(#bf-emerald-aura)" opacity="0.48" />
      <path d="M 16 258 Q 180 248 344 258 L 344 300 L 16 300 Z" fill="url(#bf-soil-grad)" />
      <path d="M 36 257 Q 180 248 324 257" fill="none" stroke="#39FF14" strokeWidth="1.4" strokeOpacity="0.45" />

      <motion.path
        d="M 180 256 L 180 100"
        fill="none"
        stroke="url(#bf-stem-grad)"
        strokeWidth="6.2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      />

      {leaves.map((lf, idx) => (
        <g key={idx} transform={`translate(180, ${lf.y}) rotate(${lf.rot})`}>
          <motion.g
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: lf.scale, opacity: 1 }}
            transition={{ delay: lf.delay, type: 'spring', stiffness: 175, damping: 14 }}
          >
            <path d={BREADFRUIT_LEAF_PATH} fill="url(#bf-leaf-grad)" stroke="#39FF14" strokeWidth="1.35" />
            <line x1="0" y1="0" x2="0" y2="-76" stroke="#D9F99D" strokeWidth="1.4" />
          </motion.g>
        </g>
      ))}
    </motion.g>
  );
}

function StageThreeBreadfruitTree() {
  /* Large deeply-incised pinnately lobed leaves radiating across the outer crown */
  const crownLeaves = [
    { x: -58, y: -38, rot: -74, scale: 0.78, delay: 0.34 },
    { x: 58, y: -38, rot: 74, scale: 0.78, delay: 0.38 },
    { x: -42, y: -66, rot: -42, scale: 0.86, delay: 0.44 },
    { x: 42, y: -66, rot: 42, scale: 0.86, delay: 0.48 },
    { x: 0, y: -74, rot: 0, scale: 0.88, delay: 0.54 },
  ];

  /* Round bumpy green breadfruits nestled near outer branch tips */
  const tipFruits = [
    { x: -84, y: -30, scale: 0.44, delay: 0.64 },
    { x: 84, y: -30, scale: 0.44, delay: 0.7 },
    { x: -58, y: -68, scale: 0.4, delay: 0.78 },
    { x: 58, y: -68, scale: 0.4, delay: 0.84 },
    { x: 0, y: -56, scale: 0.42, delay: 0.9 },
  ];

  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.22 } }}
      transition={{ duration: 0.25 }}
    >
      <circle cx="180" cy="128" r="118" fill="url(#bf-emerald-aura)" opacity="0.52" />
      <path d="M 14 266 Q 180 256 346 266 L 346 300 L 14 300 Z" fill="url(#bf-soil-grad)" />
      <path d="M 28 265 Q 180 256 332 265" fill="none" stroke="#39FF14" strokeWidth="1.4" strokeOpacity="0.45" />

      {/* Sturdy spreading trunk & outer scaffold branches */}
      <motion.g
        initial={{ scaleY: 0.3, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        style={{ originX: 0.5, originY: 1 }}
      >
        <path
          d="M 152 266 C 164 242 168 206 168 164 L 112 132 L 118 124 L 168 148 L 175 104 L 185 104 L 192 148 L 242 124 L 248 132 L 192 164 C 192 206 196 242 208 266 Z"
          fill="url(#bf-trunk-grad)"
          stroke="#5C4033"
          strokeWidth="1.3"
        />
      </motion.g>

      <g transform="translate(180, 166)">
        <motion.g
          animate={{ rotate: [-1.2, 1.2, -1.2] }}
          transition={{ duration: 2.9, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Deep sculptural shadow backdrop */}
          <ellipse cx="0" cy="-58" rx="94" ry="54" fill="#064E3B" opacity="0.48" />

          {crownLeaves.map((lf, idx) => (
            <g key={idx} transform={`translate(${lf.x}, ${lf.y}) rotate(${lf.rot})`}>
              <motion.g
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: lf.scale, opacity: 1 }}
                transition={{ delay: lf.delay, type: 'spring', stiffness: 165, damping: 14 }}
              >
                <path
                  d={BREADFRUIT_LEAF_PATH}
                  fill="url(#bf-leaf-grad)"
                  stroke="#39FF14"
                  strokeWidth="1.3"
                  filter="url(#bf-neon-glow)"
                />
                <line x1="0" y1="0" x2="0" y2="-74" stroke="#D9F99D" strokeWidth="1.4" />
              </motion.g>
            </g>
          ))}

          {/* Round bumpy breadfruits near outer branch tips */}
          {tipFruits.map((f, idx) => (
            <g key={idx} transform={`translate(${f.x}, ${f.y})`}>
              <motion.g
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: f.delay, type: 'spring', stiffness: 225, damping: 13 }}
                filter="url(#bf-neon-glow)"
              >
                <BumpyBreadfruit scale={f.scale} />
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
        fill="url(#bf-crest-aura)"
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
            filter="url(#bf-neon-glow)"
          />
          {[0, 90, 180, 270].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <circle cx="0" cy="-102" r="2.6" fill="#A3E635" />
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
          <circle cx="0" cy="0" r="86" fill="#070B0F" stroke="#39FF14" strokeWidth="2.4" filter="url(#bf-neon-glow)" />
          <circle cx="0" cy="0" r="77" fill="none" stroke="#A3E635" strokeWidth="0.95" strokeOpacity="0.38" />

          {/* Deeply incised pinnately lobed leaf silhouette behind fruit */}
          <g transform="translate(0, 22)">
            <motion.g
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1.05, opacity: 0.92 }}
              transition={{ delay: 0.28, type: 'spring', stiffness: 180, damping: 14 }}
            >
              <path
                d={BREADFRUIT_LEAF_PATH}
                fill="url(#bf-leaf-grad)"
                stroke="#39FF14"
                strokeWidth="1.3"
                filter="url(#bf-neon-glow)"
              />
              <line x1="0" y1="0" x2="0" y2="-76" stroke="#D9F99D" strokeWidth="1.2" />
            </motion.g>
          </g>

          {/* Round bumpy textured green breadfruit centered cleanly */}
          <g transform="translate(0, 18)">
            <motion.g
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.42, opacity: 1 }}
              transition={{ delay: 0.14, type: 'spring', stiffness: 165, damping: 15 }}
              filter="url(#bf-neon-glow)"
            >
              <BumpyBreadfruit scale={1} fill="url(#bf-crest-fruit-fill)" stroke="#A3E635" />
            </motion.g>
          </g>
        </motion.g>
      </g>
    </motion.g>
  );
}

export default function BreadfruitLifecycleAnim({ onSequenceComplete }) {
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
      aria-label="Breadfruit Kadachakka 5-stage botanical life-cycle animation"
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
                : 'animate-pulse bg-[#A3E635] shadow-[0_0_10px_#A3E635]'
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
            <filter id="bf-neon-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.1" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <radialGradient id="bf-fruit-grad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#BEF264" />
              <stop offset="52%" stopColor="#4D7C0F" />
              <stop offset="100%" stopColor="#14532D" />
            </radialGradient>
            <radialGradient id="bf-crest-fruit-fill" cx="35%" cy="30%" r="72%">
              <stop offset="0%" stopColor="#84CC16" stopOpacity="0.86" />
              <stop offset="55%" stopColor="#15803D" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#052E16" stopOpacity="0.96" />
            </radialGradient>
            <linearGradient id="bf-leaf-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#39FF14" />
              <stop offset="52%" stopColor="#16A34A" />
              <stop offset="100%" stopColor="#064E3B" />
            </linearGradient>
            <linearGradient id="bf-stem-grad" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#5C4033" />
              <stop offset="55%" stopColor="#3F6212" />
              <stop offset="100%" stopColor="#39FF14" />
            </linearGradient>
            <linearGradient id="bf-trunk-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3F322B" />
              <stop offset="50%" stopColor="#736052" />
              <stop offset="100%" stopColor="#2B211C" />
            </linearGradient>
            <linearGradient id="bf-rootstock-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C8A27A" />
              <stop offset="60%" stopColor="#8F6A44" />
              <stop offset="100%" stopColor="#5A4026" />
            </linearGradient>
            <linearGradient id="bf-soil-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#171C23" />
              <stop offset="40%" stopColor="#0B0E13" />
              <stop offset="100%" stopColor="#050505" />
            </linearGradient>
            <radialGradient id="bf-emerald-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#39FF14" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="bf-crest-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#39FF14" stopOpacity="0.24" />
              <stop offset="55%" stopColor="#A3E635" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>
          </defs>

          <AnimatePresence mode="wait">
            {stage === 0 && <StageZeroDrop key={`s0-${runId}`} />}
            {stage === 1 && <StageOneGermination key={`s1-${runId}`} />}
            {stage === 2 && <StageTwoLobedSapling key={`s2-${runId}`} />}
            {stage === 3 && <StageThreeBreadfruitTree key={`s3-${runId}`} />}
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
                      className="h-full rounded-full bg-gradient-to-r from-[#39FF14] to-[#A3E635]"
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


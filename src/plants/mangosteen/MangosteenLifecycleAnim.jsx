import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, ShieldCheck } from 'lucide-react';

const STAGES = [
  { id: 0, code: '01', label: '01 · Purple Berry Drop', shortLabel: 'Berry Drop', duration: 1300 },
  { id: 1, code: '02', label: '02 · Seed Germination', shortLabel: 'Germination', duration: 1400 },
  { id: 2, code: '03', label: '03 · Opposite Glossy Sapling', shortLabel: 'Sapling', duration: 1400 },
  { id: 3, code: '04', label: '04 · Pyramidal Crown & Fruit', shortLabel: 'Pyramidal Crown', duration: 1500 },
  { id: 4, code: '05', label: '05 · Mangosteen Crest', shortLabel: 'Crest', duration: null },
];

/* Deep purple round mangosteen with persistent green 4-lobed calyx crown */
function MangosteenFruit({ scale = 1, fill = 'url(#ms-purple-grad)', stroke = '#C084FC' }) {
  return (
    <g transform={`scale(${scale})`}>
      {/* Round deep-purple berry body */}
      <circle cx="0" cy="4" r="24" fill={fill} stroke={stroke} strokeWidth="1.4" />
      {/* Subtle glossy reflection */}
      <path
        d="M -13 -6 C -16 2 -14 12 -8 18"
        fill="none"
        stroke="#F5D0FE"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.42"
      />
      {/* Bottom stigma floral star hint */}
      <circle cx="0" cy="25" r="2.2" fill="#39FF14" opacity="0.55" />
      {/* Prominent persistent green 4-lobed calyx crown at top */}
      <path
        d="M 0 -20 C -9 -26 -21 -23 -23 -15 C -14 -13 -7 -14 0 -17 C 7 -14 14 -13 23 -15 C 21 -23 9 -26 0 -20 Z"
        fill="url(#ms-leaf-grad)"
        stroke="#39FF14"
        strokeWidth="1.1"
      />
      <path
        d="M -12 -19 C -10 -28 10 -28 12 -19 C 5 -15 -5 -15 -12 -19 Z"
        fill="#16A34A"
        stroke="#39FF14"
        strokeWidth="0.95"
      />
      <line x1="0" y1="-29" x2="0" y2="-21" stroke="#39FF14" strokeWidth="2.5" strokeLinecap="round" />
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
      <circle cx="180" cy="144" r="96" fill="url(#ms-purple-aura)" opacity="0.6" />

      {/* Overhead twig with opposite glossy leaves */}
      <motion.g
        initial={{ rotate: 2 }}
        animate={{ rotate: [2, 2, -2, 0] }}
        transition={{ duration: 0.72, times: [0, 0.2, 0.55, 1], ease: 'easeOut' }}
        style={{ originX: 0, originY: 0.5 }}
      >
        <path d="M 84 24 Q 142 36 196 42" fill="none" stroke="#4B3B2B" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M 140 34 C 126 16 104 16 92 28 C 108 38 126 40 140 34 Z" fill="url(#ms-leaf-grad)" stroke="#39FF14" strokeWidth="0.9" />
        <path d="M 164 38 C 176 20 200 18 214 28 C 198 38 180 42 164 38 Z" fill="url(#ms-leaf-grad)" stroke="#39FF14" strokeWidth="0.9" />
      </motion.g>

      <path d="M 16 246 Q 180 234 344 246 L 344 300 L 16 300 Z" fill="url(#ms-soil-grad)" />
      <path d="M 28 245 Q 180 234 332 245" fill="none" stroke="#39FF14" strokeWidth="1.5" strokeOpacity="0.45" filter="url(#ms-neon-glow)" />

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
        stroke="#C084FC"
        strokeWidth="1.7"
        initial={{ scale: 0.3, opacity: 0 }}
        animate={{ scale: [0.3, 1.9, 2.3], opacity: [0, 0.8, 0] }}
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
          initial={{ y: 74, rotate: -6, scale: 0.96 }}
          animate={{ y: 212, rotate: 10, scale: 1 }}
          transition={{ delay: 0.14, type: 'spring', stiffness: 210, damping: 12, mass: 1.1 }}
          filter="url(#ms-purple-glow)"
        >
          <MangosteenFruit scale={1.06} />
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
      <circle cx="180" cy="186" r="98" fill="url(#ms-emerald-aura)" opacity="0.5" />
      <path d="M 12 172 Q 180 140 348 172 L 348 300 L 12 300 Z" fill="url(#ms-soil-grad)" />
      <path d="M 24 170 Q 180 141 336 170" fill="none" stroke="#39FF14" strokeWidth="1.6" strokeOpacity="0.55" filter="url(#ms-neon-glow)" />

      <g filter="url(#ms-neon-glow)">
        <motion.path
          d="M 180 198 C 179 220 182 244 178 266 C 177 274 179 282 178 289"
          fill="none"
          stroke="#39FF14"
          strokeWidth="3.2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
        {[
          { d: 'M 179 216 C 160 223 144 233 128 249', delay: 0.25, w: 2.0 },
          { d: 'M 181 220 C 200 227 218 238 234 254', delay: 0.3, w: 2.0 },
          { d: 'M 180 242 C 164 252 150 264 140 278', delay: 0.45, w: 1.5 },
          { d: 'M 180 246 C 196 256 210 268 220 280', delay: 0.5, w: 1.5 },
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

      <g transform="translate(180, 184) rotate(-6)">
        <motion.g initial={{ scale: 0.86, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.35 }}>
          <ellipse cx="0" cy="0" rx="22" ry="13" fill="url(#ms-seed-grad)" stroke="#C084FC" strokeWidth="1.1" strokeOpacity="0.6" />
          <path d="M -14 0 C -4 -4 6 -3 14 1" fill="none" stroke="#E9D5FF" strokeWidth="0.9" strokeOpacity="0.45" />
        </motion.g>
      </g>

      <motion.path
        d="M 180 168 L 180 86"
        fill="none"
        stroke="#39FF14"
        strokeWidth="3.5"
        strokeLinecap="round"
        filter="url(#ms-neon-glow)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.32, duration: 0.72, ease: 'easeOut' }}
      />

      {/* Paired rosy-flushed young opposite shoot leaves */}
      <g transform="translate(180, 92)">
        <motion.g
          initial={{ scale: 0, rotate: 24, opacity: 0 }}
          animate={{ scale: 1, rotate: -14, opacity: 1 }}
          transition={{ delay: 0.76, type: 'spring', stiffness: 200, damping: 14 }}
        >
          <path d="M 0 0 C -14 -16 -34 -20 -44 -6 C -28 5 -12 6 0 0 Z" fill="url(#ms-flush-grad)" stroke="#F472B6" strokeWidth="1" />
        </motion.g>
        <motion.g
          initial={{ scale: 0, rotate: -24, opacity: 0 }}
          animate={{ scale: 1, rotate: 14, opacity: 1 }}
          transition={{ delay: 0.82, type: 'spring', stiffness: 200, damping: 14 }}
        >
          <path d="M 0 0 C 14 -16 34 -20 44 -6 C 28 5 12 6 0 0 Z" fill="url(#ms-flush-grad)" stroke="#F472B6" strokeWidth="1" />
        </motion.g>
      </g>
    </motion.g>
  );
}

function StageTwoOppositeSapling() {
  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 0.22 }}
    >
      <circle cx="180" cy="138" r="102" fill="url(#ms-emerald-aura)" opacity="0.48" />
      <path d="M 16 258 Q 180 248 344 258 L 344 300 L 16 300 Z" fill="url(#ms-soil-grad)" />
      <path d="M 36 257 Q 180 248 324 257" fill="none" stroke="#39FF14" strokeWidth="1.4" strokeOpacity="0.45" />

      <motion.path
        d="M 180 256 L 180 78"
        fill="none"
        stroke="url(#ms-stem-grad)"
        strokeWidth="5.2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.56, ease: 'easeOut' }}
      />

      {/* Symmetrical opposite pairs of thick glossy leaves */}
      {[
        { y: 196, len: 68, delay: 0.34, flush: false },
        { y: 156, len: 62, delay: 0.48, flush: false },
        { y: 118, len: 52, delay: 0.62, flush: false },
        { y: 86, len: 42, delay: 0.74, flush: true },
      ].map((pair, idx) => (
        <g key={idx} transform={`translate(180, ${pair.y})`}>
          {[-1, 1].map((dir) => (
            <motion.g
              key={dir}
              initial={{ scale: 0, rotate: dir * -30, opacity: 0 }}
              animate={{ scale: 1, rotate: dir * 10, opacity: 1 }}
              transition={{ delay: pair.delay, type: 'spring', stiffness: 185, damping: 14 }}
            >
              <path
                d={
                  dir < 0
                    ? `M 0 0 C -14 -20 -46 -22 -${pair.len} -2 C -46 16 -14 14 0 0 Z`
                    : `M 0 0 C 14 -20 46 -22 ${pair.len} -2 C 46 16 14 14 0 0 Z`
                }
                fill={pair.flush ? 'url(#ms-flush-grad)' : 'url(#ms-leaf-grad)'}
                stroke={pair.flush ? '#F472B6' : '#39FF14'}
                strokeWidth="1.15"
              />
              <path
                d={dir < 0 ? `M -2 0 L -${pair.len - 6} -2` : `M 2 0 L ${pair.len - 6} -2`}
                fill="none"
                stroke={pair.flush ? '#FBCFE8' : '#D9F99D'}
                strokeWidth="1.05"
                strokeOpacity="0.8"
              />
            </motion.g>
          ))}
        </g>
      ))}
    </motion.g>
  );
}

function StageThreePyramidalCrown() {
  const fruits = [
    { x: -42, y: -22, scale: 0.36, delay: 0.62 },
    { x: 40, y: -20, scale: 0.36, delay: 0.7 },
    { x: -24, y: -62, scale: 0.34, delay: 0.78 },
    { x: 26, y: -58, scale: 0.34, delay: 0.84 },
    { x: 0, y: -36, scale: 0.38, delay: 0.9 },
  ];

  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.22 } }}
      transition={{ duration: 0.25 }}
    >
      <circle cx="180" cy="134" r="118" fill="url(#ms-purple-aura)" opacity="0.52" />
      <path d="M 14 266 Q 180 256 346 266 L 346 300 L 14 300 Z" fill="url(#ms-soil-grad)" />
      <path d="M 28 265 Q 180 256 332 265" fill="none" stroke="#39FF14" strokeWidth="1.4" strokeOpacity="0.45" />

      {/* Straight dark-barked trunk */}
      <motion.g
        initial={{ scaleY: 0.3, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        style={{ originX: 0.5, originY: 1 }}
      >
        <path
          d="M 162 266 C 169 240 172 206 173 160 L 187 160 C 188 206 191 240 198 266 Z"
          fill="url(#ms-trunk-grad)"
          stroke="#4A3728"
          strokeWidth="1.3"
        />
      </motion.g>

      {/* Symmetrical pyramidal evergreen crown */}
      <g transform="translate(180, 186)">
        <motion.g
          initial={{ scale: 0.45, opacity: 0 }}
          animate={{ scale: 1, opacity: 1, rotate: [-1.1, 1.1, -1.1] }}
          transition={{
            scale: { duration: 0.58, type: 'spring', stiffness: 155, damping: 14 },
            opacity: { duration: 0.35 },
            rotate: { delay: 0.35, duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          {/* Tiered symmetrical pyramidal foliage layers */}
          <path
            d="M 0 -144 C 24 -108 58 -58 92 -12 C 62 6 -62 6 -92 -12 C -58 -58 -24 -108 0 -144 Z"
            fill="#064E3B"
            stroke="#39FF14"
            strokeWidth="1.2"
            strokeOpacity="0.55"
          />
          <path
            d="M 0 -144 C 18 -114 44 -78 68 -48 C 44 -36 -44 -36 -68 -48 C -44 -78 -18 -114 0 -144 Z"
            fill="url(#ms-canopy-grad)"
            opacity="0.94"
          />
          <path
            d="M 0 -110 C 22 -78 52 -42 82 -10 C 52 4 -52 4 -82 -10 C -52 -42 -22 -78 0 -110 Z"
            fill="url(#ms-canopy-grad)"
            opacity="0.88"
          />
          {/* Crisp symmetrical neon highlight edges */}
          <path
            d="M -82 -18 L 0 -144 L 82 -18"
            fill="none"
            stroke="#39FF14"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity="0.68"
            filter="url(#ms-neon-glow)"
          />

          {/* Deep purple round mangosteens crowned with green 4-lobed calyxes */}
          {fruits.map((f, idx) => (
            <g key={idx} transform={`translate(${f.x}, ${f.y})`}>
              <motion.g
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: f.delay, type: 'spring', stiffness: 230, damping: 13 }}
                filter="url(#ms-purple-glow)"
              >
                <MangosteenFruit scale={f.scale} />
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
        fill="url(#ms-crest-aura)"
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
            filter="url(#ms-neon-glow)"
          />
          {[0, 90, 180, 270].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <circle cx="0" cy="-102" r="2.6" fill="#C084FC" />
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
          <circle cx="0" cy="0" r="86" fill="#070B0F" stroke="#39FF14" strokeWidth="2.4" filter="url(#ms-neon-glow)" />
          <circle cx="0" cy="0" r="77" fill="none" stroke="#C084FC" strokeWidth="1" strokeOpacity="0.4" />

          {/* Glossy opposite leaf pair sweeping cleanly behind crown */}
          <motion.g
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 185, damping: 14 }}
          >
            <path
              d="M -2 -34 C -20 -58 -48 -56 -58 -34 C -38 -24 -16 -24 -2 -34 Z"
              fill="url(#ms-leaf-grad)"
              stroke="#39FF14"
              strokeWidth="1.3"
              filter="url(#ms-neon-glow)"
            />
            <path d="M -4 -34 Q -28 -41 -52 -35" fill="none" stroke="#D9F99D" strokeWidth="1" />
            <path
              d="M 2 -34 C 20 -58 48 -56 58 -34 C 38 -24 16 -24 2 -34 Z"
              fill="url(#ms-leaf-grad)"
              stroke="#39FF14"
              strokeWidth="1.3"
              filter="url(#ms-neon-glow)"
            />
            <path d="M 4 -34 Q 28 -41 52 -35" fill="none" stroke="#D9F99D" strokeWidth="1" />
          </motion.g>

          {/* Deep purple mangosteen fruit with green 4-lobed crown */}
          <g transform="translate(0, 10)">
            <motion.g
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.44, opacity: 1 }}
              transition={{ delay: 0.14, type: 'spring', stiffness: 165, damping: 15 }}
              filter="url(#ms-purple-glow)"
            >
              <MangosteenFruit scale={1} fill="url(#ms-crest-purple-fill)" stroke="#D8B4FE" />
            </motion.g>
          </g>
        </motion.g>
      </g>
    </motion.g>
  );
}

export default function MangosteenLifecycleAnim({ onSequenceComplete }) {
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
      aria-label="Mangosteen 5-stage botanical life-cycle animation"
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
                : 'animate-pulse bg-[#C084FC] shadow-[0_0_10px_#C084FC]'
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
            <filter id="ms-neon-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.1" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="ms-purple-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <radialGradient id="ms-purple-grad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#A855F7" />
              <stop offset="48%" stopColor="#6B21A8" />
              <stop offset="100%" stopColor="#2E1065" />
            </radialGradient>
            <radialGradient id="ms-crest-purple-fill" cx="35%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#9333EA" stopOpacity="0.88" />
              <stop offset="60%" stopColor="#4C1D95" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#1E1038" />
            </radialGradient>
            <linearGradient id="ms-leaf-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#39FF14" />
              <stop offset="55%" stopColor="#15803D" />
              <stop offset="100%" stopColor="#064E3B" />
            </linearGradient>
            <linearGradient id="ms-flush-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F472B6" />
              <stop offset="60%" stopColor="#BE185D" />
              <stop offset="100%" stopColor="#500724" />
            </linearGradient>
            <linearGradient id="ms-stem-grad" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#4A3728" />
              <stop offset="55%" stopColor="#166534" />
              <stop offset="100%" stopColor="#39FF14" />
            </linearGradient>
            <linearGradient id="ms-trunk-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2B1F19" />
              <stop offset="50%" stopColor="#4E382C" />
              <stop offset="100%" stopColor="#1E1510" />
            </linearGradient>
            <linearGradient id="ms-seed-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#A16207" />
              <stop offset="55%" stopColor="#5C3A21" />
              <stop offset="100%" stopColor="#2D1B10" />
            </linearGradient>
            <linearGradient id="ms-soil-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#171C23" />
              <stop offset="40%" stopColor="#0B0E13" />
              <stop offset="100%" stopColor="#050505" />
            </linearGradient>
            <radialGradient id="ms-canopy-grad" cx="45%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#22C55E" />
              <stop offset="55%" stopColor="#15803D" />
              <stop offset="100%" stopColor="#064E3B" />
            </radialGradient>
            <radialGradient id="ms-purple-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#A855F7" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="ms-emerald-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#39FF14" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="ms-crest-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#A855F7" stopOpacity="0.24" />
              <stop offset="55%" stopColor="#39FF14" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>
          </defs>

          <AnimatePresence mode="wait">
            {stage === 0 && <StageZeroDrop key={`s0-${runId}`} />}
            {stage === 1 && <StageOneGermination key={`s1-${runId}`} />}
            {stage === 2 && <StageTwoOppositeSapling key={`s2-${runId}`} />}
            {stage === 3 && <StageThreePyramidalCrown key={`s3-${runId}`} />}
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
                      className="h-full rounded-full bg-gradient-to-r from-[#39FF14] to-[#C084FC]"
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


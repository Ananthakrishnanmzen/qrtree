import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, ShieldCheck } from 'lucide-react';

const STAGES = [
  { id: 0, code: '01', label: '01 · Ripe Guava Drop', shortLabel: 'Guava Drop', duration: 1300 },
  { id: 1, code: '02', label: '02 · Seed Germination', shortLabel: 'Germination', duration: 1400 },
  { id: 2, code: '03', label: '03 · Veined Opposite Sapling', shortLabel: 'Veined Leaves', duration: 1400 },
  { id: 3, code: '04', label: '04 · Mottled Bark & Fruiting', shortLabel: 'Mottled Bark', duration: 1500 },
  { id: 4, code: '05', label: '05 · Pera Crest', shortLabel: 'Crest', duration: null },
];

/* Round pale green-yellow guava with persistent bottom calyx crown tip */
function GuavaFruit({ scale = 1, fill = 'url(#gp-fruit-grad)', stroke = '#D9F99D' }) {
  return (
    <g transform={`scale(${scale})`}>
      <circle cx="0" cy="-2" r="23" fill={fill} stroke={stroke} strokeWidth="1.4" />
      <path d="M -12 -12 C -16 -3 -15 7 -9 14" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.48" />
      {/* Persistent bottom calyx star crown */}
      <path
        d="M -7 20 L -9 27 L -3 23 L 0 29 L 3 23 L 9 27 L 7 20 Z"
        fill="#4D7C0F"
        stroke="#39FF14"
        strokeWidth="0.95"
        strokeLinejoin="round"
      />
      <line x1="0" y1="-31" x2="0" y2="-24" stroke="#84CC16" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
}

/* Oval guava leaf with prominently parallel lateral veins */
function VeinedGuavaLeaf({ dir = -1, length = 64 }) {
  const s = dir;
  return (
    <g>
      <path
        d={`M 0 0 C ${s * 14} -22 ${s * (length * 0.72)} -22 ${s * length} 0 C ${s * (length * 0.72)} 22 ${s * 14} 22 0 0 Z`}
        fill="url(#gp-leaf-grad)"
        stroke="#39FF14"
        strokeWidth="1.15"
      />
      <line x1={s * 2} y1="0" x2={s * (length - 4)} y2="0" stroke="#ECFCCB" strokeWidth="1.2" />
      {[0.24, 0.42, 0.6, 0.76].map((t, idx) => {
        const x = s * length * t;
        const spread = (1 - Math.abs(t - 0.5) * 1.4) * 14;
        return (
          <g key={idx} stroke="#D9F99D" strokeWidth="0.9" strokeOpacity="0.8">
            <path d={`M ${x} 0 Q ${x + s * 6} ${-spread * 0.55} ${x + s * 10} ${-spread}`} fill="none" />
            <path d={`M ${x} 0 Q ${x + s * 6} ${spread * 0.55} ${x + s * 10} ${spread}`} fill="none" />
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
      <circle cx="180" cy="144" r="96" fill="url(#gp-lime-aura)" opacity="0.58" />

      <motion.g
        initial={{ rotate: 1.8 }}
        animate={{ rotate: [1.8, 1.8, -2, 0] }}
        transition={{ duration: 0.72, times: [0, 0.2, 0.55, 1], ease: 'easeOut' }}
        style={{ originX: 0, originY: 0.5 }}
      >
        <path d="M 86 24 Q 142 36 196 42" fill="none" stroke="#A67C5B" strokeWidth="4.6" strokeLinecap="round" />
        <g transform="translate(136, 34) rotate(12) scale(0.68)">
          <VeinedGuavaLeaf dir={-1} length={58} />
        </g>
        <g transform="translate(164, 38) rotate(-14) scale(0.68)">
          <VeinedGuavaLeaf dir={1} length={58} />
        </g>
      </motion.g>

      <path d="M 16 246 Q 180 234 344 246 L 344 300 L 16 300 Z" fill="url(#gp-soil-grad)" />
      <path d="M 28 245 Q 180 234 332 245" fill="none" stroke="#39FF14" strokeWidth="1.5" strokeOpacity="0.45" filter="url(#gp-neon-glow)" />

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
        stroke="#D9F99D"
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
          animate={{ y: 211, rotate: 14, scale: 1 }}
          transition={{ delay: 0.14, type: 'spring', stiffness: 210, damping: 12, mass: 1.1 }}
          filter="url(#gp-neon-glow)"
        >
          <GuavaFruit scale={1.06} />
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
      <circle cx="180" cy="186" r="98" fill="url(#gp-lime-aura)" opacity="0.5" />
      <path d="M 12 172 Q 180 140 348 172 L 348 300 L 12 300 Z" fill="url(#gp-soil-grad)" />
      <path d="M 24 170 Q 180 141 336 170" fill="none" stroke="#39FF14" strokeWidth="1.6" strokeOpacity="0.55" filter="url(#gp-neon-glow)" />

      <g filter="url(#gp-neon-glow)">
        <motion.path
          d="M 180 196 C 179 220 183 242 178 266 C 177 274 179 282 178 288"
          fill="none"
          stroke="#39FF14"
          strokeWidth="3.1"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
        {[
          { d: 'M 179 214 C 158 221 140 232 124 248', delay: 0.24, w: 1.9 },
          { d: 'M 181 218 C 202 225 220 236 236 252', delay: 0.28, w: 1.9 },
          { d: 'M 180 240 C 162 250 148 264 136 278', delay: 0.44, w: 1.5 },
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

      {/* Pale hard kidney-shaped guava seeds */}
      <g transform="translate(180, 184)">
        {[
          { x: -12, y: 4, r: -14 },
          { x: 12, y: 5, r: 16 },
          { x: 0, y: 0, r: 0 },
        ].map((s, idx) => (
          <motion.ellipse
            key={idx}
            cx={s.x}
            cy={s.y}
            rx="6.5"
            ry="4.5"
            fill="#FDE68A"
            stroke="#CA8A04"
            strokeWidth="1.1"
            transform={`rotate(${s.r} ${s.x} ${s.y})`}
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: idx * 0.08, duration: 0.3 }}
          />
        ))}
      </g>

      <motion.path
        d="M 180 170 L 180 86"
        fill="none"
        stroke="#39FF14"
        strokeWidth="3.4"
        strokeLinecap="round"
        filter="url(#gp-neon-glow)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.32, duration: 0.72, ease: 'easeOut' }}
      />

      <g transform="translate(180, 92)">
        <motion.g
          initial={{ scale: 0, rotate: 20, opacity: 0 }}
          animate={{ scale: 0.65, rotate: -14, opacity: 1 }}
          transition={{ delay: 0.76, type: 'spring', stiffness: 200, damping: 14 }}
        >
          <VeinedGuavaLeaf dir={-1} length={58} />
        </motion.g>
        <motion.g
          initial={{ scale: 0, rotate: -20, opacity: 0 }}
          animate={{ scale: 0.65, rotate: 14, opacity: 1 }}
          transition={{ delay: 0.82, type: 'spring', stiffness: 200, damping: 14 }}
        >
          <VeinedGuavaLeaf dir={1} length={58} />
        </motion.g>
      </g>
    </motion.g>
  );
}

function StageTwoVeinedSapling() {
  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 0.22 }}
    >
      <circle cx="180" cy="136" r="105" fill="url(#gp-lime-aura)" opacity="0.48" />
      <path d="M 16 258 Q 180 248 344 258 L 344 300 L 16 300 Z" fill="url(#gp-soil-grad)" />
      <path d="M 36 257 Q 180 248 324 257" fill="none" stroke="#39FF14" strokeWidth="1.4" strokeOpacity="0.45" />

      <motion.path
        d="M 180 256 L 180 78"
        fill="none"
        stroke="url(#gp-stem-grad)"
        strokeWidth="5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      />

      {[
        { y: 196, len: 68, rot: 14, delay: 0.34 },
        { y: 152, len: 64, rot: 10, delay: 0.48 },
        { y: 112, len: 54, rot: -6, delay: 0.62 },
        { y: 84, len: 42, rot: -18, delay: 0.74 },
      ].map((pair, idx) => (
        <g key={idx} transform={`translate(180, ${pair.y})`}>
          {[-1, 1].map((dir) => (
            <motion.g
              key={dir}
              initial={{ scale: 0, rotate: dir * -28, opacity: 0 }}
              animate={{ scale: 1, rotate: dir * pair.rot, opacity: 1 }}
              transition={{ delay: pair.delay, type: 'spring', stiffness: 185, damping: 14 }}
            >
              <VeinedGuavaLeaf dir={dir} length={pair.len} />
            </motion.g>
          ))}
        </g>
      ))}
    </motion.g>
  );
}

function StageThreeMottledGuavaTree() {
  const guavas = [
    { x: -64, y: -14, scale: 0.34, delay: 0.62 },
    { x: -20, y: -26, scale: 0.36, delay: 0.7 },
    { x: 26, y: -16, scale: 0.36, delay: 0.76 },
    { x: 64, y: -10, scale: 0.33, delay: 0.84 },
    { x: 4, y: -56, scale: 0.32, delay: 0.9 },
  ];

  const whiteBlossoms = [
    { x: -46, y: -62, delay: 0.46 },
    { x: 44, y: -64, delay: 0.52 },
    { x: -78, y: -36, delay: 0.58 },
    { x: 76, y: -34, delay: 0.64 },
  ];

  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.22 } }}
      transition={{ duration: 0.25 }}
    >
      <circle cx="180" cy="130" r="118" fill="url(#gp-lime-aura)" opacity="0.48" />
      <path d="M 14 266 Q 180 256 346 266 L 346 300 L 14 300 Z" fill="url(#gp-soil-grad)" />
      <path d="M 28 265 Q 180 256 332 265" fill="none" stroke="#39FF14" strokeWidth="1.4" strokeOpacity="0.45" />

      {/* Smooth mottled copper-grey peeling bark trunk */}
      <motion.g
        initial={{ scaleY: 0.3, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        style={{ originX: 0.5, originY: 1 }}
      >
        <path
          d="M 154 266 C 164 242 169 208 168 168 L 136 138 L 144 130 L 172 152 L 178 130 L 186 130 L 192 152 L 222 132 L 228 140 L 194 168 C 193 208 198 242 208 266 Z"
          fill="url(#gp-mottled-bark)"
          stroke="#CBD5E1"
          strokeWidth="1.15"
          strokeOpacity="0.7"
        />
        {/* Signature smooth copper & ash-grey peeling bark patches */}
        <path d="M 171 242 C 176 230 183 228 184 242 C 180 248 173 248 171 242 Z" fill="#C2815E" opacity="0.82" />
        <path d="M 179 206 C 185 196 190 198 189 212 C 184 216 179 214 179 206 Z" fill="#94A3B8" opacity="0.78" />
        <path d="M 169 186 C 174 176 180 176 181 188 C 176 192 170 192 169 186 Z" fill="#D4A373" opacity="0.8" />
      </motion.g>

      {/* Airy opposite-leaved evergreen canopy */}
      <g transform="translate(180, 166)">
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
            d="M -100 -16 C -108 -64 -66 -102 0 -104 C 66 -102 108 -64 100 -16 C 92 12 58 18 0 14 C -58 18 -92 12 -100 -16 Z"
            fill="#064E3B"
            stroke="#39FF14"
            strokeWidth="1.2"
            strokeOpacity="0.48"
          />
          <ellipse cx="-52" cy="-34" rx="48" ry="34" fill="url(#gp-canopy-grad)" opacity="0.92" />
          <ellipse cx="52" cy="-34" rx="48" ry="34" fill="url(#gp-canopy-grad)" opacity="0.92" />
          <ellipse cx="0" cy="-62" rx="60" ry="40" fill="url(#gp-canopy-grad)" />
          <path
            d="M -88 -42 C -70 -88 -32 -102 0 -102 C 32 -102 70 -88 88 -42"
            fill="none"
            stroke="#39FF14"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeOpacity="0.62"
            filter="url(#gp-neon-glow)"
          />

          {/* Fluffy white Myrtaceae flowers */}
          {whiteBlossoms.map((b, idx) => (
            <motion.g
              key={idx}
              transform={`translate(${b.x}, ${b.y})`}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: b.delay, type: 'spring', stiffness: 230, damping: 14 }}
            >
              <circle cx="0" cy="0" r="6" fill="#F8FAFC" opacity="0.9" />
              <circle cx="0" cy="0" r="2.6" fill="#FDE047" />
            </motion.g>
          ))}

          {/* Round pale green-yellow guavas with persistent bottom calyx crowns */}
          {guavas.map((g, idx) => (
            <g key={idx} transform={`translate(${g.x}, ${g.y})`}>
              <motion.g
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: g.delay, type: 'spring', stiffness: 230, damping: 13 }}
                filter="url(#gp-neon-glow)"
              >
                <GuavaFruit scale={g.scale} />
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
        fill="url(#gp-crest-aura)"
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
            filter="url(#gp-neon-glow)"
          />
          {[0, 90, 180, 270].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <circle cx="0" cy="-102" r="2.6" fill="#D9F99D" />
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
          <circle cx="0" cy="0" r="86" fill="#070B0F" stroke="#39FF14" strokeWidth="2.4" filter="url(#gp-neon-glow)" />
          <circle cx="0" cy="0" r="77" fill="none" stroke="#D9F99D" strokeWidth="0.95" strokeOpacity="0.36" />

          {/* Prominently veined opposite guava leaf sweeping from top */}
          <g transform="translate(2, -36) rotate(12)">
            <motion.g
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 0.92, opacity: 1 }}
              transition={{ delay: 0.3, type: 'spring', stiffness: 185, damping: 14 }}
              filter="url(#gp-neon-glow)"
            >
              <VeinedGuavaLeaf dir={-1} length={66} />
            </motion.g>
          </g>

          {/* Round pale green-yellow guava with persistent calyx crown */}
          <g transform="translate(2, 12)">
            <motion.g
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.5, opacity: 1 }}
              transition={{ delay: 0.14, type: 'spring', stiffness: 165, damping: 15 }}
              filter="url(#gp-neon-glow)"
            >
              <GuavaFruit scale={1} fill="url(#gp-crest-fruit-fill)" stroke="#D9F99D" />
            </motion.g>
          </g>
        </motion.g>
      </g>
    </motion.g>
  );
}

export default function GuavaLifecycleAnim({ onSequenceComplete }) {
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
      aria-label="Guava Pera 5-stage botanical life-cycle animation"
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
                : 'animate-pulse bg-[#D9F99D] shadow-[0_0_10px_#D9F99D]'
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
            <filter id="gp-neon-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.1" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <radialGradient id="gp-fruit-grad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="52%" stopColor="#BEF264" />
              <stop offset="100%" stopColor="#4D7C0F" />
            </radialGradient>
            <radialGradient id="gp-crest-fruit-fill" cx="35%" cy="30%" r="72%">
              <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.88" />
              <stop offset="58%" stopColor="#84CC16" stopOpacity="0.86" />
              <stop offset="100%" stopColor="#1A2E05" stopOpacity="0.94" />
            </radialGradient>
            <linearGradient id="gp-leaf-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#39FF14" />
              <stop offset="55%" stopColor="#16A34A" />
              <stop offset="100%" stopColor="#064E3B" />
            </linearGradient>
            <linearGradient id="gp-stem-grad" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#A67C5B" />
              <stop offset="55%" stopColor="#65A30D" />
              <stop offset="100%" stopColor="#39FF14" />
            </linearGradient>
            <linearGradient id="gp-mottled-bark" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7C5E48" />
              <stop offset="45%" stopColor="#B89B82" />
              <stop offset="78%" stopColor="#8B796B" />
              <stop offset="100%" stopColor="#5C4A3D" />
            </linearGradient>
            <linearGradient id="gp-soil-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#171C23" />
              <stop offset="40%" stopColor="#0B0E13" />
              <stop offset="100%" stopColor="#050505" />
            </linearGradient>
            <radialGradient id="gp-canopy-grad" cx="45%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#22C55E" />
              <stop offset="55%" stopColor="#15803D" />
              <stop offset="100%" stopColor="#064E3B" />
            </radialGradient>
            <radialGradient id="gp-lime-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#D9F99D" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="gp-crest-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#D9F99D" stopOpacity="0.24" />
              <stop offset="55%" stopColor="#39FF14" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>
          </defs>

          <AnimatePresence mode="wait">
            {stage === 0 && <StageZeroDrop key={`s0-${runId}`} />}
            {stage === 1 && <StageOneGermination key={`s1-${runId}`} />}
            {stage === 2 && <StageTwoVeinedSapling key={`s2-${runId}`} />}
            {stage === 3 && <StageThreeMottledGuavaTree key={`s3-${runId}`} />}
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
                      className="h-full rounded-full bg-gradient-to-r from-[#39FF14] to-[#D9F99D]"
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


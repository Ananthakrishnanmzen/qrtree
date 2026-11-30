import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, ShieldCheck } from 'lucide-react';

const STAGES = [
  { id: 0, code: '01', label: '01 · Cashew Apple Drop', shortLabel: 'Apple Drop', duration: 1300 },
  { id: 1, code: '02', label: '02 · Kidney Nut Sprout', shortLabel: 'Nut Sprout', duration: 1400 },
  { id: 2, code: '03', label: '03 · Obovate Leaf Sapling', shortLabel: 'Sapling', duration: 1400 },
  { id: 3, code: '04', label: '04 · Gnarled Canopy & Nuts', shortLabel: 'Gnarled Crown', duration: 1500 },
  { id: 4, code: '05', label: '05 · Kashumavu Crest', shortLabel: 'Crest', duration: null },
];

/* Signature swollen yellow-red cashew apple tipped with grey kidney-shaped drupe nut */
function CashewAppleWithNut({
  scale = 1,
  appleFill = 'url(#cs-apple-grad)',
  appleStroke = '#FFB703',
  nutFill = 'url(#cs-nut-grad)',
  nutStroke = '#CBD5E1',
}) {
  return (
    <g transform={`scale(${scale})`}>
      {/* Swollen pear-shaped yellow-red cashew apple (pseudocarp) */}
      <path
        d="M 0 -30 C 12 -28 19 -14 21 2 C 22 15 13 24 0 24 C -13 24 -22 15 -21 2 C -19 -14 -12 -28 0 -30 Z"
        fill={appleFill}
        stroke={appleStroke}
        strokeWidth="1.4"
      />
      <path
        d="M -10 -18 C -14 -4 -14 9 -8 17"
        fill="none"
        stroke="#FFFBEB"
        strokeWidth="2.3"
        strokeLinecap="round"
        opacity="0.48"
      />
      {/* Grey kidney-shaped true drupe nut attached at the bottom apex */}
      <path
        d="M -2 23 C 12 22 18 32 12 42 C 6 49 -7 47 -10 38 C -12 31 -5 33 -3 29 C -2 27 -4 24 -2 23 Z"
        fill={nutFill}
        stroke={nutStroke}
        strokeWidth="1.35"
      />
      {/* Subtle nut contour ridge */}
      <path
        d="M 2 27 C 9 30 10 37 5 41"
        fill="none"
        stroke="#39FF14"
        strokeWidth="0.9"
        strokeOpacity="0.6"
      />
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
      <circle cx="180" cy="144" r="98" fill="url(#cs-amber-aura)" opacity="0.58" />

      <motion.g
        initial={{ rotate: 1.8 }}
        animate={{ rotate: [1.8, 1.8, -2.2, 0] }}
        transition={{ duration: 0.72, times: [0, 0.2, 0.55, 1], ease: 'easeOut' }}
        style={{ originX: 0, originY: 0.5 }}
      >
        <path d="M 88 22 Q 144 36 196 42" fill="none" stroke="#5C4033" strokeWidth="4.6" strokeLinecap="round" />
        {/* Rounded obovate cashew leaves */}
        <path d="M 134 33 C 124 12 98 10 92 26 C 102 40 124 41 134 33 Z" fill="url(#cs-leaf-grad)" stroke="#39FF14" strokeWidth="0.9" />
        <path d="M 164 38 C 174 16 202 14 210 28 C 200 42 178 44 164 38 Z" fill="url(#cs-leaf-grad)" stroke="#39FF14" strokeWidth="0.9" />
      </motion.g>

      <path d="M 16 246 Q 180 234 344 246 L 344 300 L 16 300 Z" fill="url(#cs-soil-grad)" />
      <path d="M 28 245 Q 180 234 332 245" fill="none" stroke="#39FF14" strokeWidth="1.5" strokeOpacity="0.45" filter="url(#cs-neon-glow)" />

      <motion.ellipse
        cx="180"
        cy="242"
        rx="32"
        ry="6.5"
        fill="#000000"
        initial={{ scale: 0.25, opacity: 0.12 }}
        animate={{ scale: 1, opacity: 0.74 }}
        transition={{ delay: 0.16, type: 'spring', stiffness: 195, damping: 14 }}
      />
      <motion.ellipse
        cx="180"
        cy="241"
        rx="28"
        ry="6"
        fill="none"
        stroke="#FFB703"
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
        stroke="#EF4444"
        strokeWidth="1.3"
        initial={{ scale: 0.2, opacity: 0 }}
        animate={{ scale: [0.2, 1.45, 1.85], opacity: [0, 0.7, 0] }}
        transition={{ delay: 0.5, duration: 0.6, ease: 'easeOut' }}
      />

      <g transform="translate(180, 0)">
        <motion.g
          initial={{ y: 74, rotate: -6, scale: 0.96 }}
          animate={{ y: 198, rotate: 20, scale: 1 }}
          transition={{ delay: 0.14, type: 'spring', stiffness: 205, damping: 12, mass: 1.15 }}
          filter="url(#cs-amber-glow)"
        >
          <line x1="0" y1="-39" x2="0" y2="-30" stroke="#84CC16" strokeWidth="2.6" strokeLinecap="round" />
          <CashewAppleWithNut scale={0.96} />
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
      <circle cx="180" cy="186" r="98" fill="url(#cs-emerald-aura)" opacity="0.5" />
      <path d="M 12 172 Q 180 140 348 172 L 348 300 L 12 300 Z" fill="url(#cs-soil-grad)" />
      <path d="M 24 170 Q 180 141 336 170" fill="none" stroke="#39FF14" strokeWidth="1.6" strokeOpacity="0.55" filter="url(#cs-neon-glow)" />

      <g filter="url(#cs-neon-glow)">
        <motion.path
          d="M 180 198 C 179 220 183 244 178 266 C 176 274 179 282 178 289"
          fill="none"
          stroke="#39FF14"
          strokeWidth="3.3"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
        {[
          { d: 'M 179 216 C 156 222 138 232 120 248', delay: 0.24, w: 2.1 },
          { d: 'M 181 220 C 204 226 222 236 240 252', delay: 0.28, w: 2.1 },
          { d: 'M 180 242 C 160 250 146 264 134 278', delay: 0.44, w: 1.6 },
          { d: 'M 180 246 C 198 254 214 266 226 280', delay: 0.48, w: 1.6 },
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

      {/* Grey kidney-shaped cashew nut sprouting in soil */}
      <g transform="translate(180, 184) rotate(80)">
        <motion.g initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.35 }}>
          <path
            d="M -6 -20 C 16 -22 26 -6 16 14 C 8 26 -14 22 -18 6 C -21 -6 -10 -4 -6 -10 C -4 -14 -8 -19 -6 -20 Z"
            fill="url(#cs-nut-grad)"
            stroke="#CBD5E1"
            strokeWidth="1.4"
          />
        </motion.g>
      </g>

      <motion.path
        d="M 180 166 C 176 144 186 118 180 86"
        fill="none"
        stroke="#39FF14"
        strokeWidth="3.6"
        strokeLinecap="round"
        filter="url(#cs-neon-glow)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.32, duration: 0.72, ease: 'easeOut' }}
      />

      <g transform="translate(180, 90)">
        <motion.g
          initial={{ scale: 0, rotate: 20, opacity: 0 }}
          animate={{ scale: 1, rotate: -14, opacity: 1 }}
          transition={{ delay: 0.76, type: 'spring', stiffness: 200, damping: 14 }}
        >
          <path d="M 0 0 C -14 -20 -36 -20 -42 -4 C -32 10 -12 8 0 0 Z" fill="url(#cs-leaf-grad)" stroke="#39FF14" strokeWidth="1" />
        </motion.g>
        <motion.g
          initial={{ scale: 0, rotate: -20, opacity: 0 }}
          animate={{ scale: 1, rotate: 14, opacity: 1 }}
          transition={{ delay: 0.82, type: 'spring', stiffness: 200, damping: 14 }}
        >
          <path d="M 0 0 C 14 -20 36 -20 42 -4 C 32 10 12 8 0 0 Z" fill="url(#cs-flush-grad)" stroke="#FFB703" strokeWidth="1" />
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
      <circle cx="180" cy="138" r="105" fill="url(#cs-amber-aura)" opacity="0.45" />
      <path d="M 16 258 Q 180 248 344 258 L 344 300 L 16 300 Z" fill="url(#cs-soil-grad)" />
      <path d="M 36 257 Q 180 248 324 257" fill="none" stroke="#39FF14" strokeWidth="1.4" strokeOpacity="0.45" />

      {/* Gently crooked woody cashew sapling stem */}
      <motion.path
        d="M 180 256 C 174 218 188 164 178 86"
        fill="none"
        stroke="url(#cs-stem-grad)"
        strokeWidth="5.4"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.56, ease: 'easeOut' }}
      />

      {/* Rounded obovate leathery leaves */}
      {[
        { x: 180, y: 192, dir: -1, rot: -16, delay: 0.35, flush: false },
        { x: 182, y: 176, dir: 1, rot: 16, delay: 0.43, flush: false },
        { x: 182, y: 142, dir: -1, rot: -22, delay: 0.52, flush: false },
        { x: 182, y: 130, dir: 1, rot: 22, delay: 0.6, flush: false },
        { x: 179, y: 94, dir: -1, rot: -32, delay: 0.7, flush: true },
        { x: 179, y: 94, dir: 1, rot: 32, delay: 0.76, flush: true },
      ].map((lf, idx) => (
        <g key={idx} transform={`translate(${lf.x}, ${lf.y})`}>
          <motion.g
            initial={{ scale: 0, rotate: lf.dir * -30, opacity: 0 }}
            animate={{ scale: 1, rotate: lf.rot, opacity: 1 }}
            transition={{ delay: lf.delay, type: 'spring', stiffness: 180, damping: 14 }}
          >
            <path
              d={
                lf.dir < 0
                  ? 'M 0 0 C -14 -24 -48 -28 -58 -6 C -52 16 -20 18 0 0 Z'
                  : 'M 0 0 C 14 -24 48 -28 58 -6 C 52 16 20 18 0 0 Z'
              }
              fill={lf.flush ? 'url(#cs-flush-grad)' : 'url(#cs-leaf-grad)'}
              stroke={lf.flush ? '#FB923C' : '#39FF14'}
              strokeWidth="1.15"
            />
            <path
              d={lf.dir < 0 ? 'M -2 0 Q -28 -6 -52 -6' : 'M 2 0 Q 28 -6 52 -6'}
              fill="none"
              stroke={lf.flush ? '#FDE68A' : '#D9F99D'}
              strokeWidth="1.05"
            />
          </motion.g>
        </g>
      ))}
    </motion.g>
  );
}

function StageThreeGnarledCashew() {
  /* Hanging swollen yellow-red cashew apples tipped with grey kidney-shaped nuts */
  const apples = [
    { x: -92, y: -12, scale: 0.34, delay: 0.62, rot: 8 },
    { x: -46, y: -4, scale: 0.36, delay: 0.7, rot: -6 },
    { x: 8, y: -18, scale: 0.34, delay: 0.76, rot: 5 },
    { x: 56, y: -6, scale: 0.36, delay: 0.84, rot: -8 },
    { x: 96, y: -14, scale: 0.32, delay: 0.9, rot: 6 },
  ];

  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.22 } }}
      transition={{ duration: 0.25 }}
    >
      <circle cx="180" cy="144" r="122" fill="url(#cs-amber-aura)" opacity="0.48" />
      <path d="M 12 266 Q 180 256 348 266 L 348 300 L 12 300 Z" fill="url(#cs-soil-grad)" />
      <path d="M 24 265 Q 180 256 336 265" fill="none" stroke="#39FF14" strokeWidth="1.4" strokeOpacity="0.45" />

      {/* Low, gnarled, wide-spreading twisted cashew trunk & low sprawling limbs */}
      <motion.g
        initial={{ scaleY: 0.3, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        style={{ originX: 0.5, originY: 1 }}
      >
        <path
          d="M 142 266 C 154 246 164 232 162 204 C 142 192 104 190 78 176 L 84 166 C 112 178 144 180 166 188 C 174 176 186 174 196 186 C 222 176 254 174 282 162 L 288 172 C 258 186 226 188 202 202 C 198 228 206 248 220 266 Z"
          fill="url(#cs-trunk-grad)"
          stroke="#6B4C3B"
          strokeWidth="1.4"
        />
      </motion.g>

      {/* Low, wide-spreading irregular evergreen canopy */}
      <g transform="translate(180, 186)">
        <motion.g
          initial={{ scale: 0.48, opacity: 0 }}
          animate={{ scale: 1, opacity: 1, rotate: [-1.1, 1.1, -1.1] }}
          transition={{
            scale: { duration: 0.58, type: 'spring', stiffness: 150, damping: 14 },
            opacity: { duration: 0.35 },
            rotate: { delay: 0.35, duration: 2.9, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          {/* Wide irregular sprawling crown domes */}
          <path
            d="M -134 -10 C -138 -52 -96 -74 -52 -72 C -26 -96 34 -94 64 -70 C 106 -76 142 -48 134 -8 C 126 16 78 20 12 10 C -44 22 -124 18 -134 -10 Z"
            fill="#064E3B"
            stroke="#39FF14"
            strokeWidth="1.2"
            strokeOpacity="0.48"
          />
          <ellipse cx="-82" cy="-26" rx="52" ry="32" fill="url(#cs-canopy-grad)" opacity="0.92" />
          <ellipse cx="82" cy="-24" rx="52" ry="30" fill="url(#cs-canopy-grad)" opacity="0.92" />
          <ellipse cx="-16" cy="-52" rx="56" ry="36" fill="url(#cs-canopy-grad)" />
          <ellipse cx="38" cy="-42" rx="48" ry="32" fill="#15803D" opacity="0.9" />
          <path
            d="M -124 -26 C -106 -64 -68 -70 -46 -68 C -18 -90 30 -88 60 -66 C 92 -70 122 -50 126 -22"
            fill="none"
            stroke="#39FF14"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeOpacity="0.62"
            filter="url(#cs-neon-glow)"
          />

          {/* Hanging yellow-red cashew apples + grey kidney nuts */}
          {apples.map((a, idx) => (
            <g key={idx} transform={`translate(${a.x}, ${a.y})`}>
              <motion.g
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1, rotate: [a.rot - 3, a.rot + 3, a.rot - 3] }}
                transition={{
                  scale: { delay: a.delay, type: 'spring', stiffness: 225, damping: 13 },
                  opacity: { delay: a.delay, duration: 0.2 },
                  rotate: { delay: a.delay + 0.2, duration: 2.3, repeat: Infinity, ease: 'easeInOut' },
                }}
                filter="url(#cs-amber-glow)"
              >
                <line x1="0" y1="-16" x2="0" y2="-9" stroke="#84CC16" strokeWidth="2.2" />
                <CashewAppleWithNut scale={a.scale} />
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
        fill="url(#cs-crest-aura)"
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
            filter="url(#cs-neon-glow)"
          />
          {[0, 90, 180, 270].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <circle cx="0" cy="-102" r="2.6" fill="#FFB703" />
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
          <circle cx="0" cy="0" r="86" fill="#070B0F" stroke="#39FF14" strokeWidth="2.4" filter="url(#cs-neon-glow)" />
          <circle cx="0" cy="0" r="77" fill="none" stroke="#FFB703" strokeWidth="0.95" strokeOpacity="0.36" />

          {/* Rounded leathery cashew leaf behind top stem */}
          <motion.g
            initial={{ scale: 0, rotate: -18, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 185, damping: 14 }}
          >
            <path
              d="M 0 -36 C -16 -64 -48 -64 -54 -36 C -42 -20 -16 -22 0 -36 Z"
              fill="url(#cs-leaf-grad)"
              stroke="#39FF14"
              strokeWidth="1.3"
              filter="url(#cs-neon-glow)"
            />
            <path d="M -2 -36 Q -26 -44 -48 -38" fill="none" stroke="#D9F99D" strokeWidth="1" />
          </motion.g>

          {/* Signature yellow-red cashew apple + attached grey kidney-shaped nut */}
          <g transform="translate(2, 2)">
            <motion.g
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.32, opacity: 1 }}
              transition={{ delay: 0.14, type: 'spring', stiffness: 165, damping: 15 }}
              filter="url(#cs-amber-glow)"
            >
              <line x1="0" y1="-39" x2="0" y2="-29" stroke="#39FF14" strokeWidth="2.4" strokeLinecap="round" />
              <CashewAppleWithNut scale={1} />
            </motion.g>
          </g>
        </motion.g>
      </g>
    </motion.g>
  );
}

export default function CashewLifecycleAnim({ onSequenceComplete }) {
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
      aria-label="Cashew 5-stage botanical life-cycle animation"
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
                : 'animate-pulse bg-[#FFB703] shadow-[0_0_10px_#FFB703]'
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
            <filter id="cs-neon-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.1" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="cs-amber-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="cs-apple-grad" x1="20%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="48%" stopColor="#FFB703" />
              <stop offset="84%" stopColor="#EF4444" />
              <stop offset="100%" stopColor="#991B1B" />
            </linearGradient>
            <linearGradient id="cs-nut-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#CBD5E1" />
              <stop offset="55%" stopColor="#64748B" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
            <linearGradient id="cs-leaf-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#39FF14" />
              <stop offset="55%" stopColor="#15803D" />
              <stop offset="100%" stopColor="#064E3B" />
            </linearGradient>
            <linearGradient id="cs-flush-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FB923C" />
              <stop offset="58%" stopColor="#DC2626" />
              <stop offset="100%" stopColor="#7F1D1D" />
            </linearGradient>
            <linearGradient id="cs-stem-grad" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#5C4033" />
              <stop offset="55%" stopColor="#4D7C0F" />
              <stop offset="100%" stopColor="#39FF14" />
            </linearGradient>
            <linearGradient id="cs-trunk-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3B271D" />
              <stop offset="50%" stopColor="#634535" />
              <stop offset="100%" stopColor="#2A1C15" />
            </linearGradient>
            <linearGradient id="cs-soil-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1C1917" />
              <stop offset="40%" stopColor="#0B0E13" />
              <stop offset="100%" stopColor="#050505" />
            </linearGradient>
            <radialGradient id="cs-canopy-grad" cx="45%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#22C55E" />
              <stop offset="55%" stopColor="#15803D" />
              <stop offset="100%" stopColor="#064E3B" />
            </radialGradient>
            <radialGradient id="cs-amber-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFB703" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="cs-emerald-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#39FF14" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="cs-crest-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFB703" stopOpacity="0.22" />
              <stop offset="55%" stopColor="#39FF14" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>
          </defs>

          <AnimatePresence mode="wait">
            {stage === 0 && <StageZeroDrop key={`s0-${runId}`} />}
            {stage === 1 && <StageOneGermination key={`s1-${runId}`} />}
            {stage === 2 && <StageTwoSapling key={`s2-${runId}`} />}
            {stage === 3 && <StageThreeGnarledCashew key={`s3-${runId}`} />}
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
                      className="h-full rounded-full bg-gradient-to-r from-[#39FF14] to-[#FFB703]"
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


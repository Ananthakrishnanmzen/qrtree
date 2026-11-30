import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, ShieldCheck } from 'lucide-react';

const STAGES = [
  { id: 0, code: '01', label: '01 · Oblong Papaya Drop', shortLabel: 'Fruit Drop', duration: 1300 },
  { id: 1, code: '02', label: '02 · Seed Germination', shortLabel: 'Germination', duration: 1400 },
  { id: 2, code: '03', label: '03 · Palmate Leaf Sapling', shortLabel: 'Palmate Crown', duration: 1400 },
  { id: 3, code: '04', label: '04 · Ringed Trunk & Fruit Column', shortLabel: 'Fruit Column', duration: 1500 },
  { id: 4, code: '05', label: '05 · Red Lady Crest', shortLabel: 'Crest', duration: null },
];

const PAPAYA_PATH =
  'M 0 -34 C 13 -33 21 -18 22 4 C 23 23 13 35 0 35 C -13 35 -23 23 -22 4 C -21 -18 -13 -33 0 -34 Z';

/* Deeply lobed palmate papaya leaf centered near petiole attachment (0, 0) */
const PALMATE_LEAF_PATH =
  'M 0 0 L -8 -18 L -28 -10 L -14 -26 L -38 -34 L -16 -36 L -28 -58 L -8 -44 L 0 -66 L 8 -44 L 28 -58 L 16 -36 L 38 -34 L 14 -26 L 28 -10 L 8 -18 Z';

function StageZeroDrop() {
  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 0.2 }}
    >
      <circle cx="180" cy="144" r="98" fill="url(#rp-orange-aura)" opacity="0.58" />

      {/* Overhead stem & palmate leaf edge */}
      <motion.g
        initial={{ rotate: 1.5 }}
        animate={{ rotate: [1.5, 1.5, -2, 0] }}
        transition={{ duration: 0.72, times: [0, 0.2, 0.55, 1], ease: 'easeOut' }}
        style={{ originX: 0, originY: 0.5 }}
      >
        <path d="M 102 22 Q 152 38 188 42" fill="none" stroke="#65A30D" strokeWidth="4.5" strokeLinecap="round" />
        <g transform="translate(142, 34) scale(0.55) rotate(-32)">
          <path d={PALMATE_LEAF_PATH} fill="url(#rp-leaf-grad)" stroke="#39FF14" strokeWidth="1.2" />
        </g>
      </motion.g>

      <path d="M 16 246 Q 180 234 344 246 L 344 300 L 16 300 Z" fill="url(#rp-soil-grad)" />
      <path d="M 28 245 Q 180 234 332 245" fill="none" stroke="#39FF14" strokeWidth="1.5" strokeOpacity="0.45" filter="url(#rp-neon-glow)" />

      <motion.ellipse
        cx="180"
        cy="242"
        rx="32"
        ry="6.5"
        fill="#000000"
        initial={{ scale: 0.25, opacity: 0.12 }}
        animate={{ scale: 1, opacity: 0.75 }}
        transition={{ delay: 0.16, type: 'spring', stiffness: 195, damping: 14 }}
      />
      <motion.ellipse
        cx="180"
        cy="241"
        rx="28"
        ry="6"
        fill="none"
        stroke="#FB7185"
        strokeWidth="1.7"
        initial={{ scale: 0.3, opacity: 0 }}
        animate={{ scale: [0.3, 1.9, 2.3], opacity: [0, 0.82, 0] }}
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
        animate={{ scale: [0.2, 1.45, 1.85], opacity: [0, 0.65, 0] }}
        transition={{ delay: 0.5, duration: 0.6, ease: 'easeOut' }}
      />

      {/* Dropping oblong orange-red Red Lady papaya */}
      <g transform="translate(180, 0)">
        <motion.g
          initial={{ y: 78, rotate: -6, scale: 0.96 }}
          animate={{ y: 205, rotate: 14, scale: 1 }}
          transition={{ delay: 0.14, type: 'spring', stiffness: 205, damping: 12, mass: 1.15 }}
          filter="url(#rp-orange-glow)"
        >
          <path d="M 0 -41 L 0 -33" stroke="#84CC16" strokeWidth="3" strokeLinecap="round" />
          <path d={PAPAYA_PATH} fill="url(#rp-papaya-grad)" stroke="#FB923C" strokeWidth="1.3" />
          <path d="M -9 -22 C -14 -4 -14 14 -7 25" fill="none" stroke="#FFF7ED" strokeWidth="2.4" strokeLinecap="round" opacity="0.5" />
          <path d="M 6 -24 C 10 -6 10 12 6 24" fill="none" stroke="#B91C1C" strokeWidth="1.2" strokeOpacity="0.45" />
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
      <circle cx="180" cy="186" r="98" fill="url(#rp-emerald-aura)" opacity="0.5" />
      <path d="M 12 172 Q 180 140 348 172 L 348 300 L 12 300 Z" fill="url(#rp-soil-grad)" />
      <path d="M 24 170 Q 180 141 336 170" fill="none" stroke="#39FF14" strokeWidth="1.6" strokeOpacity="0.55" filter="url(#rp-neon-glow)" />

      <g filter="url(#rp-neon-glow)">
        <motion.path
          d="M 180 194 C 179 218 183 240 179 264 C 177 274 179 282 178 288"
          fill="none"
          stroke="#39FF14"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
        {[
          { d: 'M 179 212 C 158 219 140 230 124 246', delay: 0.24, w: 1.9 },
          { d: 'M 181 216 C 202 223 220 234 236 250', delay: 0.28, w: 1.9 },
          { d: 'M 180 238 C 162 248 148 260 138 276', delay: 0.44, w: 1.4 },
          { d: 'M 180 242 C 198 252 212 264 224 278', delay: 0.48, w: 1.4 },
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

      {/* Cluster of glossy black ribbed papaya seeds */}
      <g transform="translate(180, 184)">
        {[
          { cx: -11, cy: 3, r: 5.5 },
          { cx: 11, cy: 4, r: 5.2 },
          { cx: 0, cy: 0, r: 7.5 },
        ].map((s, idx) => (
          <motion.g
            key={idx}
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: idx * 0.08, duration: 0.3 }}
          >
            <circle cx={s.cx} cy={s.cy} r={s.r} fill="#18181B" stroke="#71717A" strokeWidth="1.2" />
            <circle cx={s.cx - 2} cy={s.cy - 2} r={s.r * 0.26} fill="#E4E4E7" opacity="0.55" />
          </motion.g>
        ))}
      </g>

      <motion.path
        d="M 180 170 L 180 86"
        fill="none"
        stroke="#39FF14"
        strokeWidth="3.8"
        strokeLinecap="round"
        filter="url(#rp-neon-glow)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.32, duration: 0.72, ease: 'easeOut' }}
      />

      <g transform="translate(180, 90)">
        <motion.g
          initial={{ scale: 0, rotate: 20, opacity: 0 }}
          animate={{ scale: 1, rotate: -18, opacity: 1 }}
          transition={{ delay: 0.76, type: 'spring', stiffness: 205, damping: 14 }}
        >
          <path d="M 0 0 C -14 -16 -32 -18 -40 -6 C -26 4 -12 5 0 0 Z" fill="url(#rp-leaf-grad)" stroke="#39FF14" strokeWidth="1" />
        </motion.g>
        <motion.g
          initial={{ scale: 0, rotate: -20, opacity: 0 }}
          animate={{ scale: 1, rotate: 18, opacity: 1 }}
          transition={{ delay: 0.82, type: 'spring', stiffness: 205, damping: 14 }}
        >
          <path d="M 0 0 C 14 -16 32 -18 40 -6 C 26 4 12 5 0 0 Z" fill="url(#rp-leaf-grad)" stroke="#39FF14" strokeWidth="1" />
        </motion.g>
      </g>
    </motion.g>
  );
}

function StageTwoPalmateSapling() {
  const petioles = [
    { d: 'M 180 156 Q 146 138 118 134', lx: 118, ly: 134, rot: -65, scale: 0.76, delay: 0.42 },
    { d: 'M 180 152 Q 214 134 242 130', lx: 242, ly: 130, rot: 65, scale: 0.76, delay: 0.48 },
    { d: 'M 180 124 Q 148 98 132 82', lx: 132, ly: 82, rot: -34, scale: 0.82, delay: 0.56 },
    { d: 'M 180 124 Q 212 98 228 82', lx: 228, ly: 82, rot: 34, scale: 0.82, delay: 0.62 },
    { d: 'M 180 112 L 180 74', lx: 180, ly: 74, rot: 0, scale: 0.78, delay: 0.7 },
  ];

  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 0.22 }}
    >
      <circle cx="180" cy="134" r="105" fill="url(#rp-emerald-aura)" opacity="0.48" />
      <path d="M 16 258 Q 180 248 344 258 L 344 300 L 16 300 Z" fill="url(#rp-soil-grad)" />
      <path d="M 36 257 Q 180 248 324 257" fill="none" stroke="#39FF14" strokeWidth="1.4" strokeOpacity="0.45" />

      {/* Straight green hollow-ringed young papaya stem */}
      <motion.path
        d="M 180 256 L 180 108"
        fill="none"
        stroke="url(#rp-stem-grad)"
        strokeWidth="9"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      />

      {/* Subtle stem ring marks */}
      {[232, 214, 196, 178].map((ry) => (
        <motion.line
          key={ry}
          x1="175"
          y1={ry}
          x2="185"
          y2={ry}
          stroke="#1A2E05"
          strokeWidth="1.4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.75 }}
          transition={{ delay: 0.35, duration: 0.3 }}
        />
      ))}

      {/* Long hollow petioles & deeply lobed palmate leaves */}
      {petioles.map((p, idx) => (
        <g key={idx}>
          <motion.path
            d={p.d}
            fill="none"
            stroke="#84CC16"
            strokeWidth="2.8"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: p.delay - 0.12, duration: 0.35, ease: 'easeOut' }}
          />
          <g transform={`translate(${p.lx}, ${p.ly}) rotate(${p.rot})`}>
            <motion.g
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: p.scale, opacity: 1 }}
              transition={{ delay: p.delay, type: 'spring', stiffness: 185, damping: 14 }}
            >
              <path d={PALMATE_LEAF_PATH} fill="url(#rp-leaf-grad)" stroke="#39FF14" strokeWidth="1.2" />
            </motion.g>
          </g>
        </g>
      ))}
    </motion.g>
  );
}

function StageThreePapayaTree() {
  const crownLeaves = [
    { d: 'M 0 0 Q -48 -14 -90 2', lx: -90, ly: 2, rot: -84, scale: 0.78, delay: 0.32 },
    { d: 'M 0 0 Q 48 -14 90 2', lx: 90, ly: 2, rot: 84, scale: 0.78, delay: 0.36 },
    { d: 'M 0 -4 Q -42 -36 -74 -44', lx: -74, ly: -44, rot: -48, scale: 0.88, delay: 0.42 },
    { d: 'M 0 -4 Q 42 -36 74 -44', lx: 74, ly: -44, rot: 48, scale: 0.88, delay: 0.46 },
    { d: 'M 0 -8 Q -18 -46 -30 -70', lx: -30, ly: -70, rot: -18, scale: 0.84, delay: 0.52 },
    { d: 'M 0 -8 Q 18 -46 30 -70', lx: 30, ly: -70, rot: 18, scale: 0.84, delay: 0.56 },
  ];

  /* Dense column of oblong orange-red papayas hugging the upper ringed stem beneath the leaves */
  const fruitCluster = [
    { x: 164, y: 124, rot: 14, scale: 0.44, delay: 0.62 },
    { x: 196, y: 124, rot: -14, scale: 0.44, delay: 0.66 },
    { x: 180, y: 132, rot: 0, scale: 0.46, delay: 0.72 },
    { x: 162, y: 150, rot: 18, scale: 0.48, delay: 0.78 },
    { x: 198, y: 150, rot: -18, scale: 0.48, delay: 0.82 },
    { x: 180, y: 158, rot: 3, scale: 0.48, delay: 0.88 },
  ];

  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.22 } }}
      transition={{ duration: 0.25 }}
    >
      <circle cx="180" cy="128" r="118" fill="url(#rp-orange-aura)" opacity="0.5" />
      <path d="M 14 266 Q 180 256 346 266 L 346 300 L 14 300 Z" fill="url(#rp-soil-grad)" />
      <path d="M 28 265 Q 180 256 332 265" fill="none" stroke="#39FF14" strokeWidth="1.4" strokeOpacity="0.45" />

      {/* Straight unbranched hollow-ringed single papaya trunk */}
      <motion.g
        initial={{ scaleY: 0.3, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        style={{ originX: 0.5, originY: 1 }}
      >
        <path
          d="M 164 266 L 171 104 L 189 104 L 196 266 Z"
          fill="url(#rp-trunk-grad)"
          stroke="#65A30D"
          strokeWidth="1.2"
          strokeOpacity="0.65"
        />
        {/* Characteristic horizontal leaf-scar rings along the unbranched single trunk */}
        {[250, 236, 222, 208, 194, 180, 166].map((ry) => (
          <path
            key={ry}
            d={`M ${168 + (266 - ry) * 0.03} ${ry} Q 180 ${ry + 3} ${192 - (266 - ry) * 0.03} ${ry}`}
            fill="none"
            stroke="#1F2937"
            strokeWidth="1.5"
            strokeOpacity="0.78"
          />
        ))}
      </motion.g>

      {/* Swaying palmate leaf crown atop single trunk */}
      <g transform="translate(180, 108)">
        <motion.g
          animate={{ rotate: [-1.4, 1.4, -1.4] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          {crownLeaves.map((lf, idx) => (
            <g key={idx}>
              <motion.path
                d={lf.d}
                fill="none"
                stroke="#84CC16"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: lf.delay - 0.1, duration: 0.36, ease: 'easeOut' }}
              />
              <g transform={`translate(${lf.lx}, ${lf.ly}) rotate(${lf.rot})`}>
                <motion.g
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: lf.scale, opacity: 1 }}
                  transition={{ delay: lf.delay, type: 'spring', stiffness: 170, damping: 14 }}
                >
                  <path
                    d={PALMATE_LEAF_PATH}
                    fill="url(#rp-leaf-grad)"
                    stroke="#39FF14"
                    strokeWidth="1.15"
                    filter="url(#rp-neon-glow)"
                  />
                </motion.g>
              </g>
            </g>
          ))}
        </motion.g>
      </g>

      {/* Dense cluster of oblong orange-red papayas hugging the upper stem */}
      {fruitCluster.map((f, idx) => (
        <g key={idx} transform={`translate(${f.x}, ${f.y}) rotate(${f.rot})`}>
          <motion.g
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: f.scale, opacity: 1 }}
            transition={{ delay: f.delay, type: 'spring', stiffness: 230, damping: 13 }}
            filter="url(#rp-orange-glow)"
          >
            <path d={PAPAYA_PATH} fill="url(#rp-papaya-grad)" stroke="#FB923C" strokeWidth="2.4" />
            <path d="M -8 -20 C -12 -2 -12 14 -6 22" fill="none" stroke="#FFF7ED" strokeWidth="3.5" strokeLinecap="round" opacity="0.5" />
          </motion.g>
        </g>
      ))}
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
        fill="url(#rp-crest-aura)"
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
            filter="url(#rp-neon-glow)"
          />
          {[0, 90, 180, 270].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <circle cx="0" cy="-102" r="2.6" fill="#FB7185" />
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
          <circle cx="0" cy="0" r="86" fill="#070B0F" stroke="#39FF14" strokeWidth="2.4" filter="url(#rp-neon-glow)" />
          <circle cx="0" cy="0" r="77" fill="none" stroke="#FB923C" strokeWidth="0.95" strokeOpacity="0.38" />

          {/* Stylized deeply-lobed palmate leaf framing crest behind papaya */}
          <g transform="translate(0, -10)">
            <motion.g
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 0.96, opacity: 0.92 }}
              transition={{ delay: 0.28, type: 'spring', stiffness: 185, damping: 14 }}
            >
              <path
                d={PALMATE_LEAF_PATH}
                fill="url(#rp-leaf-grad)"
                stroke="#39FF14"
                strokeWidth="1.35"
                filter="url(#rp-neon-glow)"
              />
            </motion.g>
          </g>

          {/* Oblong orange-red papaya silhouette with luminous inner seed cavity */}
          <g transform="translate(0, 16)">
            <motion.g
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.32, opacity: 1 }}
              transition={{ delay: 0.14, type: 'spring', stiffness: 165, damping: 15 }}
              filter="url(#rp-orange-glow)"
            >
              <path d={PAPAYA_PATH} fill="url(#rp-crest-papaya-fill)" stroke="#FB923C" strokeWidth="1.6" />
              <motion.ellipse
                cx="0"
                cy="3"
                rx="9"
                ry="18"
                fill="none"
                stroke="#39FF14"
                strokeWidth="1.15"
                strokeDasharray="3 3"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.9 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              />
              {[
                [-3, -7],
                [3, -4],
                [-2, 2],
                [3, 7],
                [-2, 12],
              ].map(([sx, sy], idx) => (
                <circle key={idx} cx={sx} cy={sy} r="1.7" fill="#39FF14" />
              ))}
            </motion.g>
          </g>
        </motion.g>
      </g>
    </motion.g>
  );
}

export default function PapayaLifecycleAnim({ onSequenceComplete }) {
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
      aria-label="Red Lady Papaya 5-stage botanical life-cycle animation"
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
                : 'animate-pulse bg-[#FB7185] shadow-[0_0_10px_#FB7185]'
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
            <filter id="rp-neon-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.1" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="rp-orange-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="rp-papaya-grad" x1="15%" y1="5%" x2="85%" y2="95%">
              <stop offset="0%" stopColor="#FDBA74" />
              <stop offset="45%" stopColor="#F97316" />
              <stop offset="82%" stopColor="#EF4444" />
              <stop offset="100%" stopColor="#991B1B" />
            </linearGradient>
            <linearGradient id="rp-crest-papaya-fill" x1="15%" y1="0%" x2="85%" y2="100%">
              <stop offset="0%" stopColor="#FB923C" stopOpacity="0.88" />
              <stop offset="55%" stopColor="#EA580C" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#7F1D1D" stopOpacity="0.96" />
            </linearGradient>
            <linearGradient id="rp-leaf-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#39FF14" />
              <stop offset="55%" stopColor="#16A34A" />
              <stop offset="100%" stopColor="#064E3B" />
            </linearGradient>
            <linearGradient id="rp-stem-grad" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#4D7C0F" />
              <stop offset="60%" stopColor="#65A30D" />
              <stop offset="100%" stopColor="#39FF14" />
            </linearGradient>
            <linearGradient id="rp-trunk-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3F4D36" />
              <stop offset="50%" stopColor="#6B7F57" />
              <stop offset="100%" stopColor="#2F3B28" />
            </linearGradient>
            <linearGradient id="rp-soil-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#171C23" />
              <stop offset="40%" stopColor="#0B0E13" />
              <stop offset="100%" stopColor="#050505" />
            </linearGradient>
            <radialGradient id="rp-orange-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F97316" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="rp-emerald-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#39FF14" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="rp-crest-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F97316" stopOpacity="0.22" />
              <stop offset="55%" stopColor="#39FF14" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>
          </defs>

          <AnimatePresence mode="wait">
            {stage === 0 && <StageZeroDrop key={`s0-${runId}`} />}
            {stage === 1 && <StageOneGermination key={`s1-${runId}`} />}
            {stage === 2 && <StageTwoPalmateSapling key={`s2-${runId}`} />}
            {stage === 3 && <StageThreePapayaTree key={`s3-${runId}`} />}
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
                      className="h-full rounded-full bg-gradient-to-r from-[#39FF14] to-[#FB7185]"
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


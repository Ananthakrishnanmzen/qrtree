import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, ShieldCheck } from 'lucide-react';

const STAGES = [
  { id: 0, code: '01', label: '01 · Spiky Durian Drop', shortLabel: 'Durian Drop', duration: 1300 },
  { id: 1, code: '02', label: '02 · Seed Germination', shortLabel: 'Germination', duration: 1400 },
  { id: 2, code: '03', label: '03 · Copper-Sheen Sapling', shortLabel: 'Copper Leaves', duration: 1400 },
  { id: 3, code: '04', label: '04 · Buttressed Giant & Thorns', shortLabel: 'Thorny Fruits', duration: 1500 },
  { id: 4, code: '05', label: '05 · Durian Crest', shortLabel: 'Crest', duration: null },
];

/* Heavily spiked armored durian silhouette centered at (0, 0) */
function SpikyDurian({ scale = 1, fill = 'url(#du-fruit-grad)', stroke = '#EAB308' }) {
  const thornPoints = [];
  const count = 18;
  for (let i = 0; i < count; i += 1) {
    const a1 = (i / count) * Math.PI * 2;
    const aMid = ((i + 0.5) / count) * Math.PI * 2;
    const a2 = ((i + 1) / count) * Math.PI * 2;
    const rx = 24;
    const ry = 28;
    const tx = 33.5;
    const ty = 37.5;
    thornPoints.push(
      `${(Math.cos(a1) * rx).toFixed(1)},${(Math.sin(a1) * ry).toFixed(1)}`,
      `${(Math.cos(aMid) * tx).toFixed(1)},${(Math.sin(aMid) * ty).toFixed(1)}`,
      `${(Math.cos(a2) * rx).toFixed(1)},${(Math.sin(a2) * ry).toFixed(1)}`
    );
  }

  return (
    <g transform={`scale(${scale})`}>
      <polygon
        points={thornPoints.join(' ')}
        fill={fill}
        stroke={stroke}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Internal pyramidal thorn facets */}
      <g stroke="#39FF14" strokeOpacity="0.6" strokeWidth="1" fill="none">
        <path d="M 0 -26 L 0 26" />
        <path d="M -16 -14 L -8 -4 L -16 8" />
        <path d="M 16 -14 L 8 -4 L 16 8" />
        <polygon points="0,-13 6,-5 0,2 -6,-5" />
        <polygon points="0,3 7,12 0,20 -7,12" />
      </g>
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
      <circle cx="180" cy="144" r="98" fill="url(#du-gold-aura)" opacity="0.58" />

      <motion.g
        initial={{ rotate: 1.5 }}
        animate={{ rotate: [1.5, 1.5, -2.2, 0] }}
        transition={{ duration: 0.72, times: [0, 0.2, 0.55, 1], ease: 'easeOut' }}
        style={{ originX: 0, originY: 0.5 }}
      >
        <path d="M 78 24 L 204 38" fill="none" stroke="#5C4033" strokeWidth="6" strokeLinecap="round" />
        <line x1="180" y1="36" x2="180" y2="50" stroke="#713F12" strokeWidth="3.8" strokeLinecap="round" />
        <path d="M 134 30 C 118 18 96 20 82 32 C 100 38 118 38 134 30 Z" fill="url(#du-copper-grad)" stroke="#FFB703" strokeWidth="0.9" />
      </motion.g>

      <path d="M 16 246 Q 180 234 344 246 L 344 300 L 16 300 Z" fill="url(#du-soil-grad)" />
      <path d="M 28 245 Q 180 234 332 245" fill="none" stroke="#39FF14" strokeWidth="1.5" strokeOpacity="0.45" filter="url(#du-neon-glow)" />

      <motion.ellipse
        cx="180"
        cy="242"
        rx="38"
        ry="7.5"
        fill="#000000"
        initial={{ scale: 0.25, opacity: 0.12 }}
        animate={{ scale: 1, opacity: 0.78 }}
        transition={{ delay: 0.16, type: 'spring', stiffness: 185, damping: 14 }}
      />
      <motion.ellipse
        cx="180"
        cy="241"
        rx="34"
        ry="7"
        fill="none"
        stroke="#EAB308"
        strokeWidth="1.8"
        initial={{ scale: 0.3, opacity: 0 }}
        animate={{ scale: [0.3, 2, 2.4], opacity: [0, 0.82, 0] }}
        transition={{ delay: 0.44, duration: 0.65, ease: 'easeOut' }}
      />
      <motion.ellipse
        cx="180"
        cy="241"
        rx="24"
        ry="5.5"
        fill="none"
        stroke="#39FF14"
        strokeWidth="1.3"
        initial={{ scale: 0.2, opacity: 0 }}
        animate={{ scale: [0.2, 1.5, 1.9], opacity: [0, 0.7, 0] }}
        transition={{ delay: 0.5, duration: 0.6, ease: 'easeOut' }}
      />

      <g transform="translate(180, 0)">
        <motion.g
          initial={{ y: 80, rotate: -6, scale: 0.96 }}
          animate={{ y: 204, rotate: 12, scale: 1 }}
          transition={{ delay: 0.14, type: 'spring', stiffness: 195, damping: 12, mass: 1.3 }}
          filter="url(#du-gold-glow)"
        >
          <line x1="0" y1="-44" x2="0" y2="-33" stroke="#854D0E" strokeWidth="3.8" strokeLinecap="round" />
          <SpikyDurian scale={0.94} />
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
      <circle cx="180" cy="186" r="98" fill="url(#du-emerald-aura)" opacity="0.5" />
      <path d="M 12 172 Q 180 140 348 172 L 348 300 L 12 300 Z" fill="url(#du-soil-grad)" />
      <path d="M 24 170 Q 180 141 336 170" fill="none" stroke="#39FF14" strokeWidth="1.6" strokeOpacity="0.55" filter="url(#du-neon-glow)" />

      <g filter="url(#du-neon-glow)">
        <motion.path
          d="M 180 198 C 179 220 183 244 178 266 C 177 274 179 282 178 289"
          fill="none"
          stroke="#39FF14"
          strokeWidth="3.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
        {[
          { d: 'M 179 216 C 156 222 138 232 120 248', delay: 0.24, w: 2.2 },
          { d: 'M 181 220 C 204 226 222 238 240 254', delay: 0.28, w: 2.2 },
          { d: 'M 180 244 C 160 252 146 264 134 278', delay: 0.44, w: 1.6 },
          { d: 'M 180 246 C 200 254 214 266 226 280', delay: 0.48, w: 1.6 },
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

      {/* Large glossy chestnut-brown durian seed */}
      <g transform="translate(180, 184) rotate(-8)">
        <motion.g initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.35 }}>
          <ellipse cx="0" cy="0" rx="24" ry="15" fill="url(#du-seed-grad)" stroke="#D97706" strokeWidth="1.2" />
          <path d="M -12 -6 C -4 -9 6 -8 13 -3" fill="none" stroke="#FEF3C7" strokeWidth="1.4" strokeOpacity="0.45" />
        </motion.g>
      </g>

      <motion.path
        d="M 180 168 L 180 84"
        fill="none"
        stroke="#39FF14"
        strokeWidth="3.8"
        strokeLinecap="round"
        filter="url(#du-neon-glow)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.32, duration: 0.72, ease: 'easeOut' }}
      />

      {/* Slender pointed leaves with coppery underside shimmer */}
      <g transform="translate(180, 90)">
        <motion.g
          initial={{ scale: 0, rotate: 24, opacity: 0 }}
          animate={{ scale: 1, rotate: -14, opacity: 1 }}
          transition={{ delay: 0.76, type: 'spring', stiffness: 200, damping: 14 }}
        >
          <path d="M 0 0 C -14 -12 -36 -14 -50 -2 C -34 6 -14 6 0 0 Z" fill="url(#du-leaf-grad)" stroke="#39FF14" strokeWidth="1" />
        </motion.g>
        <motion.g
          initial={{ scale: 0, rotate: -24, opacity: 0 }}
          animate={{ scale: 1, rotate: 14, opacity: 1 }}
          transition={{ delay: 0.82, type: 'spring', stiffness: 200, damping: 14 }}
        >
          <path d="M 0 0 C 14 -12 36 -14 50 -2 C 34 6 14 6 0 0 Z" fill="url(#du-copper-grad)" stroke="#FFB703" strokeWidth="1" />
        </motion.g>
      </g>
    </motion.g>
  );
}

function StageTwoCopperSapling() {
  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 0.22 }}
    >
      <circle cx="180" cy="136" r="105" fill="url(#du-gold-aura)" opacity="0.45" />
      <path d="M 16 258 Q 180 248 344 258 L 344 300 L 16 300 Z" fill="url(#du-soil-grad)" />
      <path d="M 36 257 Q 180 248 324 257" fill="none" stroke="#39FF14" strokeWidth="1.4" strokeOpacity="0.45" />

      {/* Tall straight erect sapling trunk */}
      <motion.path
        d="M 180 256 L 180 72"
        fill="none"
        stroke="url(#du-stem-grad)"
        strokeWidth="5.4"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      />

      {/* Narrow pointed leaves alternating with emerald top and coppery underside */}
      {[
        { y: 200, dir: -1, rot: 14, len: 74, copper: true, delay: 0.34 },
        { y: 188, dir: 1, rot: -14, len: 74, copper: false, delay: 0.4 },
        { y: 158, dir: -1, rot: 10, len: 78, copper: false, delay: 0.48 },
        { y: 148, dir: 1, rot: -10, len: 78, copper: true, delay: 0.54 },
        { y: 118, dir: -1, rot: 4, len: 68, copper: true, delay: 0.62 },
        { y: 110, dir: 1, rot: -4, len: 68, copper: false, delay: 0.68 },
        { y: 84, dir: -1, rot: -12, len: 56, copper: false, delay: 0.74 },
        { y: 84, dir: 1, rot: 12, len: 56, copper: true, delay: 0.78 },
      ].map((lf, idx) => (
        <g key={idx} transform={`translate(180, ${lf.y})`}>
          <motion.g
            initial={{ scale: 0, rotate: lf.dir * -28, opacity: 0 }}
            animate={{ scale: 1, rotate: lf.rot, opacity: 1 }}
            transition={{ delay: lf.delay, type: 'spring', stiffness: 185, damping: 14 }}
          >
            <path
              d={
                lf.dir < 0
                  ? `M 0 0 C -18 -13 -50 -10 -${lf.len} 4 C -50 12 -18 11 0 0 Z`
                  : `M 0 0 C 18 -13 50 -10 ${lf.len} 4 C 50 12 18 11 0 0 Z`
              }
              fill={lf.copper ? 'url(#du-copper-grad)' : 'url(#du-leaf-grad)'}
              stroke={lf.copper ? '#FFB703' : '#39FF14'}
              strokeWidth="1.05"
            />
            <path
              d={lf.dir < 0 ? `M -2 0 L -${lf.len - 4} 3` : `M 2 0 L ${lf.len - 4} 3`}
              fill="none"
              stroke={lf.copper ? '#FDE68A' : '#D9F99D'}
              strokeWidth="0.95"
            />
          </motion.g>
        </g>
      ))}
    </motion.g>
  );
}

function StageThreeButtressedDurianTree() {
  /* Large heavy spiky durians suspended on stout stalks beneath high horizontal branches */
  const durians = [
    { x: -72, y: -62, scale: 0.36, delay: 0.64 },
    { x: -34, y: -68, scale: 0.38, delay: 0.72 },
    { x: 34, y: -66, scale: 0.38, delay: 0.78 },
    { x: 74, y: -60, scale: 0.35, delay: 0.86 },
    { x: 0, y: -96, scale: 0.33, delay: 0.92 },
  ];

  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.22 } }}
      transition={{ duration: 0.25 }}
    >
      <circle cx="180" cy="126" r="120" fill="url(#du-gold-aura)" opacity="0.48" />
      <path d="M 14 266 Q 180 256 346 266 L 346 300 L 14 300 Z" fill="url(#du-soil-grad)" />
      <path d="M 28 265 Q 180 256 332 265" fill="none" stroke="#39FF14" strokeWidth="1.4" strokeOpacity="0.45" />

      {/* Tall straight buttressed trunk with flared rainforest buttress roots & high horizontal limbs */}
      <motion.g
        initial={{ scaleY: 0.3, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        style={{ originX: 0.5, originY: 1 }}
      >
        <path
          d="M 134 266 C 154 252 164 232 168 206 L 170 84 L 190 84 L 192 206 C 196 232 206 252 226 266 L 198 266 C 190 254 185 242 180 232 C 175 242 170 254 162 266 Z"
          fill="url(#du-trunk-grad)"
          stroke="#785A46"
          strokeWidth="1.3"
        />
        {/* High horizontal branches */}
        <path
          d="M 172 132 L 94 128 M 188 132 L 266 128 M 174 102 L 116 98 M 186 102 L 244 98"
          fill="none"
          stroke="#634535"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
      </motion.g>

      {/* High horizontal tiered canopy with coppery underside accents & hanging thorny durians */}
      <g transform="translate(180, 194)">
        <motion.g
          initial={{ scale: 0.48, opacity: 0 }}
          animate={{ scale: 1, opacity: 1, rotate: [-0.9, 0.9, -0.9] }}
          transition={{
            scale: { duration: 0.56, type: 'spring', stiffness: 155, damping: 14 },
            opacity: { duration: 0.35 },
            rotate: { delay: 0.35, duration: 3, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          {/* Tiered high horizontal canopy layers */}
          <ellipse cx="0" cy="-126" rx="76" ry="26" fill="url(#du-canopy-grad)" stroke="#39FF14" strokeWidth="1" strokeOpacity="0.5" />
          <ellipse cx="-66" cy="-94" rx="54" ry="22" fill="url(#du-canopy-grad)" stroke="#39FF14" strokeWidth="1" strokeOpacity="0.45" />
          <ellipse cx="66" cy="-94" rx="54" ry="22" fill="url(#du-canopy-grad)" stroke="#39FF14" strokeWidth="1" strokeOpacity="0.45" />
          {/* Coppery underside leaf shimmer strips along lower edges of horizontal canopy */}
          <path d="M -112 -82 Q -66 -70 -20 -82" fill="none" stroke="#E07A5F" strokeWidth="2.4" strokeLinecap="round" strokeOpacity="0.72" />
          <path d="M 20 -82 Q 66 -70 112 -82" fill="none" stroke="#E07A5F" strokeWidth="2.4" strokeLinecap="round" strokeOpacity="0.72" />
          <path d="M -68 -114 Q 0 -104 68 -114" fill="none" stroke="#E07A5F" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.65" />

          {/* Hanging heavy spiky thorn-covered durians on stout woody stalks */}
          {durians.map((d, idx) => (
            <g key={idx} transform={`translate(${d.x}, ${d.y})`}>
              <motion.g
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1, rotate: [-2.2, 2.2, -2.2] }}
                transition={{
                  scale: { delay: d.delay, type: 'spring', stiffness: 225, damping: 13 },
                  opacity: { delay: d.delay, duration: 0.2 },
                  rotate: { delay: d.delay + 0.2, duration: 2.5, repeat: Infinity, ease: 'easeInOut' },
                }}
                filter="url(#du-gold-glow)"
              >
                <line x1="0" y1="-22" x2="0" y2="-11" stroke="#854D0E" strokeWidth="3.2" strokeLinecap="round" />
                <SpikyDurian scale={d.scale} />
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
        fill="url(#du-crest-aura)"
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
            filter="url(#du-neon-glow)"
          />
          {[0, 90, 180, 270].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <circle cx="0" cy="-102" r="2.6" fill="#EAB308" />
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
          <circle cx="0" cy="0" r="86" fill="#070B0F" stroke="#39FF14" strokeWidth="2.4" filter="url(#du-neon-glow)" />
          <circle cx="0" cy="0" r="77" fill="none" stroke="#EAB308" strokeWidth="0.95" strokeOpacity="0.38" />

          {/* Slender pointed durian leaf with emerald + coppery underside duo */}
          <motion.g
            initial={{ scale: 0, rotate: -18, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 185, damping: 14 }}
          >
            <path
              d="M 2 -40 C -16 -56 -44 -54 -62 -36 C -40 -28 -16 -30 2 -40 Z"
              fill="url(#du-leaf-grad)"
              stroke="#39FF14"
              strokeWidth="1.25"
              filter="url(#du-neon-glow)"
            />
            <path
              d="M 4 -44 C 20 -58 44 -54 58 -38 C 38 -32 18 -34 4 -44 Z"
              fill="url(#du-copper-grad)"
              stroke="#FFB703"
              strokeWidth="1.05"
            />
          </motion.g>

          {/* Heavily spiked durian emblem */}
          <g transform="translate(0, 12)">
            <motion.g
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.24, opacity: 1 }}
              transition={{ delay: 0.14, type: 'spring', stiffness: 165, damping: 15 }}
              filter="url(#du-gold-glow)"
            >
              <line x1="0" y1="-44" x2="0" y2="-33" stroke="#EAB308" strokeWidth="3.2" strokeLinecap="round" />
              <SpikyDurian scale={1} fill="url(#du-crest-fruit-fill)" stroke="#EAB308" />
            </motion.g>
          </g>
        </motion.g>
      </g>
    </motion.g>
  );
}

export default function DurianLifecycleAnim({ onSequenceComplete }) {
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
      aria-label="Durian 5-stage botanical life-cycle animation"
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
                : 'animate-pulse bg-[#EAB308] shadow-[0_0_10px_#EAB308]'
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
            <filter id="du-neon-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.1" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="du-gold-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <radialGradient id="du-fruit-grad" cx="35%" cy="30%" r="72%">
              <stop offset="0%" stopColor="#FACC15" />
              <stop offset="50%" stopColor="#84A91C" />
              <stop offset="100%" stopColor="#3F4D12" />
            </radialGradient>
            <radialGradient id="du-crest-fruit-fill" cx="35%" cy="30%" r="72%">
              <stop offset="0%" stopColor="#EAB308" stopOpacity="0.6" />
              <stop offset="58%" stopColor="#365314" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#0D1117" stopOpacity="0.96" />
            </radialGradient>
            <linearGradient id="du-leaf-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#39FF14" />
              <stop offset="55%" stopColor="#15803D" />
              <stop offset="100%" stopColor="#064E3B" />
            </linearGradient>
            <linearGradient id="du-copper-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="55%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#7C2D12" />
            </linearGradient>
            <linearGradient id="du-stem-grad" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#5C4033" />
              <stop offset="55%" stopColor="#4D7C0F" />
              <stop offset="100%" stopColor="#39FF14" />
            </linearGradient>
            <linearGradient id="du-trunk-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3E2C22" />
              <stop offset="50%" stopColor="#6D503E" />
              <stop offset="100%" stopColor="#2A1C15" />
            </linearGradient>
            <linearGradient id="du-seed-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B45309" />
              <stop offset="60%" stopColor="#78350F" />
              <stop offset="100%" stopColor="#451A03" />
            </linearGradient>
            <linearGradient id="du-soil-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#171C23" />
              <stop offset="40%" stopColor="#0B0E13" />
              <stop offset="100%" stopColor="#050505" />
            </linearGradient>
            <radialGradient id="du-canopy-grad" cx="45%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#22C55E" />
              <stop offset="55%" stopColor="#15803D" />
              <stop offset="100%" stopColor="#064E3B" />
            </radialGradient>
            <radialGradient id="du-gold-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#EAB308" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="du-emerald-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#39FF14" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="du-crest-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#EAB308" stopOpacity="0.22" />
              <stop offset="55%" stopColor="#39FF14" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>
          </defs>

          <AnimatePresence mode="wait">
            {stage === 0 && <StageZeroDrop key={`s0-${runId}`} />}
            {stage === 1 && <StageOneGermination key={`s1-${runId}`} />}
            {stage === 2 && <StageTwoCopperSapling key={`s2-${runId}`} />}
            {stage === 3 && <StageThreeButtressedDurianTree key={`s3-${runId}`} />}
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
                      className="h-full rounded-full bg-gradient-to-r from-[#39FF14] to-[#EAB308]"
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


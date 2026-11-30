import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, ShieldCheck } from 'lucide-react';

const STAGES = [
  { id: 0, code: '01', label: '01 · Spiky Fruit Drop', shortLabel: 'Fruit Drop', duration: 1300 },
  { id: 1, code: '02', label: '02 · Seed Germination', shortLabel: 'Germination', duration: 1400 },
  { id: 2, code: '03', label: '03 · Lobed Juvenile Sapling', shortLabel: 'Lobed Sapling', duration: 1400 },
  { id: 3, code: '04', label: '04 · Cauliflorous Trunk', shortLabel: 'Trunk Fruits', duration: 1500 },
  { id: 4, code: '05', label: '05 · Vietnam Jack Crest', shortLabel: 'Crest', duration: null },
];

/* Reusable spiky oval jackfruit silhouette centered around (0, 0) */
function SpikyJackfruit({ scale = 1, fill = 'url(#vj-jack-grad)', stroke = '#39FF14', hexOverlay = true }) {
  const spikes = [];
  for (let i = 0; i < 16; i += 1) {
    const angle = (i / 16) * Math.PI * 2;
    const rx = 25;
    const ry = 35;
    const x1 = Math.cos(angle) * (rx - 1);
    const y1 = Math.sin(angle) * (ry - 1);
    const x2 = Math.cos(angle) * (rx + 4.5);
    const y2 = Math.sin(angle) * (ry + 4.5);
    spikes.push({ x1, y1, x2, y2 });
  }

  return (
    <g transform={`scale(${scale})`}>
      <ellipse cx="0" cy="0" rx="25" ry="35" fill={fill} stroke={stroke} strokeWidth="1.4" />
      {spikes.map((s, idx) => (
        <line
          key={idx}
          x1={s.x1}
          y1={s.y1}
          x2={s.x2}
          y2={s.y2}
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      ))}
      {hexOverlay && (
        <g stroke="#39FF14" strokeOpacity="0.45" strokeWidth="0.9" fill="none">
          <path d="M -14 -16 L -7 -21 L 0 -16 L 7 -21 L 14 -16" />
          <path d="M -18 -4 L -10 -9 L -2 -4 L 6 -9 L 14 -4 L 20 -8" />
          <path d="M -18 8 L -10 3 L -2 8 L 6 3 L 14 8 L 20 4" />
          <path d="M -14 20 L -6 15 L 2 20 L 10 15 L 15 19" />
          <circle cx="-8" cy="-12" r="1.2" fill="#FFB703" />
          <circle cx="6" cy="-12" r="1.2" fill="#FFB703" />
          <circle cx="-10" cy="0" r="1.2" fill="#FFB703" />
          <circle cx="4" cy="0" r="1.2" fill="#FFB703" />
          <circle cx="-6" cy="12" r="1.2" fill="#FFB703" />
          <circle cx="8" cy="12" r="1.2" fill="#FFB703" />
        </g>
      )}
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
      <circle cx="180" cy="144" r="98" fill="url(#vj-emerald-aura)" opacity="0.52" />

      {/* Thick overhead trunk limb */}
      <motion.g
        initial={{ rotate: 1.8 }}
        animate={{ rotate: [1.8, 1.8, -2, 0] }}
        transition={{ duration: 0.72, times: [0, 0.2, 0.55, 1], ease: 'easeOut' }}
        style={{ originX: 0, originY: 0.5 }}
      >
        <path
          d="M 76 26 Q 138 40 198 44"
          fill="none"
          stroke="#5C4033"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <line x1="180" y1="43" x2="180" y2="54" stroke="#65A30D" strokeWidth="3.5" strokeLinecap="round" />
        <path
          d="M 134 35 C 122 16 100 14 90 27 C 106 38 122 40 134 35 Z"
          fill="url(#vj-leaf-grad)"
          stroke="#39FF14"
          strokeWidth="0.9"
        />
      </motion.g>

      {/* Dark soil horizon */}
      <path d="M 16 246 Q 180 234 344 246 L 344 300 L 16 300 Z" fill="url(#vj-soil-grad)" />
      <path
        d="M 28 245 Q 180 234 332 245"
        fill="none"
        stroke="#39FF14"
        strokeWidth="1.5"
        strokeOpacity="0.48"
        filter="url(#vj-neon-glow)"
      />

      {/* Ground shadow & heavy impact ripples */}
      <motion.ellipse
        cx="180"
        cy="243"
        rx="38"
        ry="7.5"
        fill="#000000"
        initial={{ scale: 0.25, opacity: 0.12 }}
        animate={{ scale: 1, opacity: 0.78 }}
        transition={{ delay: 0.16, type: 'spring', stiffness: 185, damping: 14 }}
      />
      <motion.ellipse
        cx="180"
        cy="242"
        rx="32"
        ry="7"
        fill="none"
        stroke="#39FF14"
        strokeWidth="1.7"
        initial={{ scale: 0.3, opacity: 0 }}
        animate={{ scale: [0.3, 1.95, 2.35], opacity: [0, 0.8, 0] }}
        transition={{ delay: 0.44, duration: 0.65, ease: 'easeOut' }}
      />
      <motion.ellipse
        cx="180"
        cy="242"
        rx="24"
        ry="5.5"
        fill="none"
        stroke="#FFB703"
        strokeWidth="1.3"
        initial={{ scale: 0.2, opacity: 0 }}
        animate={{ scale: [0.2, 1.5, 1.9], opacity: [0, 0.7, 0] }}
        transition={{ delay: 0.5, duration: 0.6, ease: 'easeOut' }}
      />

      {/* Falling spiky jackfruit */}
      <g transform="translate(180, 0)">
        <motion.g
          initial={{ y: 84, rotate: -4, scale: 0.96 }}
          animate={{ y: 204, rotate: 9, scale: 1 }}
          transition={{ delay: 0.14, type: 'spring', stiffness: 195, damping: 13, mass: 1.3 }}
          filter="url(#vj-neon-glow)"
        >
          <line x1="0" y1="-44" x2="0" y2="-35" stroke="#84CC16" strokeWidth="3.5" strokeLinecap="round" />
          <SpikyJackfruit scale={0.95} />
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
      <circle cx="180" cy="186" r="98" fill="url(#vj-emerald-aura)" opacity="0.5" />
      <path d="M 12 172 Q 180 140 348 172 L 348 300 L 12 300 Z" fill="url(#vj-soil-grad)" />
      <path
        d="M 24 170 Q 180 141 336 170"
        fill="none"
        stroke="#39FF14"
        strokeWidth="1.6"
        strokeOpacity="0.55"
        filter="url(#vj-neon-glow)"
      />

      {/* Neon-lime branching taproot */}
      <g filter="url(#vj-neon-glow)">
        <motion.path
          d="M 180 198 C 178 220 184 242 178 265 C 176 274 179 282 178 289"
          fill="none"
          stroke="#39FF14"
          strokeWidth="3.4"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
        {[
          { d: 'M 179 216 C 158 222 140 232 122 248', delay: 0.24, w: 2.1 },
          { d: 'M 181 220 C 202 226 222 238 238 254', delay: 0.28, w: 2.1 },
          { d: 'M 180 242 C 160 250 146 264 134 278', delay: 0.44, w: 1.6 },
          { d: 'M 180 244 C 200 254 216 266 228 280', delay: 0.48, w: 1.6 },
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

      {/* Smooth pale-brown oval jackfruit seed */}
      <g transform="translate(180, 185) rotate(-10)">
        <motion.g
          initial={{ scale: 0.86, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.35 }}
        >
          <ellipse cx="0" cy="0" rx="22" ry="15" fill="url(#vj-seed-grad)" stroke="#E6CCB2" strokeWidth="1.3" />
          <path d="M -12 -6 C -4 -9 6 -8 13 -3" fill="none" stroke="#FFFBEB" strokeWidth="1.2" strokeOpacity="0.45" />
          <path d="M 0 -15 Q 2 -8 0 -2" fill="none" stroke="#39FF14" strokeWidth="1.5" />
        </motion.g>
      </g>

      {/* Emerging shoot */}
      <motion.path
        d="M 180 168 C 179 144 184 118 180 86"
        fill="none"
        stroke="#39FF14"
        strokeWidth="3.8"
        strokeLinecap="round"
        filter="url(#vj-neon-glow)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.32, duration: 0.72, ease: 'easeOut' }}
      />

      <g transform="translate(180, 90)">
        <motion.g
          initial={{ scale: 0, rotate: 22, opacity: 0 }}
          animate={{ scale: 1, rotate: -14, opacity: 1 }}
          transition={{ delay: 0.78, type: 'spring', stiffness: 200, damping: 14 }}
        >
          <path d="M 0 0 C -14 -16 -34 -22 -42 -8 C -28 3 -12 5 0 0 Z" fill="url(#vj-leaf-grad)" stroke="#39FF14" strokeWidth="1" />
        </motion.g>
        <motion.g
          initial={{ scale: 0, rotate: -22, opacity: 0 }}
          animate={{ scale: 1, rotate: 14, opacity: 1 }}
          transition={{ delay: 0.84, type: 'spring', stiffness: 200, damping: 14 }}
        >
          <path d="M 0 0 C 14 -16 34 -22 42 -8 C 28 3 12 5 0 0 Z" fill="url(#vj-leaf-grad)" stroke="#39FF14" strokeWidth="1" />
        </motion.g>
      </g>
    </motion.g>
  );
}

function StageTwoLobedSapling() {
  /* Distinctively lobed juvenile jackfruit leaves */
  const lobedLeafLeft =
    'M 0 0 C -12 -10 -24 -28 -44 -26 C -36 -14 -40 -6 -58 -6 C -48 4 -44 12 -52 22 C -32 22 -14 14 0 0 Z';
  const lobedLeafRight =
    'M 0 0 C 12 -10 24 -28 44 -26 C 36 -14 40 -6 58 -6 C 48 4 44 12 52 22 C 32 22 14 14 0 0 Z';

  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 0.22 }}
    >
      <circle cx="180" cy="138" r="105" fill="url(#vj-emerald-aura)" opacity="0.48" />
      <path d="M 16 258 Q 180 248 344 258 L 344 300 L 16 300 Z" fill="url(#vj-soil-grad)" />
      <path d="M 36 257 Q 180 248 324 257" fill="none" stroke="#39FF14" strokeWidth="1.4" strokeOpacity="0.45" />

      {/* Sturdy young jackfruit stem */}
      <motion.path
        d="M 180 256 C 179 210 182 150 180 78"
        fill="none"
        stroke="url(#vj-stem-grad)"
        strokeWidth="6"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.56, ease: 'easeOut' }}
      />

      {/* Lobed juvenile leaves alternating along stem */}
      {[
        { y: 190, dir: -1, rot: -10, scale: 1.05, delay: 0.34 },
        { y: 176, dir: 1, rot: 10, scale: 1.05, delay: 0.42 },
        { y: 138, dir: -1, rot: -18, scale: 1.12, delay: 0.52 },
        { y: 126, dir: 1, rot: 18, scale: 1.12, delay: 0.6 },
      ].map((leaf, idx) => (
        <g key={idx} transform={`translate(180, ${leaf.y})`}>
          <motion.g
            initial={{ scale: 0, rotate: leaf.dir * -28, opacity: 0 }}
            animate={{ scale: leaf.scale, rotate: leaf.rot, opacity: 1 }}
            transition={{ delay: leaf.delay, type: 'spring', stiffness: 170, damping: 14 }}
          >
            <path
              d={leaf.dir < 0 ? lobedLeafLeft : lobedLeafRight}
              fill="url(#vj-leaf-grad)"
              stroke="#39FF14"
              strokeWidth="1.15"
            />
            <path
              d={leaf.dir < 0 ? 'M -2 0 Q -26 -2 -52 -5' : 'M 2 0 Q 26 -2 52 -5'}
              fill="none"
              stroke="#D9F99D"
              strokeWidth="1.1"
              strokeOpacity="0.85"
            />
          </motion.g>
        </g>
      ))}

      {/* Crown lobed terminal sprout */}
      <g transform="translate(180, 82)">
        <motion.g
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1, rotate: [-2, 2, -2] }}
          transition={{
            scale: { delay: 0.72, type: 'spring', stiffness: 180, damping: 13 },
            opacity: { delay: 0.72, duration: 0.25 },
            rotate: { delay: 0.9, duration: 2.3, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          <path
            d="M 0 0 C -14 -14 -24 -34 -18 -50 C -8 -40 -4 -46 0 -58 C 4 -46 8 -40 18 -50 C 24 -34 14 -14 0 0 Z"
            fill="url(#vj-leaf-grad)"
            stroke="#39FF14"
            strokeWidth="1.2"
            filter="url(#vj-neon-glow)"
          />
          <line x1="0" y1="-2" x2="0" y2="-52" stroke="#D9F99D" strokeWidth="1.1" />
        </motion.g>
      </g>
    </motion.g>
  );
}

function StageThreeCauliflorousTree() {
  /* Large spiky jackfruits hanging directly off main woody trunk and lower scaffold limbs */
  const trunkFruits = [
    { x: 158, y: 204, scale: 0.44, delay: 0.58, rot: 8 },
    { x: 202, y: 196, scale: 0.48, delay: 0.68, rot: -6 },
    { x: 178, y: 226, scale: 0.42, delay: 0.78, rot: 4 },
    { x: 132, y: 162, scale: 0.38, delay: 0.86, rot: 10 },
    { x: 226, y: 160, scale: 0.4, delay: 0.94, rot: -9 },
  ];

  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.22 } }}
      transition={{ duration: 0.25 }}
    >
      <circle cx="180" cy="130" r="118" fill="url(#vj-emerald-aura)" opacity="0.52" />
      <path d="M 14 266 Q 180 256 346 266 L 346 300 L 14 300 Z" fill="url(#vj-soil-grad)" />
      <path d="M 28 265 Q 180 256 332 265" fill="none" stroke="#39FF14" strokeWidth="1.4" strokeOpacity="0.45" />

      {/* Thick woody trunk & lower scaffold limbs */}
      <motion.g
        initial={{ scaleY: 0.3, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        style={{ originX: 0.5, originY: 1 }}
      >
        <path
          d="M 144 266 C 160 244 164 206 164 156 L 122 142 L 128 132 L 165 142 L 175 126 L 185 126 L 196 142 L 234 130 L 238 140 L 196 156 C 196 206 200 244 216 266 Z"
          fill="url(#vj-trunk-grad)"
          stroke="#6B4C3B"
          strokeWidth="1.4"
        />
        <path
          d="M 173 254 Q 175 208 174 158 M 187 254 Q 185 208 187 158"
          fill="none"
          stroke="#2A1C15"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </motion.g>

      {/* Swaying dense evergreen canopy */}
      <g transform="translate(180, 146)">
        <motion.g
          initial={{ scale: 0.45, opacity: 0 }}
          animate={{ scale: 1, opacity: 1, rotate: [-1.1, 1.1, -1.1] }}
          transition={{
            scale: { duration: 0.55, type: 'spring', stiffness: 155, damping: 14 },
            opacity: { duration: 0.35 },
            rotate: { delay: 0.35, duration: 2.9, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          <path
            d="M -102 -12 C -112 -64 -68 -102 0 -104 C 68 -102 112 -64 102 -12 C 94 12 58 18 0 16 C -58 18 -94 12 -102 -12 Z"
            fill="#064E3B"
            stroke="#39FF14"
            strokeWidth="1.2"
            strokeOpacity="0.45"
          />
          <ellipse cx="-52" cy="-34" rx="48" ry="36" fill="url(#vj-canopy-grad)" opacity="0.92" />
          <ellipse cx="52" cy="-34" rx="48" ry="36" fill="url(#vj-canopy-grad)" opacity="0.92" />
          <ellipse cx="0" cy="-60" rx="62" ry="42" fill="url(#vj-canopy-grad)" />
          <path
            d="M -88 -42 C -68 -88 -30 -102 0 -102 C 32 -102 70 -86 88 -42"
            fill="none"
            stroke="#39FF14"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeOpacity="0.65"
            filter="url(#vj-neon-glow)"
          />
        </motion.g>
      </g>

      {/* Cauliflorous spiky green jackfruits hanging directly off the trunk & lower limbs */}
      {trunkFruits.map((f, idx) => (
        <g key={idx} transform={`translate(${f.x}, ${f.y})`}>
          <motion.g
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1, rotate: [f.rot - 2, f.rot + 2, f.rot - 2] }}
            transition={{
              scale: { delay: f.delay, type: 'spring', stiffness: 210, damping: 13 },
              opacity: { delay: f.delay, duration: 0.22 },
              rotate: { delay: f.delay + 0.2, duration: 2.5, repeat: Infinity, ease: 'easeInOut' },
            }}
          >
            <line x1="0" y1="-24" x2="0" y2="-13" stroke="#84CC16" strokeWidth="2.8" strokeLinecap="round" />
            <SpikyJackfruit scale={f.scale} />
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
        fill="url(#vj-crest-aura)"
        animate={{ scale: [0.96, 1.05, 0.96], opacity: [0.65, 0.92, 0.65] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: 0.5, originY: 0.5 }}
      />

      {/* Rotating dashed outer neon ring */}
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
            filter="url(#vj-neon-glow)"
          />
          {[0, 90, 180, 270].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <circle cx="0" cy="-102" r="2.6" fill="#FFB703" />
            </g>
          ))}
        </motion.g>
      </g>

      {/* Main circular neon crest medallion */}
      <g transform="translate(180, 144)">
        <motion.g
          initial={{ scale: 0.72, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 170, damping: 16 }}
        >
          <circle cx="0" cy="0" r="86" fill="#070B0F" stroke="#39FF14" strokeWidth="2.4" filter="url(#vj-neon-glow)" />
          <circle cx="0" cy="0" r="77" fill="none" stroke="#FFB703" strokeWidth="0.95" strokeOpacity="0.34" />

          {/* Glossy elliptic jackfruit leaf curving across top */}
          <motion.g
            initial={{ scale: 0, rotate: -18, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 185, damping: 14 }}
          >
            <path
              d="M 4 -42 C -14 -64 -44 -60 -56 -38 C -36 -26 -12 -28 4 -42 Z"
              fill="url(#vj-leaf-grad)"
              stroke="#39FF14"
              strokeWidth="1.35"
              filter="url(#vj-neon-glow)"
            />
            <path d="M 2 -42 Q -25 -46 -50 -39" fill="none" stroke="#D9F99D" strokeWidth="1.1" />
          </motion.g>

          {/* Spiky hexagonal-textured jackfruit emblem */}
          <g transform="translate(4, 10)">
            <motion.g
              initial={{ scale: 0.75, opacity: 0 }}
              animate={{ scale: 1.24, opacity: 1 }}
              transition={{ delay: 0.14, type: 'spring', stiffness: 165, damping: 15 }}
              filter="url(#vj-neon-glow)"
            >
              <line x1="-2" y1="-44" x2="-2" y2="-35" stroke="#39FF14" strokeWidth="2.8" strokeLinecap="round" />
              <SpikyJackfruit scale={1} fill="url(#vj-crest-jack-fill)" stroke="#39FF14" hexOverlay />
            </motion.g>
          </g>
        </motion.g>
      </g>
    </motion.g>
  );
}

export default function VietnamJackLifecycleAnim({ onSequenceComplete }) {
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
      aria-label="Vietnam Early Jack 5-stage botanical life-cycle animation"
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
            <filter id="vj-neon-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.1" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="vj-jack-grad" x1="15%" y1="5%" x2="85%" y2="95%">
              <stop offset="0%" stopColor="#A3E635" />
              <stop offset="48%" stopColor="#4D7C0F" />
              <stop offset="100%" stopColor="#1A2E05" />
            </linearGradient>
            <linearGradient id="vj-crest-jack-fill" x1="15%" y1="0%" x2="85%" y2="100%">
              <stop offset="0%" stopColor="#39FF14" stopOpacity="0.28" />
              <stop offset="55%" stopColor="#0D1117" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#FFB703" stopOpacity="0.24" />
            </linearGradient>
            <linearGradient id="vj-leaf-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#39FF14" />
              <stop offset="55%" stopColor="#15803D" />
              <stop offset="100%" stopColor="#064E3B" />
            </linearGradient>
            <linearGradient id="vj-stem-grad" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#5C4033" />
              <stop offset="55%" stopColor="#3F6212" />
              <stop offset="100%" stopColor="#39FF14" />
            </linearGradient>
            <linearGradient id="vj-trunk-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3B271D" />
              <stop offset="50%" stopColor="#634535" />
              <stop offset="100%" stopColor="#2A1C15" />
            </linearGradient>
            <linearGradient id="vj-seed-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E6CCB2" />
              <stop offset="65%" stopColor="#B08968" />
              <stop offset="100%" stopColor="#6F4E37" />
            </linearGradient>
            <linearGradient id="vj-soil-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#171C23" />
              <stop offset="40%" stopColor="#0B0E13" />
              <stop offset="100%" stopColor="#050505" />
            </linearGradient>
            <radialGradient id="vj-canopy-grad" cx="45%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#22C55E" />
              <stop offset="55%" stopColor="#15803D" />
              <stop offset="100%" stopColor="#064E3B" />
            </radialGradient>
            <radialGradient id="vj-emerald-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#39FF14" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="vj-crest-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#39FF14" stopOpacity="0.24" />
              <stop offset="55%" stopColor="#FFB703" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>
          </defs>

          <AnimatePresence mode="wait">
            {stage === 0 && <StageZeroDrop key={`s0-${runId}`} />}
            {stage === 1 && <StageOneGermination key={`s1-${runId}`} />}
            {stage === 2 && <StageTwoLobedSapling key={`s2-${runId}`} />}
            {stage === 3 && <StageThreeCauliflorousTree key={`s3-${runId}`} />}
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


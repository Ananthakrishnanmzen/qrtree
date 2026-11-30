import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, ShieldCheck } from 'lucide-react';

const STAGES = [
  {
    id: 0,
    code: '01',
    label: '01 · Ripe Fruit Drop',
    shortLabel: 'Fruit Drop',
    duration: 1300,
  },
  {
    id: 1,
    code: '02',
    label: '02 · Seed Germination',
    shortLabel: 'Germination',
    duration: 1400,
  },
  {
    id: 2,
    code: '03',
    label: '03 · Sapling & Bronze Flush',
    shortLabel: 'Bronze Flush',
    duration: 1400,
  },
  {
    id: 3,
    code: '04',
    label: '04 · Panicle Bloom & Canopy',
    shortLabel: 'Bloom & Canopy',
    duration: 1500,
  },
  {
    id: 4,
    code: '05',
    label: '05 · Kalluketty Crest',
    shortLabel: 'Crest',
    duration: null,
  },
];

/* Reusable stylized Kalluketty mango silhouette centered around (0, 0) */
const MANGO_PATH =
  'M 0 -30 C 19 -28 29 -11 26 9 C 23 26 9 35 -3 34 C -15 33 -25 23 -25 8 C -25 -9 -17 -31 0 -30 Z';

function StageZeroFruitDrop() {
  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 0.2 }}
    >
      {/* Subtle overhead ambient glow */}
      <circle cx="180" cy="140" r="95" fill="url(#km-amber-aura)" opacity="0.55" />

      {/* Overhead twig & leaves flexing lightly on detachment */}
      <motion.g
        initial={{ rotate: 2 }}
        animate={{ rotate: [2, 2, -2.5, 0] }}
        transition={{ duration: 0.75, times: [0, 0.2, 0.55, 1], ease: 'easeOut' }}
        style={{ originX: 0, originY: 0.5 }}
      >
        <path
          d="M 88 22 Q 145 36 188 42"
          fill="none"
          stroke="#4B3B2B"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M 181 41 L 181 51"
          fill="none"
          stroke="#65A30D"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Twig lanceolate leaves */}
        <path
          d="M 136 33 C 122 18 102 18 92 29 C 107 37 125 38 136 33 Z"
          fill="url(#km-leaf-grad)"
          stroke="#39FF14"
          strokeWidth="0.8"
          strokeOpacity="0.65"
        />
        <path
          d="M 164 38 C 174 20 198 16 214 25 C 199 37 179 42 164 38 Z"
          fill="url(#km-leaf-grad)"
          stroke="#39FF14"
          strokeWidth="0.8"
          strokeOpacity="0.65"
        />
      </motion.g>

      {/* Dark soil horizon */}
      <path
        d="M 16 244 Q 180 232 344 244 L 344 300 L 16 300 Z"
        fill="url(#km-soil-grad)"
      />
      <path
        d="M 28 243 Q 180 232 332 243"
        fill="none"
        stroke="#39FF14"
        strokeWidth="1.5"
        strokeOpacity="0.45"
        filter="url(#km-neon-glow)"
      />

      {/* Impact ground shadow */}
      <motion.ellipse
        cx="180"
        cy="241"
        rx="34"
        ry="7"
        fill="#000000"
        initial={{ scale: 0.25, opacity: 0.12 }}
        animate={{ scale: 1, opacity: 0.72 }}
        transition={{ delay: 0.16, type: 'spring', stiffness: 190, damping: 14 }}
      />

      {/* Neon landing impact ripples */}
      <motion.ellipse
        cx="180"
        cy="240"
        rx="28"
        ry="6"
        fill="none"
        stroke="#FFB703"
        strokeWidth="1.6"
        initial={{ scale: 0.3, opacity: 0 }}
        animate={{ scale: [0.3, 1.9, 2.3], opacity: [0, 0.75, 0] }}
        transition={{ delay: 0.44, duration: 0.65, ease: 'easeOut' }}
      />
      <motion.ellipse
        cx="180"
        cy="240"
        rx="22"
        ry="5"
        fill="none"
        stroke="#39FF14"
        strokeWidth="1.2"
        initial={{ scale: 0.2, opacity: 0 }}
        animate={{ scale: [0.2, 1.45, 1.85], opacity: [0, 0.65, 0] }}
        transition={{ delay: 0.5, duration: 0.62, ease: 'easeOut' }}
      />

      {/* Soil micro-particles scattering on impact */}
      {[
        { x: -34, y: -18, r: 2.2, color: '#FFB703' },
        { x: -20, y: -26, r: 1.8, color: '#39FF14' },
        { x: 24, y: -24, r: 2.0, color: '#FFB703' },
        { x: 38, y: -15, r: 1.7, color: '#39FF14' },
      ].map((p, idx) => (
        <motion.circle
          key={idx}
          cx="180"
          cy="236"
          r={p.r}
          fill={p.color}
          initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
          animate={{
            x: [0, p.x * 0.7, p.x],
            y: [0, p.y, p.y * 0.35],
            opacity: [0, 0.95, 0],
            scale: [0, 1.15, 0.4],
          }}
          transition={{ delay: 0.46 + idx * 0.03, duration: 0.58, ease: 'easeOut' }}
        />
      ))}

      {/* Falling golden-amber Kalluketty mango with spring bounce */}
      <g transform="translate(180, 0)">
        <motion.g
          initial={{ y: 74, rotate: -7, scale: 0.96 }}
          animate={{ y: 208, rotate: 18, scale: 1 }}
          transition={{
            delay: 0.14,
            type: 'spring',
            stiffness: 205,
            damping: 12,
            mass: 1.15,
          }}
        >
          {/* Short pedicel stem */}
          <path
            d="M 0 -30 Q 2 -36 5 -39"
            fill="none"
            stroke="#65A30D"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Mango body */}
          <path
            d={MANGO_PATH}
            fill="url(#km-mango-grad)"
            stroke="#FFB703"
            strokeWidth="1.2"
            filter="url(#km-amber-glow)"
          />
          {/* Subtle warm reddish-bronze blush */}
          <path
            d="M -2 -26 C 14 -24 23 -11 21 5 C 14 -4 5 -13 -2 -26 Z"
            fill="#E07A5F"
            opacity="0.45"
          />
          {/* Specular highlight */}
          <path
            d="M -13 -16 C -17 -5 -16 9 -10 18"
            fill="none"
            stroke="#FFFBEB"
            strokeWidth="2.8"
            strokeLinecap="round"
            opacity="0.52"
          />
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
      {/* Underground aura */}
      <circle cx="180" cy="186" r="98" fill="url(#km-emerald-aura)" opacity="0.5" />

      {/* Soil mound cross-section */}
      <path
        d="M 12 172 Q 180 140 348 172 L 348 300 L 12 300 Z"
        fill="url(#km-soil-grad)"
      />
      <path
        d="M 24 170 Q 180 141 336 170"
        fill="none"
        stroke="#39FF14"
        strokeWidth="1.6"
        strokeOpacity="0.55"
        filter="url(#km-neon-glow)"
      />

      {/* Animated neon-lime roots growing downward */}
      <g filter="url(#km-neon-glow)">
        {/* Primary taproot */}
        <motion.path
          d="M 180 198 C 179 218 183 238 178 260 C 176 270 179 280 177 288"
          fill="none"
          stroke="#39FF14"
          strokeWidth="3.2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
        {/* Left & right lateral roots */}
        {[
          { d: 'M 179 214 C 160 220 143 228 124 244', delay: 0.24, width: 2.1 },
          { d: 'M 181 220 C 202 225 220 236 238 251', delay: 0.28, width: 2.1 },
          { d: 'M 180 238 C 162 246 146 259 134 275', delay: 0.42, width: 1.7 },
          { d: 'M 180 242 C 198 250 214 263 226 279', delay: 0.46, width: 1.7 },
          { d: 'M 152 226 C 145 236 141 245 137 254', delay: 0.56, width: 1.2 },
          { d: 'M 212 234 C 219 245 223 254 227 264', delay: 0.6, width: 1.2 },
        ].map((root, i) => (
          <motion.path
            key={i}
            d={root.d}
            fill="none"
            stroke="#39FF14"
            strokeWidth={root.width}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.92 }}
            transition={{ delay: root.delay, duration: 0.62, ease: 'easeOut' }}
          />
        ))}
      </g>

      {/* Fibrous mango seed husk (stone) nestled in soil mound */}
      <g transform="translate(180, 184) rotate(-8)">
        <motion.g
          initial={{ scale: 0.88, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          <path
            d="M -29 0 C -29 -15 -14 -21 4 -19 C 22 -17 31 -8 29 4 C 27 15 12 20 -6 19 C -21 18 -29 11 -29 0 Z"
            fill="url(#km-husk-grad)"
            stroke="#D4A373"
            strokeWidth="1.4"
          />
          {/* Fibrous husk longitudinal strands */}
          <path
            d="M -20 -6 C -6 -11 10 -10 22 -4"
            fill="none"
            stroke="#F3DEC2"
            strokeWidth="1"
            strokeOpacity="0.65"
          />
          <path
            d="M -22 1 C -5 -3 11 -2 23 3"
            fill="none"
            stroke="#F3DEC2"
            strokeWidth="1.1"
            strokeOpacity="0.7"
          />
          <path
            d="M -18 8 C -3 5 10 6 20 10"
            fill="none"
            stroke="#F3DEC2"
            strokeWidth="1"
            strokeOpacity="0.6"
          />
          {/* Germination split crack */}
          <path
            d="M -3 -18 Q 2 -11 0 -4"
            fill="none"
            stroke="#39FF14"
            strokeWidth="1.4"
            strokeOpacity="0.8"
          />
        </motion.g>
      </g>

      {/* Emerging green plumule shoot growing upward */}
      <motion.path
        d="M 180 166 C 178 144 185 119 180 86"
        fill="none"
        stroke="#39FF14"
        strokeWidth="3.6"
        strokeLinecap="round"
        filter="url(#km-neon-glow)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.32, duration: 0.72, ease: 'easeOut' }}
      />

      {/* Young unfolding shoot leaves at apex */}
      <g transform="translate(180, 90)">
        <motion.g
          initial={{ scale: 0, rotate: 24, opacity: 0 }}
          animate={{ scale: 1, rotate: -14, opacity: 1 }}
          transition={{ delay: 0.78, type: 'spring', stiffness: 210, damping: 14 }}
        >
          <path
            d="M 0 0 C -12 -18 -34 -24 -44 -12 C -32 0 -14 5 0 0 Z"
            fill="url(#km-leaf-grad)"
            stroke="#39FF14"
            strokeWidth="1"
          />
          <path
            d="M -2 -1 Q -20 -11 -39 -12"
            fill="none"
            stroke="#39FF14"
            strokeWidth="1"
          />
        </motion.g>
        <motion.g
          initial={{ scale: 0, rotate: -24, opacity: 0 }}
          animate={{ scale: 1, rotate: 14, opacity: 1 }}
          transition={{ delay: 0.84, type: 'spring', stiffness: 210, damping: 14 }}
        >
          <path
            d="M 0 0 C 12 -18 34 -24 44 -12 C 32 0 14 5 0 0 Z"
            fill="url(#km-bronze-grad)"
            stroke="#FFB703"
            strokeWidth="0.9"
            strokeOpacity="0.75"
          />
          <path
            d="M 2 -1 Q 20 -11 39 -12"
            fill="none"
            stroke="#FFB703"
            strokeWidth="0.9"
            strokeOpacity="0.8"
          />
        </motion.g>
      </g>
    </motion.g>
  );
}

function StageTwoSaplingBronzeFlush() {
  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 0.22 }}
    >
      {/* Ambient copper + emerald glow */}
      <circle cx="180" cy="135" r="102" fill="url(#km-bronze-aura)" opacity="0.48" />

      {/* Ground horizon */}
      <path
        d="M 16 258 Q 180 248 344 258 L 344 300 L 16 300 Z"
        fill="url(#km-soil-grad)"
      />
      <path
        d="M 36 257 Q 180 248 324 257"
        fill="none"
        stroke="#39FF14"
        strokeWidth="1.4"
        strokeOpacity="0.45"
      />

      {/* Young sapling stem growing upward */}
      <motion.path
        d="M 180 256 C 179 216 182 152 180 86"
        fill="none"
        stroke="url(#km-stem-grad)"
        strokeWidth="5.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.56, ease: 'easeOut' }}
      />

      {/* Lower mature neon-green lance-shaped leaves */}
      {[
        { y: 186, dir: -1, angle: -24, len: 74, delay: 0.34 },
        { y: 176, dir: 1, angle: 24, len: 74, delay: 0.4 },
        { y: 146, dir: -1, angle: -18, len: 82, delay: 0.46 },
        { y: 138, dir: 1, angle: 18, len: 82, delay: 0.52 },
      ].map((leaf, i) => (
        <g key={`green-${i}`} transform={`translate(180, ${leaf.y})`}>
          <motion.g
            initial={{ scale: 0, rotate: leaf.dir * -35, opacity: 0 }}
            animate={{ scale: 1, rotate: leaf.angle, opacity: 1 }}
            transition={{
              delay: leaf.delay,
              type: 'spring',
              stiffness: 175,
              damping: 14,
            }}
          >
            <path
              d={
                leaf.dir < 0
                  ? `M 0 0 C -20 -18 -54 -14 -${leaf.len} 18 C -48 22 -18 14 0 0 Z`
                  : `M 0 0 C 20 -18 54 -14 ${leaf.len} 18 C 48 22 18 14 0 0 Z`
              }
              fill="url(#km-leaf-grad)"
              stroke="#39FF14"
              strokeWidth="1.1"
              strokeOpacity="0.85"
            />
            <path
              d={
                leaf.dir < 0
                  ? `M -2 0 Q -36 -5 -${leaf.len - 5} 16`
                  : `M 2 0 Q 36 -5 ${leaf.len - 5} 16`
              }
              fill="none"
              stroke="#39FF14"
              strokeWidth="1.1"
              filter="url(#km-neon-glow)"
            />
          </motion.g>
        </g>
      ))}

      {/* Upper drooping coppery-bronze flush leaves (#E07A5F) */}
      <g transform="translate(180, 92)">
        {[
          {
            d: 'M 0 0 C -18 -14 -56 -4 -76 40 C -50 38 -20 22 0 0 Z',
            vein: 'M -2 2 Q -38 3 -70 36',
            delay: 0.58,
            initRot: 28,
            sway: [-2, 2.5, -2],
          },
          {
            d: 'M 0 0 C 18 -14 56 -4 76 40 C 50 38 20 22 0 0 Z',
            vein: 'M 2 2 Q 38 3 70 36',
            delay: 0.62,
            initRot: -28,
            sway: [2, -2.5, 2],
          },
          {
            d: 'M 0 -2 C -14 -28 -44 -26 -62 12 C -36 16 -14 10 0 -2 Z',
            vein: 'M -2 -2 Q -32 -14 -57 10',
            delay: 0.68,
            initRot: 22,
            sway: [-1.8, 1.8, -1.8],
          },
          {
            d: 'M 0 -2 C 14 -28 44 -26 62 12 C 36 16 14 10 0 -2 Z',
            vein: 'M 2 -2 Q 32 -14 57 10',
            delay: 0.72,
            initRot: -22,
            sway: [1.8, -1.8, 1.8],
          },
          {
            d: 'M 0 -4 C -10 -34 -8 -58 0 -68 C 8 -58 10 -34 0 -4 Z',
            vein: 'M 0 -6 L 0 -62',
            delay: 0.78,
            initRot: 0,
            sway: [-1.5, 1.5, -1.5],
          },
        ].map((bronze, idx) => (
          <motion.g
            key={`bronze-${idx}`}
            initial={{ scale: 0, rotate: bronze.initRot, opacity: 0 }}
            animate={{ scale: 1, rotate: bronze.sway, opacity: 1 }}
            transition={{
              scale: { delay: bronze.delay, type: 'spring', stiffness: 165, damping: 13 },
              opacity: { delay: bronze.delay, duration: 0.25 },
              rotate: {
                delay: bronze.delay + 0.25,
                duration: 2.2,
                repeat: Infinity,
                ease: 'easeInOut',
              },
            }}
          >
            <path
              d={bronze.d}
              fill="url(#km-bronze-grad)"
              stroke="#E07A5F"
              strokeWidth="1.2"
            />
            <path
              d={bronze.vein}
              fill="none"
              stroke="#FFB703"
              strokeWidth="1.05"
              strokeOpacity="0.85"
            />
          </motion.g>
        ))}
        {/* Growing apical bud node */}
        <motion.circle
          cx="0"
          cy="-4"
          r="3.5"
          fill="#39FF14"
          filter="url(#km-neon-glow)"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.55, type: 'spring' }}
        />
      </g>
    </motion.g>
  );
}

function StageThreeCanopyBloom() {
  const panicles = [
    { x: -72, y: -56, rot: -32, delay: 0.42 },
    { x: -34, y: -92, rot: -12, delay: 0.5 },
    { x: 10, y: -98, rot: 8, delay: 0.56 },
    { x: 56, y: -80, rot: 26, delay: 0.62 },
    { x: 82, y: -38, rot: 42, delay: 0.68 },
  ];

  const hangingMangoes = [
    { x: -64, y: -8, scale: 0.27, delay: 0.68, rot: -8 },
    { x: -24, y: -22, scale: 0.29, delay: 0.76, rot: 6 },
    { x: 22, y: -14, scale: 0.28, delay: 0.82, rot: -5 },
    { x: 64, y: -4, scale: 0.26, delay: 0.88, rot: 10 },
    { x: 2, y: -50, scale: 0.24, delay: 0.94, rot: 4 },
  ];

  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.22 } }}
      transition={{ duration: 0.25 }}
    >
      {/* Soft botanical spotlight */}
      <circle cx="180" cy="126" r="118" fill="url(#km-emerald-aura)" opacity="0.52" />

      {/* Ground horizon */}
      <path
        d="M 14 266 Q 180 256 346 266 L 346 300 L 14 300 Z"
        fill="url(#km-soil-grad)"
      />
      <path
        d="M 28 265 Q 180 256 332 265"
        fill="none"
        stroke="#39FF14"
        strokeWidth="1.4"
        strokeOpacity="0.45"
      />

      {/* Mature thick gnarled mango trunk */}
      <motion.g
        initial={{ scaleY: 0.3, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        style={{ originX: 0.5, originY: 1 }}
      >
        <path
          d="M 148 266 C 162 246 167 214 166 172 L 152 146 L 166 154 L 176 138 L 184 138 L 194 156 L 210 146 L 194 174 C 193 214 198 246 212 266 Z"
          fill="url(#km-trunk-grad)"
          stroke="#5C4033"
          strokeWidth="1.3"
        />
        {/* Bark vertical grain lines */}
        <path
          d="M 174 252 Q 176 214 174 176 M 186 254 Q 184 218 187 180"
          fill="none"
          stroke="#2A1C15"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </motion.g>

      {/* Swaying evergreen dome canopy pivoted at trunk crown (180, 166) */}
      <g transform="translate(180, 166)">
        <motion.g
          initial={{ scale: 0.45, opacity: 0 }}
          animate={{
            scale: 1,
            opacity: 1,
            rotate: [-1.4, 1.4, -1.4],
          }}
          transition={{
            scale: { duration: 0.58, type: 'spring', stiffness: 150, damping: 14 },
            opacity: { duration: 0.35 },
            rotate: {
              delay: 0.35,
              duration: 2.8,
              repeat: Infinity,
              ease: 'easeInOut',
            },
          }}
        >
          {/* Back deep foliage mass */}
          <path
            d="M -104 -18 C -114 -68 -70 -106 0 -108 C 70 -106 114 -68 104 -18 C 98 10 62 18 0 16 C -62 18 -98 10 -104 -18 Z"
            fill="#064E3B"
            stroke="#39FF14"
            strokeWidth="1.2"
            strokeOpacity="0.45"
          />

          {/* Layered evergreen foliage domes */}
          <ellipse cx="-56" cy="-34" rx="50" ry="38" fill="url(#km-canopy-grad)" opacity="0.92" />
          <ellipse cx="56" cy="-34" rx="50" ry="38" fill="url(#km-canopy-grad)" opacity="0.92" />
          <ellipse cx="0" cy="-64" rx="64" ry="44" fill="url(#km-canopy-grad)" />
          <ellipse cx="-24" cy="-24" rx="44" ry="30" fill="#15803D" opacity="0.88" />
          <ellipse cx="28" cy="-22" rx="44" ry="30" fill="#15803D" opacity="0.88" />

          {/* Luminous neon emerald dome rim highlight */}
          <path
            d="M -92 -42 C -74 -92 -34 -106 0 -106 C 36 -106 76 -90 92 -42"
            fill="none"
            stroke="#39FF14"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeOpacity="0.65"
            filter="url(#km-neon-glow)"
          />

          {/* Creamy-yellow pyramidal flower panicles */}
          {panicles.map((p, idx) => (
            <g key={`panicle-${idx}`} transform={`translate(${p.x}, ${p.y}) rotate(${p.rot})`}>
              <motion.g
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  delay: p.delay,
                  type: 'spring',
                  stiffness: 220,
                  damping: 14,
                }}
              >
                <path
                  d="M 0 14 L 0 -20 M 0 4 L -10 -4 M 0 4 L 10 -4 M 0 -6 L -7 -13 M 0 -6 L 7 -13"
                  fill="none"
                  stroke="#FDE68A"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
                {[
                  [0, -22],
                  [-8, -14],
                  [8, -14],
                  [-11, -5],
                  [11, -5],
                  [-5, 2],
                  [5, 2],
                  [0, -10],
                ].map(([bx, by], bIdx) => (
                  <circle
                    key={bIdx}
                    cx={bx}
                    cy={by}
                    r="2.2"
                    fill="#FEF08A"
                    filter="url(#km-amber-glow)"
                  />
                ))}
              </motion.g>
            </g>
          ))}

          {/* Hanging golden Kalluketty mangoes */}
          {hangingMangoes.map((m, idx) => (
            <g key={`fruit-${idx}`} transform={`translate(${m.x}, ${m.y})`}>
              <motion.g
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: m.scale, opacity: 1, rotate: [m.rot - 4, m.rot + 4, m.rot - 4] }}
                transition={{
                  scale: { delay: m.delay, type: 'spring', stiffness: 230, damping: 12 },
                  opacity: { delay: m.delay, duration: 0.2 },
                  rotate: {
                    delay: m.delay + 0.2,
                    duration: 2.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                }}
              >
                <line x1="0" y1="-44" x2="0" y2="-28" stroke="#84CC16" strokeWidth="4" />
                <path
                  d={MANGO_PATH}
                  fill="url(#km-mango-grad)"
                  stroke="#FFB703"
                  strokeWidth="3"
                  filter="url(#km-amber-glow)"
                />
              </motion.g>
            </g>
          ))}
        </motion.g>
      </g>
    </motion.g>
  );
}

function StageFourKallukettyCrest() {
  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 0.35 }}
    >
      {/* Ambient pulsing radial halo */}
      <motion.circle
        cx="180"
        cy="144"
        r="116"
        fill="url(#km-crest-aura)"
        animate={{ scale: [0.96, 1.05, 0.96], opacity: [0.65, 0.92, 0.65] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: 0.5, originY: 0.5 }}
      />

      {/* Slowly rotating dashed outer neon ring */}
      <g transform="translate(180, 144)">
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        >
          <circle
            cx="0"
            cy="0"
            r="102"
            fill="none"
            stroke="#39FF14"
            strokeWidth="1.6"
            strokeDasharray="6 9"
            strokeOpacity="0.72"
            filter="url(#km-neon-glow)"
          />
          {/* Cardinal precision ticks */}
          {[0, 90, 180, 270].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <circle cx="0" cy="-102" r="2.6" fill="#FFB703" />
            </g>
          ))}
        </motion.g>
      </g>

      {/* Main circular neon-bordered crest emblem */}
      <g transform="translate(180, 144)">
        <motion.g
          initial={{ scale: 0.72, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 170, damping: 16 }}
        >
          {/* Solid obsidian emblem medallion */}
          <circle
            cx="0"
            cy="0"
            r="86"
            fill="#070B0F"
            stroke="#39FF14"
            strokeWidth="2.4"
            filter="url(#km-neon-glow)"
          />
          {/* Secondary inner amber precision ring */}
          <circle
            cx="0"
            cy="0"
            r="77"
            fill="none"
            stroke="#FFB703"
            strokeWidth="0.95"
            strokeOpacity="0.34"
          />

          {/* Subtle curved stem connecting mango and lanceolate leaf */}
          <motion.path
            d="M 2 -32 C 4 -44 12 -52 22 -56"
            fill="none"
            stroke="#39FF14"
            strokeWidth="2.4"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.2, duration: 0.45, ease: 'easeOut' }}
          />

          {/* Lanceolate mango leaf sweeping gracefully from crest stem */}
          <motion.g
            initial={{ scale: 0, rotate: -18, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ delay: 0.32, type: 'spring', stiffness: 190, damping: 14 }}
          >
            <path
              d="M 4 -40 C -14 -58 -40 -58 -56 -40 C -36 -31 -14 -31 4 -40 Z"
              fill="url(#km-leaf-grad)"
              stroke="#39FF14"
              strokeWidth="1.35"
              filter="url(#km-neon-glow)"
            />
            <path
              d="M 2 -40 Q -25 -46 -50 -40"
              fill="none"
              stroke="#D9F99D"
              strokeWidth="1"
              strokeOpacity="0.85"
            />
            {/* Secondary small bronze flush accent leaf */}
            <path
              d="M 10 -47 C 24 -60 44 -58 55 -44 C 39 -38 22 -39 10 -47 Z"
              fill="url(#km-bronze-grad)"
              stroke="#FFB703"
              strokeWidth="1"
              strokeOpacity="0.8"
            />
          </motion.g>

          {/* Stylized Kalluketty mango silhouette centered in crest */}
          <g transform="translate(0, 14)">
            <motion.g
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1.42, opacity: 1 }}
              transition={{ delay: 0.14, type: 'spring', stiffness: 165, damping: 15 }}
            >
              <path
                d={MANGO_PATH}
                fill="url(#km-crest-mango-fill)"
                stroke="#FFB703"
                strokeWidth="1.65"
                filter="url(#km-amber-glow)"
              />

              {/* Inner neon leaf vein etching */}
              <g filter="url(#km-neon-glow)">
                {/* Central neon midrib */}
                <motion.path
                  d="M 0 -24 C -2 -6 -2 10 0 27"
                  fill="none"
                  stroke="#39FF14"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.35, duration: 0.55, ease: 'easeOut' }}
                />
                {/* Curved lateral botanical veins */}
                {[
                  { d: 'M -1 -12 Q -10 -14 -16 -9', delay: 0.48 },
                  { d: 'M 0 -11 Q 10 -14 17 -8', delay: 0.52 },
                  { d: 'M -1 0 Q -12 -2 -18 5', delay: 0.58 },
                  { d: 'M 0 1 Q 12 -2 18 6', delay: 0.62 },
                  { d: 'M -1 12 Q -10 11 -14 18', delay: 0.68 },
                  { d: 'M 0 13 Q 10 11 14 18', delay: 0.72 },
                ].map((vein, idx) => (
                  <motion.path
                    key={idx}
                    d={vein.d}
                    fill="none"
                    stroke="#39FF14"
                    strokeWidth="1.05"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.95 }}
                    transition={{ delay: vein.delay, duration: 0.35, ease: 'easeOut' }}
                  />
                ))}
              </g>
            </motion.g>
          </g>
        </motion.g>
      </g>
    </motion.g>
  );
}

export default function MangoLifecycleAnim({ onSequenceComplete }) {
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
      aria-label="Kalluketty Mango 5-stage botanical life-cycle animation"
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0D1117] shadow-2xl neon-emerald-glow"
    >
      {/* Top ambient rim accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#39FF14]/60 to-transparent"
      />

      {/* Top HUD bar: Active Stage Pill + Replay Button */}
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

      {/* Main SVG Time-Lapse Viewport */}
      <div className="relative mx-auto flex max-w-md flex-col items-center px-3 pt-2 pb-4 sm:px-6">
        <svg
          viewBox="0 0 360 292"
          className="h-auto w-full max-w-[360px] select-none overflow-visible"
          role="img"
          aria-label={activeStage.label}
        >
          <defs>
            <filter id="km-neon-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="km-amber-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <linearGradient id="km-mango-grad" x1="15%" y1="5%" x2="85%" y2="95%">
              <stop offset="0%" stopColor="#FFE066" />
              <stop offset="48%" stopColor="#FFB703" />
              <stop offset="82%" stopColor="#E07A5F" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>

            <linearGradient id="km-crest-mango-fill" x1="15%" y1="0%" x2="85%" y2="100%">
              <stop offset="0%" stopColor="#FFB703" stopOpacity="0.32" />
              <stop offset="55%" stopColor="#0D1117" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#39FF14" stopOpacity="0.18" />
            </linearGradient>

            <linearGradient id="km-bronze-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F29E7E" />
              <stop offset="52%" stopColor="#E07A5F" />
              <stop offset="100%" stopColor="#8C3B2B" />
            </linearGradient>

            <linearGradient id="km-leaf-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#39FF14" />
              <stop offset="52%" stopColor="#16A34A" />
              <stop offset="100%" stopColor="#064E3B" />
            </linearGradient>

            <linearGradient id="km-stem-grad" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#5C4033" />
              <stop offset="45%" stopColor="#3F6212" />
              <stop offset="100%" stopColor="#39FF14" />
            </linearGradient>

            <linearGradient id="km-trunk-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3B271D" />
              <stop offset="48%" stopColor="#5C4033" />
              <stop offset="100%" stopColor="#2A1C15" />
            </linearGradient>

            <linearGradient id="km-husk-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C8A27A" />
              <stop offset="60%" stopColor="#8F6A44" />
              <stop offset="100%" stopColor="#5A4026" />
            </linearGradient>

            <linearGradient id="km-soil-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#171C23" />
              <stop offset="40%" stopColor="#0B0E13" />
              <stop offset="100%" stopColor="#050505" />
            </linearGradient>

            <radialGradient id="km-canopy-grad" cx="45%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#22C55E" />
              <stop offset="55%" stopColor="#15803D" />
              <stop offset="100%" stopColor="#064E3B" />
            </radialGradient>

            <radialGradient id="km-amber-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFB703" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="km-emerald-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#39FF14" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="km-bronze-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E07A5F" stopOpacity="0.22" />
              <stop offset="60%" stopColor="#39FF14" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="km-crest-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#39FF14" stopOpacity="0.24" />
              <stop offset="52%" stopColor="#FFB703" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>
          </defs>

          <AnimatePresence mode="wait">
            {stage === 0 && <StageZeroFruitDrop key={`s0-${runId}`} />}
            {stage === 1 && <StageOneGermination key={`s1-${runId}`} />}
            {stage === 2 && <StageTwoSaplingBronzeFlush key={`s2-${runId}`} />}
            {stage === 3 && <StageThreeCanopyBloom key={`s3-${runId}`} />}
            {stage === 4 && <StageFourKallukettyCrest key={`s4-${runId}`} />}
          </AnimatePresence>
        </svg>

        {/* Final Stage Verification Badge */}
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

      {/* Bottom 5-Step Progress Indicator Bar */}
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
                      isCurrent
                        ? 'text-[#39FF14]'
                        : isPast
                          ? 'text-zinc-300'
                          : 'text-zinc-500 group-hover:text-zinc-300'
                    }`}
                  >
                    {step.code}
                  </span>
                  <span
                    className={`hidden truncate text-[10px] transition-colors sm:inline ${
                      isCurrent
                        ? 'text-zinc-100'
                        : isPast
                          ? 'text-zinc-400'
                          : 'text-zinc-600 group-hover:text-zinc-400'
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

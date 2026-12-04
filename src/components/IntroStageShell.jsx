import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, ShieldCheck } from 'lucide-react';

const CREST_REVEAL_MS = 1850;

/* Deterministic ambient bioluminescent motes across full viewport */
const AMBIENT_PARTICLES = [
  { id: 1, left: '8%', top: '76%', size: 3, dur: 6.2, delay: 0.2, driftX: 12, useAccent: false },
  { id: 2, left: '16%', top: '34%', size: 2.5, dur: 7.4, delay: 0.9, driftX: -10, useAccent: true },
  { id: 3, left: '24%', top: '84%', size: 3.5, dur: 5.8, delay: 0.4, driftX: 14, useAccent: false },
  { id: 4, left: '32%', top: '20%', size: 2, dur: 6.9, delay: 1.5, driftX: -8, useAccent: false },
  { id: 5, left: '42%', top: '88%', size: 2.8, dur: 6.4, delay: 0.1, driftX: 8, useAccent: true },
  { id: 6, left: '54%', top: '16%', size: 2.2, dur: 7.1, delay: 1.1, driftX: -12, useAccent: false },
  { id: 7, left: '64%', top: '82%', size: 3.2, dur: 5.9, delay: 0.6, driftX: 10, useAccent: true },
  { id: 8, left: '74%', top: '28%', size: 2.6, dur: 6.8, delay: 1.3, driftX: -14, useAccent: false },
  { id: 9, left: '82%', top: '72%', size: 3, dur: 6.1, delay: 0.3, driftX: 11, useAccent: false },
  { id: 10, left: '90%', top: '44%', size: 2.4, dur: 7.2, delay: 0.8, driftX: -9, useAccent: true },
  { id: 11, left: '12%', top: '56%', size: 2, dur: 6.6, delay: 1.7, driftX: 9, useAccent: true },
  { id: 12, left: '86%', top: '18%', size: 2.8, dur: 6.3, delay: 0.5, driftX: -10, useAccent: false },
  { id: 13, left: '48%', top: '78%', size: 2.4, dur: 5.7, delay: 1.2, driftX: -7, useAccent: false },
  { id: 14, left: '68%', top: '58%', size: 2.2, dur: 6.5, delay: 0.7, driftX: 13, useAccent: true },
];

export default function IntroStageShell({
  ariaLabel,
  stages,
  accentColor = '#FFB703',
  defs,
  renderStage,
  renderCrestOnly,
  onSequenceComplete,
  mode = 'fullscreen',
  plant = null,
}) {
  const [stage, setStage] = useState(0);
  const [runId, setRunId] = useState(0);
  const onCompleteRef = useRef(onSequenceComplete);

  useEffect(() => {
    onCompleteRef.current = onSequenceComplete;
  }, [onSequenceComplete]);

  /* Lock background page scrolling while full-screen intro splash is active */
  useEffect(() => {
    if (mode !== 'fullscreen' || typeof document === 'undefined') return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mode]);

  /* Advance stages 0 -> 4 and fire onSequenceComplete after Stage 05 crest reveal finishes */
  useEffect(() => {
    if (mode !== 'fullscreen') return undefined;

    const currentStage = stages[stage];
    if (!currentStage) return undefined;

    if (currentStage.duration === null) {
      const doneTimer = window.setTimeout(() => {
        onCompleteRef.current?.();
      }, CREST_REVEAL_MS);
      return () => window.clearTimeout(doneTimer);
    }

    const timer = window.setTimeout(() => {
      setStage((prev) => Math.min(prev + 1, stages.length - 1));
    }, currentStage.duration);

    return () => window.clearTimeout(timer);
  }, [mode, stage, runId, stages]);

  /* Compact settled crest mode used in the main botanical profile hero card */
  if (mode === 'crest') {
    return (
      <div
        aria-label={ariaLabel}
        className="relative flex items-center justify-center"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 rounded-full blur-2xl opacity-35"
          style={{
            background: `radial-gradient(circle, ${accentColor}55 0%, rgba(57,255,20,0.28) 55%, transparent 80%)`,
          }}
        />
        <motion.div
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="relative w-full"
        >
          <svg
            viewBox="52 24 256 242"
            className="h-auto w-full select-none overflow-visible"
            role="img"
            aria-label={plant?.commonName ? `${plant.commonName} botanical crest` : ariaLabel}
          >
            <defs>{defs}</defs>
            <g transform="translate(180, 144)">
              <motion.g
                animate={{ rotate: -360 }}
                transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
              >
                <circle
                  cx="0"
                  cy="0"
                  r="94"
                  fill="none"
                  stroke={accentColor}
                  strokeWidth="1"
                  strokeDasharray="24 38 6 32"
                  strokeOpacity="0.42"
                />
              </motion.g>
            </g>
            {renderCrestOnly ? renderCrestOnly() : renderStage(stages.length - 1, 0)}
          </svg>
        </motion.div>
      </div>
    );
  }

  const handleReplay = () => {
    setStage(0);
    setRunId((prev) => prev + 1);
  };

  const handleSelectStage = (index) => {
    setStage(index);
    setRunId((prev) => prev + 1);
  };

  const activeStage = stages[stage] ?? stages[0];
  const isFinalCrest = stage === stages.length - 1;

  return (
    <motion.section
      key="fullscreen-cinema-intro"
      aria-label={ariaLabel}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.32, ease: 'easeOut' } }}
      exit={{
        opacity: 0,
        scale: 1.045,
        filter: 'blur(10px)',
        transition: { duration: 0.62, ease: [0.22, 1, 0.36, 1] },
      }}
      className="fixed inset-0 z-50 flex h-[100dvh] w-screen flex-col items-center justify-between overflow-hidden bg-[#030506] select-none"
    >
      {/* Full-viewport atmospheric botanical backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Radial vignette grid */}
        <div className="absolute inset-0 cinema-grid-mask opacity-70" />

        {/* Dynamic breathing centerpiece spotlight */}
        <motion.div
          animate={{
            scale: isFinalCrest ? [1.05, 1.2, 1.08] : [0.92, 1.06, 0.92],
            opacity: isFinalCrest ? [0.75, 0.95, 0.8] : [0.42, 0.62, 0.42],
          }}
          transition={{ duration: isFinalCrest ? 3.2 : 4.4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/2 h-[min(92vw,76dvh,680px)] w-[min(92vw,76dvh,680px)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
          style={{
            background: isFinalCrest
              ? `radial-gradient(circle, ${accentColor}30 0%, rgba(57,255,20,0.2) 38%, rgba(3,5,6,0) 72%)`
              : `radial-gradient(circle, rgba(57,255,20,0.17) 0%, ${accentColor}14 42%, rgba(3,5,6,0) 72%)`,
          }}
        />

        {/* Delicate large concentric orbital framing rings (great depth on tablets & laptops) */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/2 left-1/2 h-[min(118vw,86dvh,760px)] w-[min(118vw,86dvh,760px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.035]"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/2 left-1/2 h-[min(86vw,64dvh,540px)] w-[min(86vw,64dvh,540px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#39FF14]/[0.07]"
        />

        {/* Subtle cinema corner lens brackets on larger screens */}
        <div className="hidden sm:block">
          <span className="absolute top-6 left-6 h-5 w-5 border-t border-l border-white/15" />
          <span className="absolute top-6 right-6 h-5 w-5 border-t border-r border-white/15" />
          <span className="absolute bottom-6 left-6 h-5 w-5 border-b border-l border-white/15" />
          <span className="absolute bottom-6 right-6 h-5 w-5 border-b border-r border-white/15" />
        </div>

        {/* Floating ambient bioluminescent pollen / firefly motes */}
        {AMBIENT_PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              backgroundColor: p.useAccent ? accentColor : '#39FF14',
              boxShadow: `0 0 ${p.size * 3.5}px ${p.useAccent ? accentColor : '#39FF14'}`,
            }}
            className="absolute rounded-full"
            animate={{
              y: [0, -34, -68],
              x: [0, p.driftX, p.driftX * 0.4],
              opacity: [0, 0.72, 0],
              scale: [0.6, 1.15, 0.5],
            }}
            transition={{
              duration: p.dur,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Top Floating Cinema Controls (Replay button) */}
      <div className="relative z-20 flex w-full max-w-6xl items-center justify-end px-4 pt-[max(1rem,env(safe-area-inset-top))] sm:px-8 sm:pt-7">
        <button
          type="button"
          onClick={handleReplay}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur-md transition hover:border-[#39FF14]/60 hover:bg-[#39FF14]/10 hover:text-[#39FF14] active:scale-95"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Replay</span>
        </button>
      </div>

      {/* Responsive Full-Screen Centerpiece Stage */}
      <div className="relative z-10 flex w-full flex-1 flex-col items-center justify-center px-4">
        <div className="relative flex w-[min(86vw,46dvh,470px)] items-center justify-center">
          {/* Stage 05 Theatrical Shockwave Burst + Horizontal Light Flare */}
          <AnimatePresence>
            {isFinalCrest && (
              <>
                <motion.div
                  key={`shock1-${runId}`}
                  aria-hidden="true"
                  initial={{ scale: 0.42, opacity: 0.85 }}
                  animate={{ scale: 1.95, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
                  className="pointer-events-none absolute h-[74%] w-[74%] rounded-full border-2 border-[#39FF14]/70 shadow-[0_0_24px_rgba(57,255,20,0.5)]"
                />
                <motion.div
                  key={`shock2-${runId}`}
                  aria-hidden="true"
                  initial={{ scale: 0.35, opacity: 0.75 }}
                  animate={{ scale: 2.35, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.12, duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
                  style={{ borderColor: `${accentColor}99` }}
                  className="pointer-events-none absolute h-[74%] w-[74%] rounded-full border"
                />
                <motion.div
                  key={`flare-${runId}`}
                  aria-hidden="true"
                  initial={{ scaleX: 0.1, opacity: 0 }}
                  animate={{ scaleX: [0.1, 1.35, 1.05], opacity: [0, 0.7, 0] }}
                  transition={{ delay: 0.08, duration: 1.1, ease: 'easeOut' }}
                  style={{
                    background: `linear-gradient(90deg, transparent 0%, #39FF14 35%, ${accentColor} 65%, transparent 100%)`,
                  }}
                  className="pointer-events-none absolute h-[2px] w-[125%] blur-[2px]"
                />
              </>
            )}
          </AnimatePresence>

          {/* Animated Stage Wrapper with smooth depth focus transitions */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`canvas-${stage}-${runId}`}
              initial={
                isFinalCrest
                  ? { opacity: 0, scale: 0.82, filter: 'blur(8px)' }
                  : { opacity: 0, scale: 0.94, filter: 'blur(4px)' }
              }
              animate={{
                opacity: 1,
                scale: 1,
                filter: 'blur(0px)',
              }}
              exit={{
                opacity: 0,
                scale: 1.05,
                filter: 'blur(5px)',
                transition: { duration: 0.24, ease: 'easeIn' },
              }}
              transition={
                isFinalCrest
                  ? { duration: 0.62, ease: [0.16, 1, 0.3, 1] }
                  : { duration: 0.32, ease: [0.22, 1, 0.36, 1] }
              }
              className="relative w-full"
            >
              <svg
                viewBox="0 0 360 292"
                className="h-auto w-full select-none overflow-visible drop-shadow-[0_14px_38px_rgba(0,0,0,0.85)]"
                role="img"
                aria-label={activeStage.label}
              >
                <defs>{defs}</defs>
                {isFinalCrest && (
                  <g transform="translate(180, 144)">
                    <motion.g
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1, rotate: -360 }}
                      transition={{
                        opacity: { duration: 0.45 },
                        scale: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
                        rotate: { duration: 34, repeat: Infinity, ease: 'linear' },
                      }}
                    >
                      <circle
                        cx="0"
                        cy="0"
                        r="94"
                        fill="none"
                        stroke={accentColor}
                        strokeWidth="1.05"
                        strokeDasharray="24 38 6 32"
                        strokeOpacity="0.48"
                      />
                    </motion.g>
                    <motion.g
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1, rotate: 360 }}
                      transition={{
                        opacity: { delay: 0.12, duration: 0.5 },
                        scale: { delay: 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] },
                        rotate: { duration: 48, repeat: Infinity, ease: 'linear' },
                      }}
                    >
                      <circle
                        cx="0"
                        cy="0"
                        r="112"
                        fill="none"
                        stroke="#39FF14"
                        strokeWidth="0.75"
                        strokeDasharray="40 70 12 60"
                        strokeOpacity="0.28"
                      />
                    </motion.g>
                  </g>
                )}
                {renderStage(stage, runId)}
              </svg>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Theatrical Stage 05 Brand-Style Title Lockup + Verification Badge */}
        <div className="mt-1 flex min-h-[108px] w-full max-w-lg flex-col items-center justify-start text-center sm:mt-3 sm:min-h-[138px]">
          <AnimatePresence mode="wait">
            {isFinalCrest && (
              <motion.div
                key={`lockup-${runId}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ delay: 0.22, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center"
              >
                {plant?.commonName && (
                  <motion.h1
                    initial={{ opacity: 0, letterSpacing: '0.16em', y: 8 }}
                    animate={{ opacity: 1, letterSpacing: '-0.02em', y: 0 }}
                    transition={{ delay: 0.26, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    className="font-display text-2xl font-bold text-white sm:text-4xl"
                  >
                    {plant.commonName}
                  </motion.h1>
                )}

                {plant?.localName && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.42, duration: 0.48 }}
                    style={{ color: accentColor }}
                    className="mt-1 font-malayalam text-lg font-semibold sm:text-2xl"
                  >
                    {plant.localName}
                  </motion.p>
                )}

                {plant?.scientificName && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.54, duration: 0.45 }}
                    className="mt-0.5 text-xs italic tracking-wide text-[#39FF14]/85 sm:text-sm"
                  >
                    {plant.scientificName}
                  </motion.p>
                )}

                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.66, duration: 0.4 }}
                  className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#39FF14]/45 bg-[#39FF14]/10 px-4 py-1.5 shadow-[0_0_24px_rgba(57,255,20,0.2)] backdrop-blur-sm"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-[#39FF14]" />
                  <span className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#39FF14] uppercase sm:text-[11px]">
                    SPECIES VERIFIED · FLORA ARCHIVE
                  </span>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Sleek 5-Segment Cinema Progress Bar */}
      <div className="relative z-20 w-full max-w-xs px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:max-w-md sm:pb-8">
        <div className="grid grid-cols-5 gap-2">
          {stages.map((step, idx) => {
            const isPast = idx < stage;
            const isCurrent = idx === stage;

            return (
              <button
                key={step.id}
                type="button"
                onClick={() => handleSelectStage(idx)}
                className="group cursor-pointer py-2 focus:outline-none"
                aria-label={step.label}
              >
                <div className="relative h-1 w-full overflow-hidden rounded-full bg-white/12 transition group-hover:bg-white/25">
                  {isPast && (
                    <div className="h-full w-full rounded-full bg-[#39FF14] shadow-[0_0_8px_rgba(57,255,20,0.65)]" />
                  )}
                  {isCurrent && step.duration !== null && (
                    <motion.div
                      key={`fill-${idx}-${runId}`}
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: step.duration / 1000, ease: 'linear' }}
                      style={{
                        backgroundImage: `linear-gradient(90deg, #39FF14 0%, ${accentColor} 100%)`,
                      }}
                      className="h-full rounded-full shadow-[0_0_10px_rgba(57,255,20,0.55)]"
                    />
                  )}
                  {isCurrent && step.duration === null && (
                    <motion.div
                      key={`crest-fill-${runId}`}
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: CREST_REVEAL_MS / 1000, ease: 'easeOut' }}
                      className="h-full rounded-full bg-[#39FF14] shadow-[0_0_12px_#39FF14]"
                    />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}

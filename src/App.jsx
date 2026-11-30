import { useCallback, useEffect, useState } from 'react';
import { Link, Navigate, Route, Routes, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Bird,
  BookOpen,
  Bug,
  Check,
  ChevronDown,
  Citrus,
  Copy,
  Flower2,
  Globe2,
  Leaf,
  QrCode,
  ShieldCheck,
  Sparkles,
  Sprout,
  Trees,
} from 'lucide-react';
import { PLANTS_LIST, PLANTS_REGISTRY } from './plants/index.js';

async function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
}

function TopNavBar() {
  const [copied, setCopied] = useState(false);

  const handleCopyCurrentUrl = async () => {
    try {
      await copyTextToClipboard(window.location.href);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setCopied(false), 2600);
    return () => window.clearTimeout(timer);
  }, [copied]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#050505]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          to="/"
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#39FF14]/35 bg-[#0D1117] text-[#39FF14] shadow-[0_0_16px_rgba(57,255,20,0.14)] transition group-hover:border-[#39FF14]/75">
            <QrCode className="h-4 w-4" />
          </span>
          <div className="leading-tight">
            <p className="font-display text-sm font-semibold tracking-tight text-zinc-100 group-hover:text-[#39FF14] transition-colors">
              Campus Flora
            </p>
            <p className="font-mono-tech text-[10px] tracking-[0.16em] text-zinc-500 uppercase">
              QR Botanical Archive
            </p>
          </div>
        </Link>

        <button
          type="button"
          onClick={handleCopyCurrentUrl}
          className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition active:scale-95 sm:px-4 ${
            copied
              ? 'border-[#39FF14]/70 bg-[#39FF14]/15 text-[#39FF14] shadow-[0_0_18px_rgba(57,255,20,0.2)]'
              : 'border-white/15 bg-[#0D1117] text-zinc-200 hover:border-[#FFB703]/60 hover:text-[#FFB703]'
          }`}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" />
              <span>Copied for Canva!</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy QR URL</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
}

const ECOLOGY_ICONS = [Bug, Bird, Trees];

const FAMILY_NOTES = {
  Anacardiaceae: 'Cashew & mango family of resinous tropical trees',
  Moraceae: 'Mulberry, fig & jackfruit family bearing milky latex',
  Clusiaceae: 'Mangosteen family of glossy resinous rainforest evergreens',
  Caricaceae: 'Papaya family of fast-growing palmate-leaved tropical plants',
  Phyllanthaceae: 'Leafflower family of airy pinnate-foliaged trees & shrubs',
  Myrtaceae: 'Myrtle & guava family of aromatic oil-gland woody species',
  Malvaceae: 'Mallow & durian family including towering rainforest emergents',
  Sapotaceae: 'Sapodilla family of latex-bearing glossy tropical fruit trees',
};

const revealContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.06,
    },
  },
};

const revealCard = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
  },
};

function TreeDetailPage() {
  const { slug } = useParams();
  const plant = slug ? PLANTS_REGISTRY[slug] : null;
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    setIsRevealed(false);
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, [slug]);

  const handleSequenceComplete = useCallback(() => {
    setIsRevealed(true);
  }, []);

  if (!plant) {
    return <Navigate to="/tree/kalluketty-mango" replace />;
  }

  const AnimationComponent = plant.AnimationComponent;
  const familyNote =
    FAMILY_NOTES[plant.family] ?? 'Documented tropical botanical lineage';

  const fieldTraits = [
    {
      key: 'leaf',
      label: 'Leaf',
      subtitle: 'Foliage & Structure',
      content: plant.botanicalTraits.leaf,
      icon: Leaf,
      accentText: 'text-[#39FF14]',
      accentBorder: 'border-[#39FF14]/25',
      accentBg: 'bg-[#39FF14]/10',
    },
    {
      key: 'flower',
      label: 'Flower',
      subtitle: 'Inflorescence & Bloom',
      content: plant.botanicalTraits.flower,
      icon: Flower2,
      accentText: 'text-[#FFB703]',
      accentBorder: 'border-[#FFB703]/25',
      accentBg: 'bg-[#FFB703]/10',
    },
    {
      key: 'fruit',
      label: 'Fruit',
      subtitle: 'Fruit & Seed Traits',
      content: plant.botanicalTraits.fruit,
      icon: Citrus,
      accentText: 'text-[#E07A5F]',
      accentBorder: 'border-[#E07A5F]/30',
      accentBg: 'bg-[#E07A5F]/12',
    },
  ];

  return (
    <main className="mx-auto w-full max-w-4xl px-4 pt-6 pb-20 sm:px-6 sm:pt-8">
      {/* Breadcrumb back to directory */}
      <div className="mb-4 flex items-center justify-between gap-2">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition hover:text-[#39FF14]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Campus Flora Directory</span>
        </Link>

        <span className="font-mono-tech text-[11px] text-zinc-500">
          /tree/{plant.slug}
        </span>
      </div>

      {/* Stage 1-5 Life-Cycle Animation Showcase */}
      <AnimationComponent
        key={plant.slug}
        onSequenceComplete={handleSequenceComplete}
      />

      {/* Subtle affordance while animation is playing */}
      <AnimatePresence>
        {!isRevealed && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="mt-5 flex flex-col items-center justify-center gap-2 text-center"
          >
            <p className="text-xs text-zinc-400">
              Cultivating botanical dossier as the life-cycle unfolds…
            </p>
            <button
              type="button"
              onClick={() => setIsRevealed(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/10 bg-[#0D1117] px-3.5 py-1.5 text-xs text-zinc-300 transition hover:border-[#39FF14]/50 hover:text-[#39FF14]"
            >
              <span>Reveal Field Guide Now</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Smoothly Revealed Botanical & Ecological Profile */}
      <AnimatePresence>
        {isRevealed && (
          <motion.div
            key={`dossier-${plant.slug}`}
            variants={revealContainer}
            initial="hidden"
            animate="visible"
            className="mt-7 space-y-6"
          >
            {/* Hero Species Identity Card */}
            <motion.section
              variants={revealCard}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0D1117] p-6 sm:p-8 amber-card-glow"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-[#FFB703]/10 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-[#39FF14]/8 blur-3xl"
              />

              <div className="relative flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#39FF14]/35 bg-[#39FF14]/10 px-3 py-1 font-mono-tech text-[10px] font-semibold tracking-[0.16em] text-[#39FF14] uppercase">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Documented Specimen
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFB703]/30 bg-[#FFB703]/10 px-3 py-1 font-mono-tech text-[10px] font-semibold tracking-[0.14em] text-[#FFB703] uppercase">
                  {plant.family}
                </span>
              </div>

              <div className="relative mt-5 space-y-3">
                <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {plant.commonName}
                </h1>

                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-malayalam text-2xl font-semibold text-[#FFB703] sm:text-3xl">
                    {plant.localName}
                  </span>
                  <span className="font-mono-tech text-xs tracking-wider text-zinc-400 uppercase">
                    ({plant.transliteration})
                  </span>
                </div>

                <p className="text-base italic text-[#39FF14]/90 sm:text-lg">
                  {plant.scientificName}
                </p>

                <p className="max-w-2xl pt-1 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {plant.shortTagline}
                </p>
              </div>
            </motion.section>

            {/* Taxonomy & Geographical Origin Cards */}
            <motion.section
              variants={revealCard}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              <div className="rounded-2xl border border-white/10 bg-[#0D1117] p-5">
                <div className="flex items-center gap-2.5 text-zinc-400">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#39FF14]/25 bg-[#39FF14]/10 text-[#39FF14]">
                    <BookOpen className="h-4 w-4" />
                  </span>
                  <span className="font-mono-tech text-[11px] font-semibold tracking-[0.15em] uppercase">
                    Botanical Family
                  </span>
                </div>
                <p className="mt-3 font-display text-xl font-semibold text-white">
                  {plant.family}
                </p>
                <p className="mt-1 text-xs text-zinc-400">{familyNote}</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#0D1117] p-5">
                <div className="flex items-center gap-2.5 text-zinc-400">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#FFB703]/25 bg-[#FFB703]/10 text-[#FFB703]">
                    <Globe2 className="h-4 w-4" />
                  </span>
                  <span className="font-mono-tech text-[11px] font-semibold tracking-[0.15em] uppercase">
                    Geographical Origin
                  </span>
                </div>
                <p className="mt-3 font-display text-lg font-semibold leading-snug text-white">
                  {plant.origin}
                </p>
              </div>
            </motion.section>

            {/* Ecological Importance Section */}
            <motion.section variants={revealCard} className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#39FF14]" />
                  <h2 className="font-display text-lg font-semibold tracking-tight text-white sm:text-xl">
                    Ecological Importance
                  </h2>
                </div>
                <span className="font-mono-tech text-[11px] tracking-wider text-zinc-500 uppercase">
                  03 Ecosystem Roles
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {plant.ecologicalImportance.map((item, idx) => {
                  const Icon = ECOLOGY_ICONS[idx % ECOLOGY_ICONS.length];
                  return (
                    <article
                      key={item.title}
                      className="group relative flex flex-col rounded-2xl border border-white/10 bg-[#0D1117] p-5 transition hover:border-[#39FF14]/40"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#39FF14]/25 bg-[#39FF14]/10 text-[#39FF14]">
                          <Icon className="h-4 w-4" />
                        </span>
                        {item.tag && (
                          <span className="font-mono-tech text-[10px] tracking-wider text-zinc-500 uppercase">
                            {item.tag}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-4 font-display text-base font-semibold text-zinc-100 group-hover:text-[#39FF14] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                        {item.detail ?? item.description}
                      </p>
                    </article>
                  );
                })}
              </div>
            </motion.section>

            {/* Field Identification Traits Section */}
            <motion.section variants={revealCard} className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sprout className="h-4 w-4 text-[#FFB703]" />
                  <h2 className="font-display text-lg font-semibold tracking-tight text-white sm:text-xl">
                    Field Identification Traits
                  </h2>
                </div>
                <span className="font-mono-tech text-[11px] tracking-wider text-zinc-500 uppercase">
                  Morphology Guide
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {fieldTraits.map((trait) => {
                  const TraitIcon = trait.icon;
                  return (
                    <article
                      key={trait.key}
                      className="rounded-2xl border border-white/10 bg-[#0D1117] p-5 transition hover:border-white/20"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-xl border ${trait.accentBorder} ${trait.accentBg} ${trait.accentText}`}
                        >
                          <TraitIcon className="h-4 w-4" />
                        </span>
                        <div>
                          <h3 className="font-display text-base font-semibold text-white">
                            {trait.label}
                          </h3>
                          <p className="font-mono-tech text-[10px] tracking-wider text-zinc-500 uppercase">
                            {trait.subtitle}
                          </p>
                        </div>
                      </div>
                      <p className="mt-3.5 text-sm leading-relaxed text-zinc-300">
                        {trait.content}
                      </p>
                    </article>
                  );
                })}
              </div>
            </motion.section>

            {/* Footer Archive Strip */}
            <motion.footer
              variants={revealCard}
              className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#0D1117]/70 px-5 py-4 text-center sm:flex-row sm:text-left"
            >
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <span className="h-2 w-2 rounded-full bg-[#39FF14] shadow-[0_0_8px_#39FF14]" />
                <span>
                  Campus Flora QR Archive · Specimen ID{' '}
                  <code className="font-mono-tech text-zinc-200">{plant.slug}</code>
                </span>
              </div>
              <Link
                to="/"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#FFB703] transition hover:text-[#39FF14]"
              >
                <span>Browse All Registered Flora</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </motion.footer>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

function DirectoryPage() {
  const [copiedSlug, setCopiedSlug] = useState(null);

  const handleCopyPlantQr = async (slug) => {
    const fullUrl = `${window.location.origin}/tree/${slug}`;
    try {
      await copyTextToClipboard(fullUrl);
      setCopiedSlug(slug);
    } catch {
      setCopiedSlug(null);
    }
  };

  useEffect(() => {
    if (!copiedSlug) return undefined;
    const timer = window.setTimeout(() => setCopiedSlug(null), 2400);
    return () => window.clearTimeout(timer);
  }, [copiedSlug]);

  return (
    <main className="mx-auto w-full max-w-4xl px-4 pt-8 pb-20 sm:px-6 sm:pt-12">
      {/* Directory Hero */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0D1117] p-6 sm:p-9 neon-emerald-glow"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-0 h-56 w-56 rounded-full bg-[#39FF14]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-12 h-48 w-48 rounded-full bg-[#FFB703]/10 blur-3xl"
        />

        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#39FF14]/35 bg-[#39FF14]/10 px-3.5 py-1 font-mono-tech text-[11px] font-semibold tracking-[0.16em] text-[#39FF14] uppercase">
            <Sprout className="h-3.5 w-3.5" />
            <span>
              {String(PLANTS_LIST.length).padStart(2, '0')} Registered{' '}
              {PLANTS_LIST.length === 1 ? 'Specimen' : 'Specimens'}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Campus Flora Directory
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            Scan QR tree plaques across campus—or explore any documented species
            below—to watch its botanical life-cycle time-lapse and study its native
            ecology and field traits.
          </p>
        </div>
      </motion.section>

      {/* Registered Plant Cards Grid */}
      <section className="mt-8 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-mono-tech text-xs font-semibold tracking-[0.18em] text-zinc-400 uppercase">
            Documented Campus Trees
          </h2>
          <span className="font-mono-tech text-[11px] text-zinc-500">
            Canva QR Ready
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {PLANTS_LIST.map((plant, idx) => {
            const isCopied = copiedSlug === plant.slug;
            return (
              <motion.article
                key={plant.slug}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 * idx, duration: 0.4 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#0D1117] p-6 transition hover:border-[#39FF14]/45"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFB703]/30 bg-[#FFB703]/10 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold tracking-wider text-[#FFB703] uppercase">
                      {plant.family}
                    </span>
                    <span className="font-mono-tech text-[11px] text-zinc-500">
                      #{String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-white transition-colors group-hover:text-[#39FF14]">
                    {plant.commonName}
                  </h3>
                  <p className="mt-1 font-malayalam text-lg font-semibold text-[#FFB703]">
                    {plant.localName}{' '}
                    <span className="font-mono-tech text-xs font-normal text-zinc-400">
                      · {plant.transliteration}
                    </span>
                  </p>
                  <p className="mt-1 text-sm italic text-[#39FF14]/85">
                    {plant.scientificName}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {plant.shortTagline}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/[0.08] pt-4">
                  <Link
                    to={`/tree/${plant.slug}`}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#39FF14] px-4 py-2.5 text-xs font-semibold text-[#050505] transition hover:bg-[#5BFF3B] active:scale-[0.98]"
                  >
                    <span>Open Life-Cycle Guide</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleCopyPlantQr(plant.slug)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-medium transition active:scale-[0.98] ${
                      isCopied
                        ? 'border-[#39FF14]/70 bg-[#39FF14]/15 text-[#39FF14]'
                        : 'border-white/15 bg-[#050505] text-zinc-300 hover:border-[#FFB703]/55 hover:text-[#FFB703]'
                    }`}
                    title={`Copy /tree/${plant.slug} URL for Canva QR`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <QrCode className="h-3.5 w-3.5" />
                        <span>QR URL</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.article>
            );
          })}

          {/* Modular Expansion Info Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-dashed border-white/15 bg-[#0D1117]/40 p-6">
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#050505] text-zinc-400">
                <Trees className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-zinc-200">
                Modular Plant Architecture
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Each campus specimen lives in its own isolated module under{' '}
                <code className="font-mono-tech text-xs text-[#39FF14]">
                  src/plants/&lt;slug&gt;/
                </code>{' '}
                and registers with a single entry in{' '}
                <code className="font-mono-tech text-xs text-[#FFB703]">
                  src/plants/index.js
                </code>
                .
              </p>
            </div>
            <p className="mt-5 font-mono-tech text-[11px] tracking-wider text-zinc-500 uppercase">
              Ready for additional campus flora
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-zinc-100 flora-grid-bg">
      <TopNavBar />
      <Routes>
        <Route path="/" element={<DirectoryPage />} />
        <Route path="/tree/:slug" element={<TreeDetailPage />} />
        <Route
          path="*"
          element={<Navigate to="/tree/kalluketty-mango" replace />}
        />
      </Routes>
    </div>
  );
}


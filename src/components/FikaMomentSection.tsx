import { useState } from 'react';
import { ArrowRight, Coffee, Sparkles, UtensilsCrossed, Armchair } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FIKA_MOODS, type FikaMood } from '../data/cafeData';
import { FadeUpReveal, TiltCard } from './MotionPrimitives';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface FikaMomentSectionProps {
  onSelectMoodForBooking: (note: string) => void;
}

export function FikaMomentSection({
  onSelectMoodForBooking,
}: FikaMomentSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(FIKA_MOODS[0].id);
  const shouldReduceMotion = useReducedMotion();

  const currentMood: FikaMood =
    FIKA_MOODS.find((m) => m.id === selectedId) ?? FIKA_MOODS[0];

  const handleReserveMood = () => {
    onSelectMoodForBooking(
      `Mood: ${currentMood.label} (${currentMood.sip} + ${currentMood.pairing}, ${currentMood.corner})`,
    );
    document.getElementById('reserve')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-[#F8F0E7] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <FadeUpReveal>
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-[#947965] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#5A3828]" aria-hidden="true" />
              <span>Find your fika moment</span>
            </div>
            <h2 className="mt-2.5 font-editorial text-3xl font-semibold text-[#42291F] sm:text-4xl">
              How are you spending today&apos;s pause?
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#947965] sm:text-base">
              Pick a mood below to preview a curated sip, pairing, and corner at
              The Fika Spot — then reserve it in one click.
            </p>
          </FadeUpReveal>

          {/* Mood Selector Pills */}
          <FadeUpReveal delay={0.1}>
            <div
              role="tablist"
              aria-label="Choose your café mood"
              className="no-scrollbar flex items-center gap-1.5 overflow-x-auto rounded-2xl bg-[#EFE3D6]/75 p-1.5 sm:inline-flex"
            >
              {FIKA_MOODS.map((mood) => {
                const isActive = mood.id === selectedId;
                return (
                  <button
                    key={mood.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedId(mood.id)}
                    className={`relative min-h-[40px] shrink-0 rounded-xl px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                      isActive
                        ? 'text-[#FBF9F4]'
                        : 'text-[#5A3828] hover:text-[#42291F]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="fika-mood-pill"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 360, damping: 30 }
                        }
                        className="absolute inset-0 rounded-xl bg-[#5A3828] shadow-[0_4px_12px_rgba(66,41,31,0.16)]"
                      />
                    )}
                    <span className="relative z-10">{mood.label}</span>
                  </button>
                );
              })}
            </div>
          </FadeUpReveal>
        </div>

        {/* 3D Interactive Pairing Card */}
        <FadeUpReveal delay={0.14} className="mt-10">
          <TiltCard maxTilt={3} className="rounded-3xl">
            <div className="overflow-hidden rounded-3xl border border-[#EFE3D6] bg-white shadow-[0_18px_46px_rgba(66,41,31,0.08)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentMood.id}
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }
                  }
                  transition={{ duration: 0.38, ease: EASE }}
                  className="grid grid-cols-1 lg:grid-cols-12"
                >
                  {/* Image Side */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#EFE3D6] lg:col-span-5 lg:aspect-auto lg:min-h-[340px]">
                    <img
                      src={currentMood.image}
                      alt={currentMood.alt}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                    <span className="absolute top-4 left-4 rounded-full bg-[#42291F]/80 px-3 py-1 text-[10px] font-semibold tracking-wider text-[#FBF9F4] uppercase backdrop-blur-xs">
                      {currentMood.eyebrow}
                    </span>
                  </div>

                  {/* Content Side */}
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
                    <div>
                      <h3 className="font-editorial text-2xl font-semibold text-[#42291F] sm:text-3xl">
                        {currentMood.headline}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#947965]">
                        {currentMood.description}
                      </p>

                      <div className="mt-6 grid grid-cols-1 gap-4 border-y border-[#EFE3D6] py-5 sm:grid-cols-3">
                        <div className="flex items-start gap-2.5">
                          <Coffee
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#5A3828]"
                            aria-hidden="true"
                          />
                          <div>
                            <p className="text-[11px] font-semibold tracking-wider text-[#947965] uppercase">
                              Sip
                            </p>
                            <p className="mt-0.5 text-sm font-semibold text-[#42291F]">
                              {currentMood.sip}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-2.5">
                          <UtensilsCrossed
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#5A3828]"
                            aria-hidden="true"
                          />
                          <div>
                            <p className="text-[11px] font-semibold tracking-wider text-[#947965] uppercase">
                              Pairing
                            </p>
                            <p className="mt-0.5 text-sm font-semibold text-[#42291F]">
                              {currentMood.pairing}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-2.5">
                          <Armchair
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#5A3828]"
                            aria-hidden="true"
                          />
                          <div>
                            <p className="text-[11px] font-semibold tracking-wider text-[#947965] uppercase">
                              Best Spot
                            </p>
                            <p className="mt-0.5 text-sm font-semibold text-[#42291F]">
                              {currentMood.corner}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={handleReserveMood}
                        className="group inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#5A3828] px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#42291F]"
                      >
                        <span>Reserve for this mood</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </button>

                      <a
                        href="#menu"
                        className="text-xs font-semibold text-[#5A3828] underline-offset-4 hover:underline"
                      >
                        View full menu highlights
                      </a>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </TiltCard>
        </FadeUpReveal>
      </div>
    </section>
  );
}

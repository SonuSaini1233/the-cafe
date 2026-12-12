import { useEffect, useState } from 'react';
import { ArrowRight, Clock, MapPin } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CAFE_INFO, HERO_SLIDES } from '../data/cafeData';
import { AmbientRibbons } from './AmbientRibbons';
import { AmbientVideoBackdrop } from './AmbientVideoBackdrop';
import { Card3DReveal, KineticHeading, TiltCard } from './MotionPrimitives';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SLIDE_INTERVAL_MS = 4500;

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion]);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#42291F] pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-14 lg:pb-28"
    >
      <AmbientVideoBackdrop variant="dark" startIndex={0} />
      <AmbientRibbons variant="dark" className="opacity-70" />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Column (transparent, no box) */}
        <div className="lg:col-span-6">
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-[#EFE3D6]/30 bg-[#42291F]/55 px-3.5 py-1.5 text-xs font-medium text-[#FBF9F4] backdrop-blur-xs"
          >
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#EFE3D6]"
              aria-hidden="true"
            />
            <span>Your neighbourhood coffee escape</span>
          </motion.div>

          <KineticHeading
            as="h1"
            text="Your Daily Dose of Coffee & Happiness"
            delay={0.05}
            className="mt-6 font-editorial text-4xl leading-[1.12] font-semibold tracking-tight text-[#FBF9F4] drop-shadow-[0_2px_12px_rgba(30,17,12,0.35)] sm:text-5xl lg:text-[3.35rem]"
          />

          <motion.p
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25, ease: EASE }}
            className="mt-5 max-w-lg text-base leading-relaxed text-[#EFE3D6] drop-shadow-[0_1px_8px_rgba(30,17,12,0.35)] sm:text-[17px]"
          >
            Slow mornings, familiar faces and coffee made with care. Find your
            little pause in the heart of the neighbourhood.
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34, ease: EASE }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#menu"
              className="group inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#FBF9F4] px-6 py-3 text-sm font-semibold text-[#42291F] shadow-[0_8px_24px_rgba(30,17,12,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EFE3D6]"
            >
              <span>Explore Our Menu</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#reserve"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#EFE3D6]/45 bg-[#42291F]/45 px-6 py-3 text-sm font-medium text-[#FBF9F4] backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#42291F]/70"
            >
              Book a Table
            </a>
          </motion.div>

          {/* Verified Café Highlights */}
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.42, ease: EASE }}
            className="mt-10 grid max-w-md grid-cols-1 gap-4 border-t border-[#EFE3D6]/25 pt-6 sm:grid-cols-2"
          >
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FBF9F4]/15 text-[#EFE3D6]">
                <Clock className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold text-[#FBF9F4]">Open daily</p>
                <p className="text-xs font-medium text-[#EFE3D6]/90">{CAFE_INFO.hours}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FBF9F4]/15 text-[#EFE3D6]">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold text-[#FBF9F4]">
                  {CAFE_INFO.neighborhood}
                </p>
                <p className="text-xs font-medium text-[#EFE3D6]/90">
                  {CAFE_INFO.ratingSummary}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: 3D Stacked Deck + 6-Photo Auto-Transitioning Showcase */}
        <div className="relative lg:col-span-6">
          <Card3DReveal delay={0.12} angle={-18}>
            <TiltCard maxTilt={5.5} className="rounded-3xl">
              {/* Subtle 3D Layered Deck Backing */}
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 translate-x-3 translate-y-3 rotate-2 rounded-3xl bg-[#EFE3D6]/85 transition-transform duration-500"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-20 -translate-x-2 translate-y-5 -rotate-2 rounded-3xl bg-[#F8F0E7] shadow-sm"
              />

              <div
                style={{ perspective: 1200 }}
                className="relative aspect-[4/4.2] w-full overflow-hidden rounded-3xl bg-[#EFE3D6] shadow-[0_24px_60px_rgba(66,41,31,0.14)]"
              >
                <AnimatePresence mode="sync">
                  <motion.img
                    key={currentSlide.id}
                    src={currentSlide.image}
                    alt={currentSlide.alt}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : { opacity: 0, scale: 1.07, rotateY: 8 }
                    }
                    animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.98, rotateY: -6 }
                    }
                    transition={{
                      opacity: { duration: 0.85, ease: EASE },
                      scale: { duration: 4.8, ease: 'easeOut' },
                      rotateY: { duration: 0.9, ease: EASE },
                    }}
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{
                      objectPosition: currentSlide.objectPosition ?? 'center center',
                    }}
                    loading="eager"
                    fetchPriority="high"
                  />
                </AnimatePresence>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#42291F]/45 to-transparent"
                />
              </div>

              {/* 3D-Elevated Floating Information Card */}
              <motion.div
                style={
                  shouldReduceMotion
                    ? undefined
                    : { transform: 'translateZ(36px)' }
                }
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { y: [0, -5, 0] }
                }
                transition={
                  shouldReduceMotion
                    ? undefined
                    : {
                        duration: 5.5,
                        repeat: Infinity,
                        repeatType: 'mirror',
                        ease: 'easeInOut',
                      }
                }
                className="relative z-30 mx-4 -mt-12 rounded-2xl border border-[#EFE3D6] bg-white px-5 py-4 shadow-[0_18px_42px_rgba(66,41,31,0.14)] sm:mx-0 sm:mt-0 sm:max-w-[275px] lg:absolute lg:-bottom-5 lg:left-6"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide.id}
                    initial={shouldReduceMotion ? undefined : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    <p className="font-editorial text-sm font-semibold text-[#42291F]">
                      {currentSlide.captionTitle}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#947965]">
                      {currentSlide.captionSubtitle}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </TiltCard>
          </Card3DReveal>
        </div>
      </div>
    </section>
  );
}

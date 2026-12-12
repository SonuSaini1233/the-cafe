import { useEffect, useState } from 'react';
import { ArrowRight, Clock, MapPin } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CAFE_INFO, HERO_SLIDES } from '../data/cafeData';
import { AmbientRibbons } from './AmbientRibbons';
import { AmbientVideoBackdrop } from './AmbientVideoBackdrop';
import { TiltCard } from './MotionPrimitives';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SLIDE_INTERVAL_MS = 4800;

const HERO_PEEK_CARDS = [
  {
    id: 'peek-brews',
    tag: 'Signature Brews',
    title: 'Hot & Cold Coffee',
    subtitle: 'From ₹129 · Freshly pulled espresso & chilled blends',
    image:
      'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80',
    href: '#menu',
  },
  {
    id: 'peek-bites',
    tag: 'Freshly Baked',
    title: 'Snacks & Desserts',
    subtitle: 'From ₹219 · Flaky croissants, club bites & chocolate torte',
    image:
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80',
    href: '#menu',
  },
  {
    id: 'peek-space',
    tag: 'Jagatpura, Jaipur',
    title: 'Rooftop & Lounge',
    subtitle: 'Open Daily 11 AM – 11 PM · Near Akshay Patra Temple',
    image: '/images/fika/fika-evening.jpg',
    href: '#reserve',
  },
];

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
      className="relative overflow-hidden bg-[#352118] pt-10 pb-14 text-[#FBF9F4] sm:pt-14 sm:pb-16 lg:pt-16"
    >
      {/* Full-bleed cycling food & coffee background videos */}
      <AmbientVideoBackdrop variant="dark" startIndex={0} />
      <AmbientRibbons variant="dark" className="opacity-70" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Clean, Descriptive Studio Typography */}
          <div className="lg:col-span-6">
            <motion.p
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
              className="text-xs font-medium tracking-[0.22em] text-[#EFE3D6]/75 uppercase"
            >
              Crafted Moments · {CAFE_INFO.neighborhood}
            </motion.p>

            <motion.h1
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2, ease: EASE }}
              className="mt-4 font-editorial text-4xl leading-[1.08] font-semibold tracking-tight text-[#FBF9F4] sm:text-5xl lg:text-[3.6rem]"
            >
              THE FIKA SPOT
              <span className="mt-1.5 block font-normal text-[#EFE3D6]">
                Crafted for your perfect moment.
              </span>
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.34, ease: EASE }}
              className="mt-5 max-w-md text-sm leading-relaxed text-[#EFE3D6]/80 sm:text-base"
            >
              From slow-brewed espresso and chilled signature coffee to warm
              rooftop evenings in Jagatpura—every cup is poured for unhurried
              conversations and familiar company.
            </motion.p>

            {/* Iconic Pill + Circular Arrow CTA matching reference */}
            <motion.div
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.46, ease: EASE }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#menu"
                className="group inline-flex items-center gap-3"
              >
                <span className="inline-flex min-h-[46px] items-center rounded-full border border-[#EFE3D6]/45 px-6 py-2.5 text-xs font-semibold tracking-[0.16em] text-[#FBF9F4] uppercase transition-colors duration-200 group-hover:border-[#EFE3D6] group-hover:bg-[#EFE3D6] group-hover:text-[#352118]">
                  Order Now
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#EFE3D6]/45 text-[#FBF9F4] transition-all duration-200 group-hover:translate-x-1 group-hover:border-[#EFE3D6] group-hover:bg-[#EFE3D6] group-hover:text-[#352118]">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>

              <a
                href="#reserve"
                className="inline-flex min-h-[46px] items-center rounded-full px-4 py-2.5 text-xs font-semibold tracking-wide text-[#EFE3D6]/85 underline-offset-4 transition-colors hover:text-[#FBF9F4] hover:underline"
              >
                Book a Table
              </a>
            </motion.div>

            {/* Subtle Verified Info Strip */}
            <motion.div
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.56, ease: EASE }}
              className="mt-9 flex flex-wrap items-center gap-6 border-t border-white/10 pt-5 text-xs text-[#EFE3D6]/75"
            >
              <span className="inline-flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-[#EFE3D6]" aria-hidden="true" />
                <span>{CAFE_INFO.hoursFull}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#EFE3D6]" aria-hidden="true" />
                <span>Near Akshay Patra Temple</span>
              </span>
            </motion.div>
          </div>

          {/* Right Column: Seamless Studio-Blended Café Photo Showcase */}
          <motion.div
            initial={
              shouldReduceMotion
                ? undefined
                : { opacity: 0, scale: 0.94, y: 16 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.18, ease: EASE }}
            className="relative lg:col-span-6"
          >
            <div className="relative mx-auto aspect-[4/3.8] w-full max-w-lg overflow-hidden rounded-3xl shadow-[0_30px_70px_rgba(18,10,7,0.55)]">
              <AnimatePresence mode="sync">
                <motion.img
                  key={currentSlide.id}
                  src={currentSlide.image}
                  alt={currentSlide.alt}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, scale: 1.07 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    opacity: { duration: 1.0, ease: EASE },
                    scale: { duration: 5.0, ease: 'easeOut' },
                  }}
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{
                    objectPosition: currentSlide.objectPosition ?? 'center center',
                  }}
                  loading="eager"
                  fetchPriority="high"
                />
              </AnimatePresence>

              {/* Soft studio edge vignette blending into dark espresso */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2B1B14]/85 via-transparent to-[#352118]/25"
              />

              {/* Subtle bottom caption */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide.id}
                    initial={shouldReduceMotion ? undefined : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    <p className="font-editorial text-base font-semibold text-[#FBF9F4]">
                      {currentSlide.captionTitle}
                    </p>
                    <p className="mt-0.5 text-xs text-[#EFE3D6]/85">
                      {currentSlide.captionSubtitle}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Peek Cards Strip (matching the reference video's bottom preview cards) */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.62, ease: EASE }}
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3"
        >
          {HERO_PEEK_CARDS.map((card) => (
            <TiltCard key={card.id} maxTilt={4} className="rounded-2xl">
              <a
                href={card.href}
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-[#FBF9F4] p-3.5 text-[#42291F] shadow-[0_14px_34px_rgba(18,10,7,0.28)] transition-all duration-200 hover:-translate-y-1 hover:bg-white"
              >
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#EFE3D6]">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-108"
                    loading="lazy"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="inline-block rounded-md bg-[#F8F0E7] px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#5A3828] uppercase">
                    {card.tag}
                  </span>
                  <h2 className="mt-1 truncate font-editorial text-base font-semibold text-[#42291F]">
                    {card.title}
                  </h2>
                  <p className="mt-0.5 truncate text-[11px] text-[#947965]">
                    {card.subtitle}
                  </p>
                </div>
              </a>
            </TiltCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

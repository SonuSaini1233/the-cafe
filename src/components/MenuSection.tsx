import { useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Leaf,
  ShoppingBag,
} from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  CAFE_INFO,
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
} from '../data/cafeData';
import { AmbientRibbons } from './AmbientRibbons';
import { AmbientVideoBackdrop } from './AmbientVideoBackdrop';
import { FadeUpReveal, KineticHeading, TiltCard } from './MotionPrimitives';

const EASE_FLIP: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All');
  const shouldReduceMotion = useReducedMotion();
  const scrollRef = useRef<HTMLDivElement>(null);

  const filteredItems =
    activeCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const scrollTrack = (direction: 'prev' | 'next') => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = direction === 'next' ? 340 : -340;
    el.scrollBy({ left: distance, behavior: 'smooth' });
  };

  return (
    <section
      id="menu"
      className="relative overflow-hidden bg-[#FBF9F4] py-20 sm:py-24 lg:py-28"
    >
      <AmbientVideoBackdrop variant="light" startIndex={1} />
      <AmbientRibbons variant="light" className="opacity-70" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#EFE3D6]/80 bg-[#FBF9F4]/88 p-5 backdrop-blur-xs sm:flex-row sm:items-end sm:p-6">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#5A3828] uppercase">
              A little something good
            </p>
            <KineticHeading
              text="Made fresh, enjoyed slowly."
              className="mt-2 font-editorial text-3xl font-semibold text-[#42291F] sm:text-4xl"
            />
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#5A3828] sm:text-base">
              Coffee, comfort food and a little something special for your
              favourites.
            </p>
          </div>

          <FadeUpReveal delay={0.1}>
            <a
              href="#reserve"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#42291F] transition-colors hover:text-[#5A3828]"
            >
              <span>Save yourself a seat</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </FadeUpReveal>
        </div>

        {/* Category Filter Tabs + Carousel Arrows */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="no-scrollbar flex items-center gap-1.5 overflow-x-auto rounded-2xl bg-[#F8F0E7] p-1.5 sm:inline-flex"
          >
            {MENU_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative min-h-[40px] shrink-0 rounded-xl px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                    isActive
                      ? 'text-[#42291F]'
                      : 'text-[#947965] hover:text-[#42291F]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="menu-category-pill"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 360, damping: 30 }
                      }
                      className="absolute inset-0 rounded-xl bg-white shadow-[0_2px_8px_rgba(66,41,31,0.06)]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          {/* Horizontal Carousel Controls */}
          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => scrollTrack('prev')}
              aria-label="Scroll menu left"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EFE3D6] bg-white text-[#42291F] transition-colors hover:bg-[#F8F0E7]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack('next')}
              aria-label="Scroll menu right"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EFE3D6] bg-white text-[#42291F] transition-colors hover:bg-[#F8F0E7]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 3D Back-to-Front Rotating Menu Showcase */}
        <div
          ref={scrollRef}
          style={{ perspective: 1400 }}
          className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => {
              const enquiryUrl = `https://wa.me/919512040990?text=${encodeURIComponent(
                `Hello ${CAFE_INFO.name}, I would like to order ${item.name} (${item.priceLabel}).`,
              )}`;

              return (
                <div
                  key={`${activeCategory}-${item.id}`}
                  style={{ perspective: 1400 }}
                  className="w-[270px] shrink-0 snap-start sm:w-[290px] lg:w-[285px]"
                >
                  <motion.article
                    initial={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : {
                            opacity: 0,
                            x: index % 2 === 0 ? -150 : 150,
                            y: 56,
                            rotateY: index % 2 === 0 ? 165 : -165,
                            rotateX: 10,
                            z: -260,
                            scale: 0.65,
                          }
                    }
                    whileInView={
                      shouldReduceMotion
                        ? undefined
                        : {
                            opacity: 1,
                            x: 0,
                            y: 0,
                            rotateY: 0,
                            rotateX: 0,
                            z: 0,
                            scale: 1,
                          }
                    }
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : {
                            opacity: 0,
                            x: -90,
                            rotateY: -120,
                            z: -160,
                            scale: 0.78,
                          }
                    }
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{
                      duration: 1.05,
                      delay: index * 0.12,
                      ease: EASE_FLIP,
                    }}
                    style={{ transformStyle: 'preserve-3d' }}
                    className="relative h-full"
                  >
                    {/* Card Back Face (visible while rotating from back to front) */}
                    {!shouldReduceMotion && (
                      <div
                        aria-hidden="true"
                        style={{
                          backfaceVisibility: 'hidden',
                          transform: 'rotateY(180deg)',
                        }}
                        className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-[#947965]/30 bg-[#5A3828] p-6 text-center text-[#FBF9F4] shadow-xl"
                      >
                        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#EFE3D6]/30 bg-[#42291F]">
                          <Coffee className="h-5 w-5 text-[#EFE3D6]" />
                        </span>
                        <p className="mt-3 font-editorial text-sm font-semibold tracking-wide">
                          The Fika Spot
                        </p>
                        <p className="mt-1 text-[10px] tracking-[0.2em] text-[#EFE3D6]/70 uppercase">
                          Freshly Crafted
                        </p>
                      </div>
                    )}

                    {/* Card Front Face */}
                    <div
                      style={{
                        backfaceVisibility: 'hidden',
                        transformStyle: 'preserve-3d',
                      }}
                      className="h-full"
                    >
                      <TiltCard maxTilt={5} className="h-full rounded-2xl">
                        <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#EFE3D6] bg-white p-3.5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(66,41,31,0.1)]">
                          <div className="aspect-[4/3.6] w-full overflow-hidden rounded-xl bg-[#F8F0E7]">
                            <img
                              src={item.image}
                              alt={item.alt}
                              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                              loading="lazy"
                            />
                          </div>

                          <div className="flex flex-1 flex-col pt-4">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <span className="inline-block rounded-md bg-[#F8F0E7] px-2 py-0.5 text-[10px] font-semibold tracking-wide text-[#5A3828] uppercase">
                                  {item.category}
                                </span>
                                <h3 className="mt-1.5 font-editorial text-lg font-semibold text-[#42291F]">
                                  {item.name}
                                </h3>
                              </div>
                              <span className="shrink-0 rounded-lg bg-[#F8F0E7] px-2.5 py-1 text-sm font-bold text-[#42291F]">
                                {item.priceLabel}
                              </span>
                            </div>

                            <p className="mt-2 flex-1 text-xs leading-relaxed text-[#5A3828]/85 sm:text-sm">
                              {item.description}
                            </p>

                            <div className="mt-4 flex items-center justify-between border-t border-[#EFE3D6]/70 pt-3">
                              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#5A3828]">
                                <Leaf
                                  className="h-3.5 w-3.5 text-[#5A3828]"
                                  aria-hidden="true"
                                />
                                <span>{item.tag}</span>
                              </span>

                              <a
                                href={enquiryUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#5A3828] px-3.5 py-1.5 text-xs font-semibold text-white transition-all duration-200 hover:bg-[#42291F]"
                              >
                                <ShoppingBag
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                <span>Order Now</span>
                              </a>
                            </div>
                          </div>
                        </div>
                      </TiltCard>
                    </div>
                  </motion.article>
                </div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Transparent Editable Sample Note */}
        <p className="mt-4 inline-block rounded-lg bg-[#FBF9F4]/85 px-3 py-1.5 text-xs font-medium text-[#5A3828]">
          All prices shown in INR (inclusive of café preparation;{' '}
          {CAFE_INFO.averageCost}). Tap Order Now to place a quick WhatsApp
          order.
        </p>
      </div>
    </section>
  );
}

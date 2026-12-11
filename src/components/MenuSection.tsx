import { useState } from 'react';
import { ArrowRight, Leaf, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  CAFE_INFO,
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
} from '../data/cafeData';
import { FadeUpReveal, TiltCard } from './MotionPrimitives';

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All');
  const shouldReduceMotion = useReducedMotion();

  const filteredItems =
    activeCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="bg-[#FBF9F4] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <FadeUpReveal>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#947965] uppercase">
              A little something good
            </p>
            <h2 className="mt-2.5 font-editorial text-3xl font-semibold text-[#42291F] sm:text-4xl">
              Made fresh, enjoyed slowly.
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#947965] sm:text-base">
              Coffee, comfort food and a little something special for your
              favourites.
            </p>
          </FadeUpReveal>

          <FadeUpReveal delay={0.1}>
            <a
              href="#reserve"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#5A3828] transition-colors hover:text-[#42291F]"
            >
              <span>Save yourself a seat</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </FadeUpReveal>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="no-scrollbar mt-8 flex items-center gap-1.5 overflow-x-auto rounded-2xl bg-[#F8F0E7] p-1.5 sm:inline-flex"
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

        {/* Menu Cards Grid */}
        <motion.div
          layout={!shouldReduceMotion}
          className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const enquiryUrl = `https://wa.me/919512040990?text=${encodeURIComponent(
                `Hello ${CAFE_INFO.name}, I would like to enquire about ${item.name}.`,
              )}`;

              return (
                <motion.article
                  key={item.id}
                  layout={!shouldReduceMotion}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <TiltCard maxTilt={3.5} className="h-full">
                    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#EFE3D6] bg-white p-3.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(66,41,31,0.08)]">
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F8F0E7]">
                        <img
                          src={item.image}
                          alt={item.alt}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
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
                          <span className="shrink-0 text-xs font-medium text-[#947965]">
                            {item.priceLabel}
                          </span>
                        </div>

                        <p className="mt-2 flex-1 text-xs leading-relaxed text-[#947965] sm:text-sm">
                          {item.description}
                        </p>

                        <div className="mt-4 flex items-center justify-between border-t border-[#EFE3D6]/70 pt-3">
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#947965]">
                            <Leaf className="h-3.5 w-3.5 text-[#5A3828]" aria-hidden="true" />
                            <span>{item.tag}</span>
                          </span>

                          <a
                            href={enquiryUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#5A3828] px-3.5 py-1.5 text-xs font-medium text-white transition-all duration-200 hover:bg-[#42291F]"
                          >
                            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Enquire</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Transparent Editable Sample Note */}
        <p className="mt-6 text-xs text-[#947965]">
          Sample menu highlights shown above ({CAFE_INFO.averageCost}). Exact
          itemized pricing and seasonal specials are available in-café or via
          WhatsApp enquiry.
        </p>
      </div>
    </section>
  );
}

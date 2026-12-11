import { useEffect, useState } from 'react';
import { ArrowRight, Coffee, Menu, X } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { CAFE_INFO } from '../data/cafeData';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-[#EFE3D6] bg-[#FBF9F4]/95 backdrop-blur-sm shadow-[0_2px_16px_rgba(66,41,31,0.04)]'
          : 'border-b border-transparent bg-[#FBF9F4]/85'
      }`}
    >
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 left-3 z-50 rounded-lg bg-[#5A3828] px-4 py-2 text-sm font-medium text-white shadow-md"
      >
        Skip to main content
      </a>

      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        {/* Left: Brand */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 rounded-lg py-1 focus-visible:outline-[#5A3828]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#5A3828] text-[#FBF9F4] transition-transform duration-300 group-hover:scale-105">
            <Coffee className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-editorial text-base font-semibold tracking-tight text-[#42291F]">
              {CAFE_INFO.shortName}
            </span>
            <span className="text-[10px] font-semibold tracking-[0.18em] text-[#947965] uppercase">
              {CAFE_INFO.subtitle}
            </span>
          </span>
        </a>

        {/* Center: Desktop Nav Links */}
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative text-sm font-medium text-[#5A3828]/85 transition-colors hover:text-[#42291F] after:absolute after:bottom-[-4px] after:left-0 after:h-[1.5px] after:w-0 after:bg-[#5A3828] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#reserve"
            className="group hidden items-center gap-2 rounded-xl bg-[#5A3828] px-4 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[#42291F] sm:inline-flex"
          >
            <span>Book a Table</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#EFE3D6] bg-white text-[#42291F] transition-colors hover:bg-[#F8F0E7] md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#EFE3D6] bg-[#FBF9F4] md:hidden"
          >
            <div className="mx-auto max-w-6xl space-y-2 px-4 py-4 sm:px-6">
              <ul className="space-y-1">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-xl px-3 py-2.5 text-base font-medium text-[#42291F] transition-colors hover:bg-[#F8F0E7]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <a
                  href="#reserve"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#5A3828] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[#42291F]"
                >
                  <span>Book a Table</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

import { Coffee, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="bg-[#42291F] text-[#EFE3D6]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#5A3828] text-[#FBF9F4]">
                <Coffee className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-editorial text-lg font-semibold text-[#FBF9F4]">
                {CAFE_INFO.name}
              </span>
            </a>

            <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#EFE3D6]/75">
              Thoughtful coffee, fresh café bites, and a warm corner in the
              heart of Jagatpura, Jaipur.
            </p>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={CAFE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message The Fika Spot Cafe on WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#5A3828] text-[#FBF9F4] transition-colors hover:bg-[#947965]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={CAFE_INFO.phoneHref}
                aria-label="Call The Fika Spot Cafe"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#5A3828] text-[#FBF9F4] transition-colors hover:bg-[#947965]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={CAFE_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open The Fika Spot Cafe in Google Maps"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#5A3828] text-[#FBF9F4] transition-colors hover:bg-[#947965]"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#FBF9F4] uppercase">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-[#EFE3D6]/80">
              <li>
                <a href="#about" className="transition-colors hover:text-white">
                  Our story
                </a>
              </li>
              <li>
                <a href="#menu" className="transition-colors hover:text-white">
                  Menu
                </a>
              </li>
              <li>
                <a href="#gallery" className="transition-colors hover:text-white">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#reserve" className="transition-colors hover:text-white">
                  Reservations
                </a>
              </li>
            </ul>
          </div>

          {/* From the Menu */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#FBF9F4] uppercase">
              From the menu
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-[#EFE3D6]/80">
              <li>
                <a href="#menu" className="transition-colors hover:text-white">
                  Hot Coffee &amp; Espresso
                </a>
              </li>
              <li>
                <a href="#menu" className="transition-colors hover:text-white">
                  Cold Coffee &amp; Coolers
                </a>
              </li>
              <li>
                <a href="#menu" className="transition-colors hover:text-white">
                  Artisanal Teas
                </a>
              </li>
              <li>
                <a href="#menu" className="transition-colors hover:text-white">
                  Snacks &amp; Desserts
                </a>
              </li>
            </ul>
          </div>

          {/* Come By */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#FBF9F4] uppercase">
              Come by
            </h3>
            <div className="mt-4 space-y-2 text-xs leading-relaxed text-[#EFE3D6]/80">
              <p>
                {CAFE_INFO.addressLine1}, {CAFE_INFO.addressLine2}
              </p>
              <p>{CAFE_INFO.addressLine3}</p>
              <p>
                <a
                  href={CAFE_INFO.phoneHref}
                  className="transition-colors hover:text-white"
                >
                  {CAFE_INFO.phoneDisplay}
                </a>
              </p>
              <p>{CAFE_INFO.hoursFull}</p>
            </div>
          </div>
        </div>

        {/* Bottom Divider & Copyright */}
        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-[11px] text-[#EFE3D6]/60 sm:flex-row sm:items-center">
          <p>
            &copy; {CURRENT_YEAR} {CAFE_INFO.name},{' '}
            {CAFE_INFO.neighborhood}.
          </p>
          <p>Made for slow mornings &amp; warm company.</p>
        </div>
      </div>
    </footer>
  );
}

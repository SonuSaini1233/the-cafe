import { ArrowRight, Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import { FadeUpReveal } from './MotionPrimitives';

export function LocationSection() {
  return (
    <section id="contact" className="bg-[#FBF9F4] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeUpReveal>
          <p className="text-[11px] font-semibold tracking-[0.18em] text-[#947965] uppercase">
            Come find us
          </p>
          <h2 className="mt-2.5 font-editorial text-3xl font-semibold text-[#42291F] sm:text-4xl">
            Your table is just around the corner.
          </h2>
        </FadeUpReveal>

        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Verified Contact Info & Actions */}
          <FadeUpReveal className="space-y-6 lg:col-span-5">
            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F8F0E7] text-[#5A3828]">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-sans text-sm font-semibold text-[#42291F]">
                  Find us
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#947965]">
                  {CAFE_INFO.addressLine1}
                  <br />
                  {CAFE_INFO.addressLine2}
                  <br />
                  {CAFE_INFO.addressLine3}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F8F0E7] text-[#5A3828]">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-sans text-sm font-semibold text-[#42291F]">
                  Say hello
                </h3>
                <a
                  href={CAFE_INFO.phoneHref}
                  className="mt-1 inline-block text-sm text-[#947965] transition-colors hover:text-[#42291F]"
                >
                  {CAFE_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F8F0E7] text-[#5A3828]">
                <Clock className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-sans text-sm font-semibold text-[#42291F]">
                  Opening Hours
                </h3>
                <p className="mt-1 text-sm text-[#947965]">
                  {CAFE_INFO.hoursFull}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={CAFE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#F8F0E7] px-5 py-2.5 text-sm font-medium text-[#42291F] transition-colors hover:bg-[#EFE3D6]"
              >
                <MessageCircle className="h-4 w-4 text-[#5A3828]" aria-hidden="true" />
                <span>Contact Us</span>
              </a>

              <a
                href={CAFE_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#EFE3D6] bg-white px-5 py-2.5 text-sm font-medium text-[#42291F] transition-colors hover:bg-[#F8F0E7]"
              >
                <span>Get Directions</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </FadeUpReveal>

          {/* Right: Real Embedded Google Map */}
          <FadeUpReveal delay={0.12} className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#EFE3D6] bg-[#F8F0E7] shadow-[0_14px_36px_rgba(66,41,31,0.06)]">
              <iframe
                title="Google Map location for The Fika Spot Cafe, Jagatpura, Jaipur"
                src={CAFE_INFO.mapsEmbedUrl}
                className="h-[340px] w-full border-0 sm:h-[380px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </FadeUpReveal>
        </div>
      </div>
    </section>
  );
}

export function FinalCTASection() {
  return (
    <section className="bg-[#F8F0E7] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeUpReveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#EFE3D6] bg-white px-7 py-10 shadow-[0_12px_34px_rgba(66,41,31,0.04)] sm:px-10 md:flex-row md:items-center">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#947965] uppercase">
                Your next coffee break starts here
              </p>
              <h2 className="mt-2 font-editorial text-2xl font-semibold text-[#42291F] sm:text-3xl">
                Make room for little moments.
              </h2>
              <p className="mt-2 text-sm text-[#947965]">
                Good coffee, good company and a place to feel at home.
              </p>
            </div>

            <a
              href="#reserve"
              className="group inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-xl bg-[#5A3828] px-6 py-3 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#42291F]"
            >
              <span>Book a Table</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </FadeUpReveal>
      </div>
    </section>
  );
}

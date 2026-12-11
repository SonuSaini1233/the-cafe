import { Star } from 'lucide-react';
import {
  CAFE_INFO,
  GALLERY_ITEMS,
  SAMPLE_TESTIMONIALS,
} from '../data/cafeData';
import { Card3DReveal, KineticHeading, TiltCard } from './MotionPrimitives';

export function GallerySection() {
  return (
    <section id="gallery" className="bg-[#F8F0E7] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.18em] text-[#947965] uppercase">
            A look inside
          </p>
          <KineticHeading
            text="The little moments are the big ones."
            className="mt-2.5 font-editorial text-3xl font-semibold text-[#42291F] sm:text-4xl"
          />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GALLERY_ITEMS.map((item, index) => (
            <Card3DReveal key={item.id} delay={0.07 * index} angle={24}>
              <TiltCard maxTilt={5} className="rounded-2xl">
                <figure className="group relative overflow-hidden rounded-2xl bg-[#EFE3D6] shadow-[0_14px_34px_rgba(66,41,31,0.08)]">
                  <div className={`${item.aspectClass} w-full overflow-hidden`}>
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                      loading="lazy"
                    />
                  </div>
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#42291F]/85 via-[#42291F]/35 to-transparent p-4 text-[#FBF9F4] opacity-95 transition-opacity duration-300">
                    <p className="font-editorial text-sm font-semibold">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-[#EFE3D6]">{item.caption}</p>
                  </figcaption>
                </figure>
              </TiltCard>
            </Card3DReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section className="bg-[#FBF9F4] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#947965] uppercase">
              Neighbourhood voices
            </p>
            <KineticHeading
              text="Don't just take our word for it."
              className="mt-2.5 font-editorial text-3xl font-semibold text-[#42291F] sm:text-4xl"
            />
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#EFE3D6] bg-white px-4 py-2 text-xs font-medium text-[#5A3828]">
            <Star
              className="h-3.5 w-3.5 fill-[#5A3828] text-[#5A3828]"
              aria-hidden="true"
            />
            <span>{CAFE_INFO.ratingSummary}</span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {SAMPLE_TESTIMONIALS.map((item, index) => (
            <Card3DReveal key={item.id} delay={0.08 * index} angle={20}>
              <TiltCard maxTilt={4} className="h-full rounded-2xl">
                <article className="flex h-full flex-col justify-between rounded-2xl border border-[#EFE3D6] bg-white p-6 shadow-[0_10px_28px_rgba(66,41,31,0.04)]">
                  <div>
                    <span className="inline-block rounded-md bg-[#F8F0E7] px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#947965] uppercase">
                      Editable Sample
                    </span>
                    <p className="mt-4 text-sm leading-relaxed text-[#42291F]">
                      {item.quote}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#EFE3D6]/70 pt-4">
                    <p className="text-xs font-semibold text-[#42291F]">
                      {item.author}
                    </p>
                    <p className="text-[11px] text-[#947965]">{item.role}</p>
                  </div>
                </article>
              </TiltCard>
            </Card3DReveal>
          ))}
        </div>

        <p className="mt-5 text-xs text-[#947965]">
          Note: The three cards above are editable sample placeholders rather
          than fabricated customer quotes. Public listings for{' '}
          {CAFE_INFO.name} highlight its cozy ambiance, family-friendly seating,
          and {CAFE_INFO.ratingSummary}.
        </p>
      </div>
    </section>
  );
}

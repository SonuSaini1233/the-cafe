import { ArrowRight } from 'lucide-react';
import { FadeUpReveal, TiltCard } from './MotionPrimitives';

export function ExperienceSection() {
  return (
    <section className="bg-[#5A3828] py-20 text-[#FBF9F4] sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeUpReveal>
          <p className="text-[11px] font-semibold tracking-[0.18em] text-[#EFE3D6]/75 uppercase">
            A reason to drop by
          </p>
          <h2 className="mt-2.5 font-editorial text-3xl font-semibold text-[#FBF9F4] sm:text-4xl">
            A little extra with your usual.
          </h2>
        </FadeUpReveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* Card 1: Prominent Photo Card with 3D Tilt */}
          <FadeUpReveal delay={0.05}>
            <TiltCard maxTilt={4} className="h-full">
              <div className="group relative flex min-h-[320px] flex-col justify-end overflow-hidden rounded-2xl bg-[#42291F] p-6">
                <img
                  src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=85"
                  alt="Signature freshly brewed coffee served in a warm ceramic cup"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#42291F] via-[#42291F]/55 to-transparent"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <span className="inline-block rounded-full bg-[#FBF9F4] px-3 py-1 text-[11px] font-semibold text-[#42291F]">
                    Signature Coffee
                  </span>
                  <h3 className="mt-3 font-editorial text-2xl font-semibold text-[#FBF9F4]">
                    Crafted Espresso &amp; Cold Brews
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#EFE3D6]/90">
                    Balanced pours, velvety milk, and chilled house specials
                    prepared fresh to order.
                  </p>
                </div>
              </div>
            </TiltCard>
          </FadeUpReveal>

          {/* Card 2: Everyday Favourites */}
          <FadeUpReveal delay={0.14}>
            <div className="flex h-full min-h-[320px] flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.08] p-6 transition-colors duration-300 hover:bg-white/[0.12]">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#EFE3D6]/75 uppercase">
                  Daily comfort
                </p>
                <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#FBF9F4]">
                  Everyday Favourites
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#EFE3D6]/85">
                  Warm café classics, crisp sandwiches, and quick bites made to
                  pair effortlessly with long conversations.
                </p>
              </div>

              <a
                href="#menu"
                className="group mt-8 flex items-center justify-between rounded-xl bg-[#EFE3D6] px-4 py-3 text-xs font-semibold text-[#42291F] transition-colors hover:bg-[#FBF9F4]"
              >
                <span>See what&apos;s brewing</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </FadeUpReveal>

          {/* Card 3: Something Sweet */}
          <FadeUpReveal delay={0.22}>
            <div className="flex h-full min-h-[320px] flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.08] p-6 transition-colors duration-300 hover:bg-white/[0.12]">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#EFE3D6]/75 uppercase">
                  The sweet finish
                </p>
                <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#FBF9F4]">
                  Something Sweet
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#EFE3D6]/85">
                  Freshly plated cakes, flaky pastries, and chocolate treats for
                  that well-earned afternoon pause.
                </p>
              </div>

              <a
                href="#menu"
                className="group mt-8 flex items-center justify-between rounded-xl bg-[#EFE3D6] px-4 py-3 text-xs font-semibold text-[#42291F] transition-colors hover:bg-[#FBF9F4]"
              >
                <span>Explore desserts</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </FadeUpReveal>
        </div>
      </div>
    </section>
  );
}

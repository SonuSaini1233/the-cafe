import { ArrowRight } from 'lucide-react';
import { AmbientRibbons } from './AmbientRibbons';
import { AmbientVideoBackdrop } from './AmbientVideoBackdrop';
import { Card3DReveal, KineticHeading, TiltCard } from './MotionPrimitives';

export function ExperienceSection() {
  return (
    <section className="relative overflow-hidden bg-[#5A3828] py-20 text-[#FBF9F4] sm:py-24 lg:py-28">
      <AmbientVideoBackdrop variant="dark" startIndex={2} />
      <AmbientRibbons variant="dark" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.18em] text-[#EFE3D6]/75 uppercase">
            A reason to drop by
          </p>
          <KineticHeading
            text="A little extra with your usual."
            className="mt-2.5 font-editorial text-3xl font-semibold text-[#FBF9F4] sm:text-4xl"
          />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Card 1: Prominent Photo Card with 3D Travel + Swing-In */}
          <Card3DReveal delay={0.05} angle={42} offsetX={-120}>
            <TiltCard maxTilt={5.5} className="h-full rounded-2xl">
              <div className="group relative flex min-h-[340px] h-full flex-col justify-end overflow-hidden rounded-2xl border border-white/10 bg-[#42291F] p-6 shadow-[0_20px_48px_rgba(30,17,12,0.3)]">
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
          </Card3DReveal>

          {/* Card 2: Everyday Favourites */}
          <Card3DReveal delay={0.14} angle={36} offsetX={90}>
            <TiltCard maxTilt={5} className="h-full rounded-2xl">
              <div className="flex h-full min-h-[340px] flex-col justify-between rounded-2xl border border-white/12 bg-white/[0.08] p-6 shadow-[0_18px_40px_rgba(30,17,12,0.2)] transition-colors duration-300 hover:border-[#EFE3D6]/30 hover:bg-white/[0.12]">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#EFE3D6]/75 uppercase">
                    Daily comfort
                  </p>
                  <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#FBF9F4]">
                    Everyday Favourites
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#EFE3D6]/85">
                    Warm café classics, crisp sandwiches, and quick bites made
                    to pair effortlessly with long conversations.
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
            </TiltCard>
          </Card3DReveal>

          {/* Card 3: Something Sweet */}
          <Card3DReveal delay={0.22} angle={-42} offsetX={140}>
            <TiltCard maxTilt={5} className="h-full rounded-2xl">
              <div className="flex h-full min-h-[340px] flex-col justify-between rounded-2xl border border-white/12 bg-white/[0.08] p-6 shadow-[0_18px_40px_rgba(30,17,12,0.2)] transition-colors duration-300 hover:border-[#EFE3D6]/30 hover:bg-white/[0.12]">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#EFE3D6]/75 uppercase">
                    The sweet finish
                  </p>
                  <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#FBF9F4]">
                    Something Sweet
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#EFE3D6]/85">
                    Freshly plated cakes, flaky pastries, and chocolate treats
                    for that well-earned afternoon pause.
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
            </TiltCard>
          </Card3DReveal>
        </div>
      </div>
    </section>
  );
}

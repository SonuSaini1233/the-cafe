import { Coffee, HeartHandshake, Leaf, Sofa } from 'lucide-react';
import { ClipReveal, FadeUpReveal, ParallaxFrame, TiltCard } from './MotionPrimitives';

const ABOUT_HIGHLIGHTS = [
  {
    icon: Coffee,
    title: 'Freshly brewed coffee',
    description: 'Thoughtfully prepared cups, made to order.',
  },
  {
    icon: Leaf,
    title: 'Fresh ingredients',
    description: 'Wholesome flavours in every bite and sip.',
  },
  {
    icon: Sofa,
    title: 'Cozy atmosphere',
    description: 'A calm, welcoming seat waiting for you.',
  },
  {
    icon: HeartHandshake,
    title: 'Friendly service',
    description: 'A familiar hello on every visit.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="bg-[#F8F0E7] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Left: 3D-Layered Photographic Collage + Coffee-Brown Note Card */}
        <div className="grid grid-cols-12 gap-4 lg:col-span-6">
          <div className="col-span-7">
            <ClipReveal>
              <TiltCard maxTilt={4} className="rounded-2xl">
                <ParallaxFrame
                  offset={16}
                  className="aspect-[3/4.2] w-full rounded-2xl bg-[#EFE3D6] shadow-[0_14px_34px_rgba(66,41,31,0.08)]"
                >
                  <img
                    src="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=85"
                    alt="Barista pouring latte art into a green ceramic cup"
                    className="h-[108%] w-full object-cover"
                    loading="lazy"
                  />
                </ParallaxFrame>
              </TiltCard>
            </ClipReveal>
          </div>

          <div className="col-span-5 flex flex-col justify-between gap-4">
            <ClipReveal delay={0.12}>
              <TiltCard maxTilt={5} className="rounded-2xl">
                <div className="aspect-[4/3.6] w-full overflow-hidden rounded-2xl bg-[#EFE3D6] shadow-[0_12px_28px_rgba(66,41,31,0.08)]">
                  <img
                    src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=700&q=80"
                    alt="Warm coffee cups shared over a wooden café table"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </TiltCard>
            </ClipReveal>

            <FadeUpReveal delay={0.2}>
              <TiltCard maxTilt={6} className="rounded-2xl">
                <div className="rounded-2xl bg-[#5A3828] p-5 text-[#FBF9F4] shadow-[0_14px_32px_rgba(66,41,31,0.14)] sm:p-6">
                  <p className="font-editorial text-lg font-semibold leading-snug">
                    A seat for you
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#EFE3D6]">
                    Come as you are. Stay as long as you like.
                  </p>
                </div>
              </TiltCard>
            </FadeUpReveal>
          </div>
        </div>

        {/* Right: Story & Highlights */}
        <div className="lg:col-span-6">
          <FadeUpReveal>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#947965] uppercase">
              A good cup, a good feeling
            </p>
            <h2 className="mt-3 font-editorial text-3xl leading-tight font-semibold text-[#42291F] sm:text-4xl">
              A little corner for the moments in between.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#5A3828]/85">
              The Fika Spot brings together a simple love for everyday food, a
              little more special. A welcoming neighbourhood café where good
              conversations and a warm atmosphere come together.
            </p>
            <p className="mt-3.5 text-base leading-relaxed text-[#947965]">
              Whether it&apos;s your first coffee of the day or an unhurried
              evening catch-up in Jagatpura, there&apos;s always room at our
              table.
            </p>
          </FadeUpReveal>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {ABOUT_HIGHLIGHTS.map((item, index) => {
              const Icon = item.icon;
              return (
                <FadeUpReveal key={item.title} delay={0.08 * (index + 1)}>
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EFE3D6]/75 text-[#5A3828]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-sans text-sm font-semibold text-[#42291F]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#947965]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </FadeUpReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

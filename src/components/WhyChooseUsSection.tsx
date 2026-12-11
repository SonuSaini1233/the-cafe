import { Armchair, Coffee, HeartHandshake, Sparkles } from 'lucide-react';
import { Card3DReveal, KineticHeading } from './MotionPrimitives';

const FEATURES = [
  {
    icon: Coffee,
    title: 'Quality Coffee',
    description:
      'Carefully brewed espresso, cold coffee, and teas crafted for every cup.',
  },
  {
    icon: Sparkles,
    title: 'Cozy Environment',
    description:
      'Warm lighting, calm music, and a welcoming neighbourhood vibe.',
  },
  {
    icon: Armchair,
    title: 'Comfortable Seating',
    description:
      'Settle in for a quiet solo pause, family outing, or unhurried catch-up.',
  },
  {
    icon: HeartHandshake,
    title: 'Friendly Service',
    description:
      'Attentive, warm hospitality that makes every visit feel familiar.',
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="bg-[#FBF9F4] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold tracking-[0.18em] text-[#947965] uppercase">
            Our promise to you
          </p>
          <KineticHeading
            text="A good café is more than the coffee."
            className="mt-2.5 font-editorial text-3xl font-semibold text-[#42291F] sm:text-4xl"
          />
          <p className="mt-3 text-sm leading-relaxed text-[#947965] sm:text-base">
            It&apos;s the little details that make you want to stay for one more
            cup.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card3DReveal key={feature.title} delay={0.07 * index} angle={18}>
                <div className="border-t border-[#EFE3D6] pt-6">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F8F0E7] text-[#5A3828]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-sans text-base font-semibold text-[#42291F]">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#947965] sm:text-sm">
                    {feature.description}
                  </p>
                </div>
              </Card3DReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

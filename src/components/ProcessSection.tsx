import {SITE_CONFIG} from '../data/siteContent';
import {FadeInSection} from './FadeInSection';

export function ProcessSection() {
  return (
    <section
      id="process"
      className="border-b border-white/8 bg-[#0A0A0A] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              How It Works
            </h2>
            <p className="mt-2 text-sm text-neutral-400 sm:text-base">
              A clear, four-step editing workflow from raw upload to final delivery.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SITE_CONFIG.processSteps.map((item) => (
              <div
                key={item.step}
                className="flex flex-col rounded-xl border border-white/8 bg-[#141414] p-6 transition-all duration-200 hover:border-[#F5A623]/40 hover:shadow-[0_8px_24px_rgba(245,166,35,0.08)]"
              >
                <span className="font-display text-3xl font-extrabold tabular-nums text-[#F5A623]">
                  {item.step}
                </span>
                <h3 className="mt-4 font-display text-base font-bold leading-snug text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}

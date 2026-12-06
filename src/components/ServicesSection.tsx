import {Heart, Megaphone, Smartphone, Sparkles, Youtube} from 'lucide-react';
import {SITE_CONFIG} from '../data/siteContent';
import {FadeInSection} from './FadeInSection';

const ICON_MAP = {
  Smartphone,
  Youtube,
  Megaphone,
  Heart,
  Sparkles,
};

export function ServicesSection() {
  return (
    <section
      id="services"
      className="border-b border-white/8 bg-[#0A0A0A] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Editing Services
            </h2>
            <p className="mt-2 text-sm text-neutral-400 sm:text-base">
              Tailored post-production built for reach, retention, and brand impact.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {SITE_CONFIG.services.map((service) => {
              const IconComponent = ICON_MAP[service.icon];
              return (
                <article
                  key={service.id}
                  className="group flex flex-col rounded-xl border border-white/8 bg-[#141414] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F5A623]/45 hover:shadow-[0_8px_28px_rgba(245,166,35,0.1)]"
                >
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F5A623]/12 text-[#F5A623] transition-colors duration-200 group-hover:bg-[#F5A623] group-hover:text-[#0A0A0A]">
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-sm font-bold leading-snug text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                    {service.description}
                  </p>
                </article>
              );
            })}
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}

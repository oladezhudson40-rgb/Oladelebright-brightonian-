import {Quote} from 'lucide-react';
import {SITE_CONFIG} from '../data/siteContent';
import {FadeInSection} from './FadeInSection';

export function TestimonialsSection() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="border-b border-white/8 bg-[#0A0A0A] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="max-w-2xl">
            <h2
              id="testimonials-heading"
              className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Client Testimonials
            </h2>
            <p className="mt-2 text-sm text-neutral-400 sm:text-base">
              Feedback from creators and brands we partner with.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SITE_CONFIG.testimonials.map((item) => (
              <figure
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-white/8 bg-[#141414] p-6 transition-all duration-200 hover:border-[#F5A623]/35"
              >
                <div>
                  <Quote className="h-6 w-6 text-[#F5A623]/75" aria-hidden="true" />
                  <blockquote className="mt-4 text-base leading-relaxed text-neutral-200">
                    “{item.quote}”
                  </blockquote>
                </div>

                <figcaption className="mt-6 border-t border-white/8 pt-4">
                  <p className="font-display text-sm font-bold text-white">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-xs text-neutral-400">{item.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}

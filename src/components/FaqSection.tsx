import {ChevronDown} from 'lucide-react';
import {useState} from 'react';
import {SITE_CONFIG} from '../data/siteContent';
import {FadeInSection} from './FadeInSection';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(SITE_CONFIG.faqs[0]?.id ?? null);

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="border-b border-white/8 bg-[#0A0A0A] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="text-left sm:text-center">
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm text-neutral-400 sm:text-base">
              Quick answers on turnaround, revisions, file delivery, and payment.
            </p>
          </div>

          <div className="mt-8 space-y-3">
            {SITE_CONFIG.faqs.map((faq) => {
              const isOpen = openId === faq.id;
              const panelId = `${faq.id}-panel`;
              return (
                <div
                  key={faq.id}
                  className={`overflow-hidden rounded-xl border transition-colors duration-200 ${
                    isOpen
                      ? 'border-[#F5A623]/45 bg-[#141414]'
                      : 'border-white/8 bg-[#141414] hover:border-white/20'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleFaq(faq.id)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-display text-sm font-bold text-white sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#F5A623] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      className="border-t border-white/8 px-5 pb-5 pt-3 text-sm leading-relaxed text-neutral-300"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}

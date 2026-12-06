import {User} from 'lucide-react';
import {useState} from 'react';
import {SITE_CONFIG} from '../data/siteContent';
import {FadeInSection} from './FadeInSection';

export function AboutSection() {
  const [photoError, setPhotoError] = useState(false);

  return (
    <section
      id="about"
      className="border-b border-white/8 bg-[#0A0A0A] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Portrait photo in rounded frame with gold border */}
            <div className="mx-auto w-full max-w-xs sm:max-w-sm lg:col-span-5 lg:max-w-none">
              <div className="relative aspect-square overflow-hidden rounded-2xl border-2 border-[#F5A623] bg-[#141414] shadow-[0_0_36px_rgba(245,166,35,0.14)]">
                {!photoError ? (
                  <img
                    src={SITE_CONFIG.about.photoUrl}
                    alt={`${SITE_CONFIG.ownerName}, video editor behind Brightonain`}
                    referrerPolicy="no-referrer"
                    onError={() => setPhotoError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#141414] p-6 text-center">
                    <User className="mb-3 h-12 w-12 text-[#F5A623]" />
                    <p className="font-display text-sm font-semibold text-white">
                      {SITE_CONFIG.ownerName}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Bio & Tool Badges */}
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#F5A623]">
                About the Editor · {SITE_CONFIG.location}
              </p>

              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {SITE_CONFIG.about.heading}
              </h2>

              <p className="mt-4 text-lg leading-relaxed text-white sm:text-xl">
                {SITE_CONFIG.about.bio}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-neutral-400 sm:text-base">
                {SITE_CONFIG.about.secondaryBio}
              </p>

              {/* Row of editing tool badges */}
              <div className="mt-7">
                <p className="text-xs font-medium text-neutral-400">
                  Primary Editing Tool
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {SITE_CONFIG.about.tools.map((tool) => (
                    <span
                      key={tool}
                      className="inline-flex items-center rounded-lg border border-white/12 bg-[#141414] px-3.5 py-2 text-xs font-semibold text-neutral-200 transition-colors hover:border-[#F5A623]/45 hover:text-white sm:text-sm"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}

import {Play} from 'lucide-react';
import {useState} from 'react';
import {type BeforeAfterItem, SITE_CONFIG} from '../data/siteContent';
import {getYouTubeThumbnailUrl} from '../utils/videoEmbed';
import {FadeInSection} from './FadeInSection';
import {VideoModal} from './VideoModal';

export function BeforeAfterSection() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [selectedItem, setSelectedItem] = useState<BeforeAfterItem | null>(null);

  return (
    <section
      aria-labelledby="before-after-heading"
      className="border-b border-white/8 bg-[#0A0A0A] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="max-w-2xl">
            <h2
              id="before-after-heading"
              className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Before &amp; After
            </h2>
            <p className="mt-2 text-sm text-neutral-400 sm:text-base">
              See the difference intentional pacing, color grading, and sound design make.
            </p>
          </div>

          <div className="mt-8 max-w-2xl">
            {SITE_CONFIG.beforeAfter.map((item) => {
              const thumbnailSrc =
                item.previewImage || getYouTubeThumbnailUrl(item.videoUrl) || '';
              const hasImage = Boolean(thumbnailSrc) && !failedImages[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="group flex w-full flex-col overflow-hidden rounded-xl border border-white/8 bg-[#141414] text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F5A623]/50 hover:shadow-[0_10px_30px_rgba(245,166,35,0.12)]"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-[#0F0F0F]">
                    {hasImage ? (
                      <img
                        src={thumbnailSrc}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({...prev, [item.id]: true}))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#181818] text-xs text-neutral-400">
                        Talking Head: Before &amp; After
                      </div>
                    )}

                    {/* Contrast scrim */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/15 transition-opacity duration-200 group-hover:opacity-90"
                    />

                    {/* Gold play button overlay */}
                    <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#F5A623]/60 bg-[#0A0A0A]/80 text-[#F5A623] backdrop-blur-sm transition-all duration-200 group-hover:scale-105 group-hover:bg-[#F5A623] group-hover:text-[#0A0A0A] group-hover:shadow-[0_0_24px_rgba(245,166,35,0.5)]">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>
                  </div>

                  <div className="p-5 sm:p-6">
                    <h3 className="font-display text-lg font-bold text-white transition-colors group-hover:text-[#F5A623]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                      {item.caption}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </FadeInSection>
      </div>

      <VideoModal
        video={
          selectedItem
            ? {
                title: selectedItem.title,
                subtitle: 'Before & After Showcase',
                footerText: selectedItem.caption,
                videoUrl: selectedItem.videoUrl,
                thumbnail:
                  !failedImages[selectedItem.id]
                    ? selectedItem.previewImage ||
                      getYouTubeThumbnailUrl(selectedItem.videoUrl) ||
                      undefined
                    : undefined,
              }
            : null
        }
        onClose={() => setSelectedItem(null)}
      />
    </section>
  );
}

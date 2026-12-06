import {Film, Play} from 'lucide-react';
import {useState} from 'react';
import {
  type PortfolioCategory,
  type PortfolioItem,
  type ServiceId,
  SITE_CONFIG,
} from '../data/siteContent';
import {getYouTubeThumbnailUrl} from '../utils/videoEmbed';
import {FadeInSection} from './FadeInSection';
import {VideoModal} from './VideoModal';

interface PortfolioSectionProps {
  onSelectServiceForQuote: (service: ServiceId) => void;
}

const CATEGORY_TO_SERVICE: Record<Exclude<PortfolioCategory, 'All'>, ServiceId> = {
  'Social Media': 'Social Media Videos (Reels, TikTok, Shorts)',
  YouTube: 'YouTube Video Editing',
  Adverts: 'Business Adverts & Promo Videos',
  Weddings: 'Wedding & Event Videos',
  'AI Videos': 'AI Videos',
};

function CustomCardVisual({type}: {type: 'ai-reel' | 'vertical-creator'}) {
  if (type === 'ai-reel') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#17130C] via-[#121212] to-[#0A0A0A]">
        <svg
          viewBox="0 0 400 225"
          className="h-full w-full opacity-90"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="aiGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F5A623" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#0A0A0A" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="225" fill="#101010" />
          <circle cx="200" cy="112" r="98" fill="url(#aiGlow)" />
          <g stroke="#F5A623" strokeOpacity="0.35" strokeWidth="1" fill="none">
            <rect x="44" y="34" width="312" height="157" rx="10" />
            <line x1="44" y1="154" x2="356" y2="154" />
            <path d="M74 114 C120 65, 165 145, 210 96 C255 48, 290 132, 330 88" strokeWidth="2" strokeOpacity="0.7" />
          </g>
          <g fill="#F5A623" fillOpacity="0.65">
            <circle cx="74" cy="114" r="3.5" />
            <circle cx="210" cy="96" r="4" />
            <circle cx="330" cy="88" r="3.5" />
            <rect x="64" y="167" width="44" height="6" rx="2" />
            <rect x="116" y="167" width="84" height="6" rx="2" fillOpacity="0.4" />
            <rect x="208" y="167" width="64" height="6" rx="2" fillOpacity="0.85" />
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#161616] via-[#12100C] to-[#0A0A0A]">
      <svg
        viewBox="0 0 400 225"
        className="h-full w-full opacity-90"
        aria-hidden="true"
      >
        <rect width="400" height="225" fill="#111111" />
        <rect x="148" y="20" width="104" height="185" rx="14" fill="#1A1712" stroke="#F5A623" strokeOpacity="0.45" strokeWidth="1.5" />
        <rect x="160" y="36" width="80" height="106" rx="6" fill="#0E0E0E" />
        <rect x="160" y="152" width="80" height="10" rx="3" fill="#F5A623" fillOpacity="0.8" />
        <rect x="168" y="168" width="64" height="7" rx="3" fill="#FFFFFF" fillOpacity="0.35" />
        <g stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="1">
          <line x1="36" y1="68" x2="124" y2="68" />
          <line x1="36" y1="92" x2="112" y2="92" />
          <line x1="276" y1="132" x2="364" y2="132" />
          <line x1="286" y1="156" x2="364" y2="156" />
        </g>
      </svg>
    </div>
  );
}

export function PortfolioSection({onSelectServiceForQuote}: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const availableCategories = SITE_CONFIG.portfolioCategories.filter(
    (category) =>
      category === 'All' ||
      SITE_CONFIG.portfolioItems.some((item) => item.category === category)
  );

  const filteredItems =
    activeCategory === 'All'
      ? SITE_CONFIG.portfolioItems
      : SITE_CONFIG.portfolioItems.filter((item) => item.category === activeCategory);

  return (
    <section
      id="work"
      className="border-b border-white/8 bg-[#0A0A0A] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Selected Work
              </h2>
              <p className="mt-2 text-sm text-neutral-400 sm:text-base">
                Browse sample edits across formats. Click any project to preview.
              </p>
            </div>

            {/* Category filter buttons */}
            <div
              role="tablist"
              aria-label="Filter portfolio by video category"
              className="flex flex-wrap gap-2"
            >
              {availableCategories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-all duration-200 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#F5A623] text-[#0A0A0A] shadow-[0_0_16px_rgba(245,166,35,0.3)]'
                        : 'border border-white/10 bg-[#141414] text-neutral-300 hover:border-[#F5A623]/40 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Portfolio grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => {
              const thumbnailSrc =
                item.thumbnail || getYouTubeThumbnailUrl(item.videoUrl) || undefined;
              const showImage = Boolean(thumbnailSrc) && !failedImages[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="group flex flex-col overflow-hidden rounded-xl border border-white/8 bg-[#141414] text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F5A623]/50 hover:shadow-[0_10px_30px_rgba(245,166,35,0.12)]"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-[#0F0F0F]">
                    {showImage ? (
                      <img
                        src={thumbnailSrc}
                        alt={`${item.title} — ${item.category} video edit sample`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({...prev, [item.id]: true}))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : item.visualType ? (
                      <CustomCardVisual type={item.visualType} />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#141414]">
                        <Film className="h-9 w-9 text-[#F5A623]/70" />
                      </div>
                    )}

                    {/* Contrast scrim */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/15 transition-opacity duration-200 group-hover:opacity-90"
                    />

                    {/* Play button overlay */}
                    <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#F5A623]/60 bg-[#0A0A0A]/80 text-[#F5A623] backdrop-blur-sm transition-all duration-200 group-hover:scale-105 group-hover:bg-[#F5A623] group-hover:text-[#0A0A0A] group-hover:shadow-[0_0_24px_rgba(245,166,35,0.5)]">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>
                  </div>

                  {/* Card metadata & title (zero-pill unboxed typography) */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium text-[#F5A623]">
                        <span>{item.category}</span>
                        <span aria-hidden="true" className="text-neutral-500">
                          ·
                        </span>
                        <span className="tabular-nums text-neutral-400">
                          {item.duration}
                        </span>
                      </div>

                      <h3 className="mt-1.5 font-display text-base font-bold text-white transition-colors group-hover:text-[#F5A623]">
                        {item.title}
                      </h3>
                    </div>

                    <p className="mt-2 text-xs text-neutral-400">
                      {item.clientType}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </FadeInSection>
      </div>

      {/* Video Lightbox / Preview Modal */}
      <VideoModal
        video={
          selectedItem
            ? {
                title: selectedItem.title,
                subtitle: `${selectedItem.category} · ${selectedItem.duration}`,
                footerText: selectedItem.clientType,
                videoUrl: selectedItem.videoUrl,
                thumbnail:
                  !failedImages[selectedItem.id]
                    ? selectedItem.thumbnail ||
                      getYouTubeThumbnailUrl(selectedItem.videoUrl) ||
                      undefined
                    : undefined,
                notes: selectedItem.notes,
                actionLabel: 'Request a Similar Edit',
                onAction: () => {
                  const mappedService =
                    CATEGORY_TO_SERVICE[selectedItem.category];
                  setSelectedItem(null);
                  onSelectServiceForQuote(mappedService);
                  document
                    .querySelector('#contact')
                    ?.scrollIntoView({behavior: 'smooth'});
                },
              }
            : null
        }
        onClose={() => setSelectedItem(null)}
      />
    </section>
  );
}

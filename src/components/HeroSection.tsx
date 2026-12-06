import {ArrowRight, ChevronDown, Play} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {SITE_CONFIG} from '../data/siteContent';
import {getYouTubeThumbnailUrl} from '../utils/videoEmbed';
import {Hero3DBackground} from './Hero3DBackground';
import {VideoModal} from './VideoModal';

interface HeroReelCard {
  id: string;
  label: string;
  category: string;
  videoUrl: string;
}

const HERO_PORTRAIT_SRC = '/assets/aistudio/brightonian_picture_f1e0d563.jpg';

const HERO_REELS: HeroReelCard[] = [
  {
    id: 'reel-1',
    label: 'Before & After',
    category: 'Talking Head',
    videoUrl: 'https://youtube.com/shorts/FS5GJqxBsgc',
  },
  {
    id: 'reel-2',
    label: 'Commercial',
    category: 'Adverts',
    videoUrl: 'https://youtube.com/shorts/WASONmX27fo',
  },
  {
    id: 'reel-3',
    label: 'Motion Graphics',
    category: 'Social Media',
    videoUrl: 'https://youtube.com/shorts/ALTf6DErRwY',
  },
  {
    id: 'reel-4',
    label: 'Podcast Edit',
    category: 'YouTube',
    videoUrl: 'https://youtu.be/70PYXKrJKsA',
  },
];

export function HeroSection() {
  const [imgError, setImgError] = useState(false);
  const [selectedReel, setSelectedReel] = useState<HeroReelCard | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const pausedRef = useRef(false);
  const modalOpenRef = useRef(false);

  useEffect(() => {
    modalOpenRef.current = Boolean(selectedReel);
  }, [selectedReel]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let angle = 0.35;
    let rafId = 0;
    let lastTime = performance.now();

    const layoutCards = (currentAngle: number) => {
      const stageWidth = stageRef.current?.clientWidth || 340;
      const isCompact = stageWidth < 400;
      const radiusX = isCompact ? 128 : Math.min(228, stageWidth * 0.41);
      const radiusY = isCompact ? 32 : 48;
      const total = HERO_REELS.length;

      for (let i = 0; i < total; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const theta = currentAngle + (i * Math.PI * 2) / total;
        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta);

        // Front (cosT = 1) arcs slightly lower; back (cosT = -1) arcs behind shoulders
        const x = sinT * radiusX;
        const y = cosT * radiusY + 16;
        const depth = (cosT + 1) / 2; // 0 = back, 1 = front

        const scale = 0.64 + depth * 0.4;
        const opacity = 0.34 + depth * 0.66;
        const rotateY = -sinT * 18;
        const zIndex =
          cosT >= 0 ? 30 + Math.round(depth * 10) : 4 + Math.round(depth * 10);

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) perspective(900px) rotateY(${rotateY.toFixed(1)}deg)`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
      }
    };

    layoutCards(angle);

    if (prefersReducedMotion) return;

    const animate = (now: number) => {
      const deltaSec = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!pausedRef.current && !modalOpenRef.current) {
        angle += deltaSec * 0.32;
        layoutCards(angle);
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    const handleResize = () => layoutCards(angle);
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden border-b border-white/8 bg-[#0A0A0A]"
    >
      {/* Three.js animated 3D gold/orange particles & soft light streaks */}
      <Hero3DBackground />

      {/* Subtle warm gold radial glow behind hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#F5A623]/14 blur-[120px]"
      />

      <div className="mx-auto max-w-6xl px-4 pb-10 pt-14 sm:px-6 sm:pb-12 sm:pt-20 lg:px-8 lg:pt-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left column: Availability dot, label, headline, sub-text, CTAs, tool badges */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="mb-3 flex items-center gap-2 text-xs font-medium text-neutral-300">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <span>Available for new projects</span>
            </div>

            <p className="mb-3 text-sm font-medium tracking-wide text-[#F5A623]">
              {SITE_CONFIG.tagline}
            </p>

            <h1
              className="font-display text-[2.25rem] font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]"
              style={{textWrap: 'balance'}}
            >
              {SITE_CONFIG.hero.headline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg">
              {SITE_CONFIG.hero.subline}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#F5A623] px-6 py-3 text-sm font-bold text-[#0A0A0A] transition-all duration-200 hover:bg-[#FFB845] hover:shadow-[0_0_28px_rgba(245,166,35,0.4)] whitespace-nowrap shrink-0"
              >
                <span>{SITE_CONFIG.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#work"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#141414] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:border-[#F5A623]/60 hover:bg-[#1A1A1A] hover:shadow-[0_0_20px_rgba(245,166,35,0.12)] whitespace-nowrap shrink-0"
              >
                <Play className="h-4 w-4 text-[#F5A623]" />
                <span>{SITE_CONFIG.hero.secondaryCta}</span>
              </a>
            </div>

            {/* Tool badges row under buttons */}
            <div className="mt-6 flex flex-wrap gap-2">
              {SITE_CONFIG.about.tools.map((tool) => (
                <span
                  key={tool}
                  className="inline-flex items-center rounded-lg border border-white/12 bg-[#141414] px-3 py-1.5 text-xs font-semibold text-neutral-200"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Right column (below text on mobile): ~25% larger portrait + 3D orbiting 9:16 Reels ring */}
          <div className="lg:col-span-6">
            <div
              ref={stageRef}
              onMouseEnter={() => {
                pausedRef.current = true;
              }}
              onMouseLeave={() => {
                pausedRef.current = false;
              }}
              className="relative mx-auto flex h-[390px] w-full max-w-[580px] items-center justify-center sm:h-[490px] lg:h-[520px]"
            >
              {/* Soft gold glow behind the photo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F5A623]/28 blur-[76px] sm:h-88 sm:w-88"
              />

              {/* Center Portrait Frame (~25% larger) */}
              <div className="relative z-20 aspect-[3/4] w-[240px] overflow-hidden rounded-2xl border border-[#F5A623]/80 bg-[#141414] shadow-[0_0_34px_rgba(245,166,35,0.28)] sm:w-[294px] lg:w-[315px]">
                {!imgError ? (
                  <img
                    src={HERO_PORTRAIT_SRC}
                    alt="Oladele Bright — Video Editor"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#141414] via-[#1A140B] to-[#0A0A0A] p-4 text-center">
                    <Play className="mb-2 h-8 w-8 text-[#F5A623]" />
                    <p className="font-display text-sm font-semibold text-white">
                      Oladele Bright
                    </p>
                  </div>
                )}

                {/* Subtle bottom gradient scrim for caption legibility */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/45 to-transparent"
                />

                <div className="absolute inset-x-3 bottom-3 text-center text-xs font-medium text-neutral-100">
                  Oladele Bright · Video Editor
                </div>
              </div>

              {/* Orbiting 3D Ring of 4 vertical (9:16) Reel Cards */}
              {HERO_REELS.map((reel, index) => {
                const thumbUrl = getYouTubeThumbnailUrl(reel.videoUrl);
                return (
                  <button
                    key={reel.id}
                    type="button"
                    ref={(el) => {
                      cardRefs.current[index] = el;
                    }}
                    onClick={() => setSelectedReel(reel)}
                    aria-label={`Play ${reel.label}`}
                    className="group pointer-events-auto absolute left-1/2 top-1/2 -ml-[34px] -mt-[60px] aspect-[9/16] w-[68px] cursor-pointer overflow-hidden rounded-xl border border-[#F5A623]/75 bg-[#121212] text-left shadow-[0_8px_24px_rgba(0,0,0,0.7)] will-change-transform sm:-ml-[43px] sm:-mt-[76px] sm:w-[86px] lg:-ml-[46px] lg:-mt-[82px] lg:w-[92px]"
                  >
                    {thumbUrl && (
                      <img
                        src={thumbUrl}
                        alt={reel.label}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    )}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/20"
                    />

                    <span className="absolute left-1/2 top-1/2 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#F5A623]/70 bg-[#0A0A0A]/80 text-[#F5A623] shadow-[0_0_12px_rgba(245,166,35,0.35)] transition-all duration-200 group-hover:scale-110 group-hover:bg-[#F5A623] group-hover:text-[#0A0A0A] sm:h-8 sm:w-8">
                      <Play className="ml-0.5 h-3 w-3 fill-current sm:h-3.5 sm:w-3.5" />
                    </span>

                    <div className="absolute inset-x-1.5 bottom-1.5 text-center">
                      <span className="block truncate text-[8px] font-semibold tracking-wide text-white sm:text-[9px]">
                        {reel.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Animated scroll-down indicator at bottom of hero */}
        <div className="mt-8 flex justify-center sm:mt-10">
          <a
            href="#services"
            aria-label="Scroll down to services"
            className="group inline-flex flex-col items-center gap-1.5 text-xs font-medium text-neutral-400 transition-colors hover:text-[#F5A623]"
          >
            <span>Scroll</span>
            <span className="flex h-8 w-5 items-start justify-center rounded-full border border-white/20 p-1 transition-colors group-hover:border-[#F5A623]/60">
              <span className="h-1.5 w-1 animate-bounce rounded-full bg-[#F5A623]" />
            </span>
            <ChevronDown className="h-3.5 w-3.5 animate-bounce text-[#F5A623]/80" />
          </a>
        </div>
      </div>

      <VideoModal
        video={
          selectedReel
            ? {
                title: selectedReel.label,
                subtitle: selectedReel.category,
                videoUrl: selectedReel.videoUrl,
                thumbnail: getYouTubeThumbnailUrl(selectedReel.videoUrl) ?? undefined,
              }
            : null
        }
        onClose={() => setSelectedReel(null)}
      />
    </section>
  );
}

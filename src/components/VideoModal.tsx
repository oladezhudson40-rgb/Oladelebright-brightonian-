import {ExternalLink, Play, X} from 'lucide-react';
import {useEffect} from 'react';
import {createPortal} from 'react-dom';
import {getEmbedUrl} from '../utils/videoEmbed';

export interface VideoModalData {
  title: string;
  subtitle?: string;
  footerText?: string;
  videoUrl: string;
  thumbnail?: string;
  notes?: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface VideoModalProps {
  video: VideoModalData | null;
  onClose: () => void;
}

export function VideoModal({video, onClose}: VideoModalProps) {
  useEffect(() => {
    if (!video) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [video, onClose]);

  if (!video || typeof document === 'undefined') return null;

  const embedUrl = getEmbedUrl(video.videoUrl);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl overflow-hidden rounded-2xl border border-white/12 bg-[#141414] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/8 px-5 py-4">
          <div>
            {video.subtitle && (
              <p className="text-xs font-medium text-[#F5A623]">
                {video.subtitle}
              </p>
            )}
            <h3
              id="video-modal-title"
              className="font-display text-lg font-bold text-white"
            >
              {video.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close video preview"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0A0A0A] text-neutral-300 transition-colors hover:border-[#F5A623]/50 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="aspect-video w-full bg-[#0A0A0A]">
          {embedUrl ? (
            <iframe
              src={embedUrl}
              title={video.title}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-6 text-center">
              {video.thumbnail && (
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover opacity-30"
                />
              )}
              <div className="relative z-10 max-w-md rounded-xl border border-white/10 bg-[#141414]/90 p-6 backdrop-blur-md">
                <Play className="mx-auto mb-3 h-8 w-8 text-[#F5A623]" />
                <p className="font-display text-base font-bold text-white">
                  Sample Video Slot Ready
                </p>
                {video.notes && (
                  <p className="mt-2 text-sm text-neutral-300">
                    {video.notes}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-3 border-t border-white/8 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-neutral-400">
            {video.footerText ?? ''}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            {video.videoUrl && (
              <a
                href={video.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#F5A623]/60"
              >
                <span>Open Original Link</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            {video.actionLabel && video.onAction && (
              <button
                type="button"
                onClick={video.onAction}
                className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#F5A623] px-4 py-2 text-xs font-bold text-[#0A0A0A] transition-all hover:bg-[#FFB845]"
              >
                {video.actionLabel}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

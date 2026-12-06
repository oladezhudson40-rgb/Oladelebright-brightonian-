export function getYouTubeVideoId(rawUrl: string): string | null {
  if (!rawUrl.trim()) return null;

  try {
    const url = new URL(rawUrl);
    const host = url.hostname.toLowerCase();

    if (host.includes('youtube.com')) {
      const watchId = url.searchParams.get('v');
      if (watchId) return watchId;

      if (url.pathname.startsWith('/shorts/')) {
        const shortId = url.pathname.split('/shorts/')[1]?.split('/')[0];
        if (shortId) return shortId;
      }

      if (url.pathname.startsWith('/embed/')) {
        const embedId = url.pathname.split('/embed/')[1]?.split('/')[0];
        if (embedId) return embedId;
      }

      if (url.pathname.startsWith('/live/')) {
        const liveId = url.pathname.split('/live/')[1]?.split('/')[0];
        if (liveId) return liveId;
      }
    }

    if (host === 'youtu.be' || host === 'www.youtu.be') {
      const id = url.pathname.slice(1).split('/')[0];
      if (id) return id;
    }
  } catch {
    return null;
  }

  return null;
}

export function getYouTubeThumbnailUrl(rawUrl: string): string | null {
  const id = getYouTubeVideoId(rawUrl);
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null;
}

export function getEmbedUrl(rawUrl: string): string | null {
  if (!rawUrl.trim()) return null;

  const youtubeId = getYouTubeVideoId(rawUrl);
  if (youtubeId) {
    return `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`;
  }

  try {
    const url = new URL(rawUrl);
    const host = url.hostname.toLowerCase();

    if (host.includes('drive.google.com')) {
      const fileMatch = url.pathname.match(/\/file\/d\/([^/]+)/);
      if (fileMatch?.[1]) {
        return `https://drive.google.com/file/d/${fileMatch[1]}/preview`;
      }

      const idParam = url.searchParams.get('id');
      if (idParam) {
        return `https://drive.google.com/file/d/${idParam}/preview`;
      }
    }
  } catch {
    return null;
  }

  return null;
}

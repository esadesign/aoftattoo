import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { STUDIO_VIDEOS, type StudioVideo } from '../data/videos';
import { Reveal } from './Reveal';

interface VideoCardProps {
  video: StudioVideo;
  isActive: boolean;
  onActivate: (id: string | null) => void;
}

function VideoCard({ video, isActive, onActivate }: VideoCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!isActive && el && !el.paused) {
      el.pause();
    }
  }, [isActive]);

  const handleTogglePlay = () => {
    const el = videoRef.current;
    if (!el) return;

    if (el.paused) {
      onActivate(video.id);
      setIsLoading(true);
      el.play().catch(() => {
        setIsLoading(false);
        onActivate(null);
      });
    } else {
      el.pause();
      setIsLoading(false);
      onActivate(null);
    }
  };

  return (
    <article className="luxury-card group bg-[#121212]/90 h-full border border-white/15 rounded-xl overflow-hidden flex flex-col">
      <div className="relative aspect-[9/16] w-full overflow-hidden bg-black">
        <video
          ref={videoRef}
          src={video.src}
          poster={video.poster}
          preload="none"
          playsInline
          muted
          loop
          onPlay={() => setIsPlaying(true)}
          onPlaying={() => {
            setIsPlaying(true);
            setIsLoading(false);
          }}
          onPause={() => {
            setIsPlaying(false);
            setIsLoading(false);
          }}
          onError={() => {
            setIsPlaying(false);
            setIsLoading(false);
          }}
          className="h-full w-full object-cover"
        />

        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={isPlaying ? `Pause ${video.title}` : `Play ${video.title}`}
          className="absolute inset-0 flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-[-4px]"
        >
          {!isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/30 transition-colors group-hover:bg-black/20">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-black/65 text-white shadow-xl backdrop-blur-sm transition-transform group-hover:scale-105">
                {isLoading ? (
                  <span
                    aria-hidden="true"
                    className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white"
                  />
                ) : (
                  <Play size={22} className="ml-0.5 fill-white" aria-hidden="true" />
                )}
              </div>
            </div>
          )}
        </button>

        <span className="pointer-events-none absolute right-2.5 top-2.5 rounded-full border border-white/15 bg-black/70 px-2.5 py-0.5 text-[11px] font-medium text-[#E2E4E9] backdrop-blur-sm">
          {video.duration}
        </span>
      </div>

      <div className="border-t border-white/10 p-4 space-y-1">
        <p className="text-[11px] font-medium uppercase tracking-[1.5px] text-[#9CA0AB]">
          {video.category}
        </p>
        <h3 className="font-display text-xs sm:text-sm font-bold uppercase tracking-[1.5px] text-white">
          {video.title}
        </h3>
      </div>
    </article>
  );
}

export function VideoShowcase() {
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  return (
    <section aria-labelledby="studio-videos-heading" className="space-y-8">
      <div className="border-b border-white/12 pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h2
          id="studio-videos-heading"
          className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[2px] text-[#C6CAD3]"
        >
          Tattoos in Motion
        </h2>
        <p className="text-xs sm:text-sm text-[#9CA0AB]">
          Tap any video to watch fresh work up close.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
        {STUDIO_VIDEOS.map((video, index) => (
          <Reveal key={video.id} delayMs={index * 60} className="h-full">
            <VideoCard
              video={video}
              isActive={activeVideoId === video.id}
              onActivate={setActiveVideoId}
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
import { useEffect, useId, useMemo, useRef, useState } from "react";
import Hls from "hls.js";
import { cn } from "@/lib/utils";

type VideoCrossfadeBackgroundProps = {
  src: string;
  poster?: string;
  className?: string;
  videoClassName?: string;
  overlayClassName?: string;
  fadeDurationMs?: number;
};

function isHlsSource(src: string) {
  return src.endsWith(".m3u8");
}

export function VideoCrossfadeBackground({
  src,
  poster,
  className,
  videoClassName,
  overlayClassName,
  fadeDurationMs = 1800,
}: VideoCrossfadeBackgroundProps) {
  const uniqueId = useId();
  const videoRefs = [useRef<HTMLVideoElement | null>(null), useRef<HTMLVideoElement | null>(null)];
  const hlsRefs = useRef<(Hls | null)[]>([null, null]);
  const isTransitioningRef = useRef(false);
  const activeIndexRef = useRef(0);
  const timeoutRef = useRef<number | null>(null);
  const intervalRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const sourceType = useMemo(() => (isHlsSource(src) ? "hls" : "mp4"), [src]);

  useEffect(() => {
    const videos = videoRefs.map((ref) => ref.current).filter(Boolean) as HTMLVideoElement[];
    if (videos.length !== 2) return;

    const setupVideo = (video: HTMLVideoElement) => {
      video.muted = true;
      video.defaultMuted = true;
      video.loop = false;
      video.playsInline = true;
      video.autoplay = false;
      video.preload = "auto";
      if (sourceType === "mp4") {
        video.src = src;
        video.load();
      } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = src;
        video.load();
      }
    };

    videos.forEach(setupVideo);
    activeIndexRef.current = 0;
    setActiveIndex(0);

    if (sourceType === "hls" && Hls.isSupported()) {
      videos.forEach((video, index) => {
        const hls = new Hls({
          autoStartLoad: true,
          enableWorker: true,
        });
        hls.loadSource(src);
        hls.attachMedia(video);
        hlsRefs.current[index] = hls;
      });
    }

    const playActive = async (index: number) => {
      const video = videoRefs[index].current;
      if (!video) return;
      try {
        await video.play();
      } catch {
        return;
      }
    };

    const waitUntilReady = async (video: HTMLVideoElement) => {
      if (video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) return;

      await new Promise<void>((resolve) => {
        const handleReady = () => {
          video.removeEventListener("canplay", handleReady);
          video.removeEventListener("loadeddata", handleReady);
          resolve();
        };

        video.addEventListener("canplay", handleReady, { once: true });
        video.addEventListener("loadeddata", handleReady, { once: true });
      });
    };

    const crossfade = async () => {
      if (isTransitioningRef.current) return;
      const current = activeIndexRef.current;
      const next = current === 0 ? 1 : 0;
      const currentVideo = videoRefs[current].current;
      const nextVideo = videoRefs[next].current;
      if (!currentVideo || !nextVideo) return;

      isTransitioningRef.current = true;
      if (nextVideo.ended || nextVideo.currentTime >= nextVideo.duration - 0.1) {
        nextVideo.currentTime = 0;
      }
      await waitUntilReady(nextVideo);
      await playActive(next);
      activeIndexRef.current = next;
      setActiveIndex(next);

      timeoutRef.current = window.setTimeout(() => {
        currentVideo.pause();
        currentVideo.currentTime = 0;
        isTransitioningRef.current = false;
      }, fadeDurationMs);
    };

    const attachTimeGuard = (video: HTMLVideoElement) => {
      const handleTimeUpdate = () => {
        if (video !== videoRefs[activeIndexRef.current].current) return;
        if (!Number.isFinite(video.duration) || video.duration <= 0) return;
        if (video.duration - video.currentTime <= fadeDurationMs / 1000 + 0.15) {
          void crossfade();
        }
      };

      video.addEventListener("timeupdate", handleTimeUpdate);
      return () => video.removeEventListener("timeupdate", handleTimeUpdate);
    };

    const detachHandlers = videos.map(attachTimeGuard);
    void playActive(0);

    intervalRef.current = window.setInterval(() => {
      const activeVideo = videoRefs[activeIndexRef.current].current;
      if (!activeVideo || Number.isFinite(activeVideo.duration)) return;
      void crossfade();
    }, 12000);

    return () => {
      detachHandlers.forEach((detach) => detach());
      hlsRefs.current.forEach((hls) => hls?.destroy());
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, [fadeDurationMs, sourceType, src]);

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)} aria-hidden="true">
      {[0, 1].map((index) => (
        <video
          key={`${uniqueId}-${index}`}
          ref={videoRefs[index]}
          autoPlay={index === 0}
          muted
          playsInline
          poster={poster}
          className={cn(
            "absolute inset-0 h-full w-full transition-opacity duration-[1800ms] ease-out",
            activeIndex === index ? "opacity-100" : "opacity-0",
            videoClassName,
          )}
        />
      ))}
      {overlayClassName ? <div className={cn("absolute inset-0", overlayClassName)} /> : null}
    </div>
  );
}

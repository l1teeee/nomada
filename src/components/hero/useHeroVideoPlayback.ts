import { useCallback, useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import type { HeroConfig, HeroVideoSource } from "@/config/hero.config";

type NavigatorWithConnection = Navigator & { connection?: { saveData?: boolean } };

function playVideo(video: HTMLVideoElement, onRejected: (error: unknown) => void): void {
  video.play().catch(onRejected);
}

export function useHeroVideoPlayback({ media, motion }: {
  media: HeroConfig["media"];
  motion: HeroConfig["motion"];
}): {
  videoRef: RefObject<HTMLVideoElement | null>;
  source: HeroVideoSource | null;
  shouldMountVideo: boolean;
  isRevealed: boolean;
  isPlaying: boolean;
  canControl: boolean;
  toggle: () => void;
} {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const intent = useRef<"play" | "paused">("paused");
  const [source, setSource] = useState<HeroVideoSource | null>(null);
  const [shouldMountVideo, setShouldMountVideo] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [canControl, setCanControl] = useState(true);

  const onRejected = useCallback((error: unknown) => {
    setIsPlaying(false);
    if (error instanceof DOMException && error.name === "NotSupportedError") setCanControl(false);
  }, []);

  useEffect(() => {
    const orientation = window.matchMedia(media.portraitQuery);
    function updateSource() {
      setSource(orientation.matches ? media.mobileVideo ?? media.desktopVideo : media.desktopVideo);
      setIsRevealed(false);
      setIsPlaying(false);
      setCanControl(true);
    }
    updateSource();
    function initializePlayback() {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const connectionNavigator: NavigatorWithConnection = navigator;
      const saveData = connectionNavigator.connection?.saveData;
      if (motion.autoplay && !reducedMotion && !(motion.respectSaveData && saveData)) {
        intent.current = "play";
        setShouldMountVideo(true);
      }
    }
    initializePlayback();
    orientation.addEventListener("change", updateSource);
    return () => orientation.removeEventListener("change", updateSource);
  }, [media, motion]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !source || !shouldMountVideo) return;
    function onPlaying() {
      setIsPlaying(true);
      setIsRevealed(true);
    }
    function onPause() {
      setIsPlaying(false);
    }
    function onError() {
      setCanControl(false);
    }
    const onVisibilityChange = () => {
      if (document.hidden) video.pause();
      else if (intent.current === "play") playVideo(video, onRejected);
    };
    const observer = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) video.pause();
      else if (intent.current === "play") playVideo(video, onRejected);
    }, { threshold: 0 });

    video.muted = true;
    video.defaultMuted = true;
    video.addEventListener("playing", onPlaying);
    video.addEventListener("pause", onPause);
    video.addEventListener("error", onError);
    document.addEventListener("visibilitychange", onVisibilityChange);
    observer.observe(video);
    if (intent.current === "play") playVideo(video, onRejected);

    return () => {
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("error", onError);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      observer.disconnect();
    };
  }, [source, shouldMountVideo, onRejected]);

  function toggle() {
    const video = videoRef.current;
    if (isPlaying) {
      intent.current = "paused";
      video?.pause();
    } else {
      intent.current = "play";
      setShouldMountVideo(true);
      if (video) {
        playVideo(video, onRejected);
      }
    }
  }

  return { videoRef, source, shouldMountVideo, isRevealed, isPlaying, canControl, toggle };
}

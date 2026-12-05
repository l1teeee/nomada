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
  isPlayRequested: boolean;
  canControl: boolean;
  toggle: () => void;
} {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const playRequestedRef = useRef(false);
  const inViewRef = useRef(true);
  const [source, setSource] = useState<HeroVideoSource | null>(null);
  const [shouldMountVideo, setShouldMountVideo] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isPlayRequested, setIsPlayRequested] = useState(false);
  const [canControl, setCanControl] = useState(true);

  const setPlayRequested = useCallback((next: boolean) => {
    playRequestedRef.current = next;
    setIsPlayRequested(next);
  }, []);

  const handleRejected = useCallback((error: unknown) => {
    // play() was interrupted by our own pause or a source swap, intent is unchanged.
    if (error instanceof DOMException && error.name === "AbortError") return;
    setPlayRequested(false);
    if (error instanceof DOMException && error.name === "NotSupportedError") setCanControl(false);
  }, [setPlayRequested]);

  const syncPlayback = useCallback((video: HTMLVideoElement) => {
    if (playRequestedRef.current && !document.hidden && inViewRef.current) {
      playVideo(video, handleRejected);
    } else {
      video.pause();
    }
  }, [handleRejected]);

  useEffect(() => {
    const orientation = window.matchMedia(media.portraitQuery);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function updateSource() {
      setSource(orientation.matches ? media.mobileVideo ?? media.desktopVideo : media.desktopVideo);
      setIsRevealed(false);
      setCanControl(true);
    }
    updateSource();
    function initializePlayback() {
      const connectionNavigator: NavigatorWithConnection = navigator;
      const saveData = connectionNavigator.connection?.saveData;
      if (motion.autoplay && !reducedMotion.matches && !(motion.respectSaveData && saveData)) {
        setPlayRequested(true);
        setShouldMountVideo(true);
      }
    }
    initializePlayback();
    function onReducedMotionChange(event: MediaQueryListEvent) {
      if (event.matches) {
        setPlayRequested(false);
        videoRef.current?.pause();
      }
    }
    orientation.addEventListener("change", updateSource);
    reducedMotion.addEventListener("change", onReducedMotionChange);
    return () => {
      orientation.removeEventListener("change", updateSource);
      reducedMotion.removeEventListener("change", onReducedMotionChange);
    };
  }, [media, motion, setPlayRequested]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !source || !shouldMountVideo) return;
    function onPlaying() {
      setIsRevealed(true);
    }
    const onVisibilityChange = () => {
      syncPlayback(video);
    };
    const observer = new IntersectionObserver((entries) => {
      inViewRef.current = entries[0].isIntersecting;
      syncPlayback(video);
    }, { threshold: 0 });

    video.muted = true;
    video.defaultMuted = true;
    video.addEventListener("playing", onPlaying);
    document.addEventListener("visibilitychange", onVisibilityChange);
    observer.observe(video);
    syncPlayback(video);

    return () => {
      video.removeEventListener("playing", onPlaying);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      observer.disconnect();
    };
  }, [source, shouldMountVideo, syncPlayback]);

  function toggle() {
    const video = videoRef.current;
    if (playRequestedRef.current) {
      setPlayRequested(false);
      video?.pause();
    } else {
      setPlayRequested(true);
      setShouldMountVideo(true);
      if (video) {
        syncPlayback(video);
      }
    }
  }

  return { videoRef, source, shouldMountVideo, isRevealed, isPlayRequested, canControl, toggle };
}

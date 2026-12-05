"use client";

import type { HeroConfig } from "@/config/hero.config";
import { useHeroVideoPlayback } from "./useHeroVideoPlayback";
import { MotionToggle } from "./MotionToggle";
import styles from "./hero.module.css";

export function HeroBackground({ media, motion }: { media: HeroConfig["media"]; motion: HeroConfig["motion"] }) {
  const { videoRef, source, shouldMountVideo, isRevealed, isPlayRequested, canControl, toggle } = useHeroVideoPlayback({ media, motion });
  return (
    <>
      {source && shouldMountVideo && (
        <video
          key={source.mp4}
          ref={videoRef}
          className={isRevealed ? `${styles.video} ${styles.videoVisible}` : styles.video}
          muted
          loop={motion.loop}
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          disablePictureInPicture
          disableRemotePlayback
        >
          <source src={source.webm} type="video/webm" />
          <source src={source.mp4} type="video/mp4" />
        </video>
      )}
      {source && canControl && <MotionToggle isPlayRequested={isPlayRequested} onToggle={toggle} className={styles.toggle} />}
    </>
  );
}

import { siteConfig, type ImageAsset } from "./site.config";

export type HeroVideoSource = { webm: string; mp4: string };
export type HeroConfig = {
  media: {
    desktopVideo: HeroVideoSource | null;
    mobileVideo: HeroVideoSource | null;
    desktopPoster: ImageAsset;
    mobilePoster: ImageAsset | null;
    desktopPosition: string;
    mobilePosition: string;
    portraitQuery: string;
    isPlaceholder: boolean;
  };
  overlay: { topOpacity: number; bottomOpacity: number; grainOpacity: number };
  editorialCaption: { enabled: boolean; text: string };
  motion: { autoplay: boolean; loop: boolean; respectSaveData: boolean };
};

export const heroConfig: HeroConfig = {
  media: {
    desktopVideo: { webm: "/assets/media/hero/nomada-hero-desktop.webm", mp4: "/assets/media/hero/nomada-hero-desktop.mp4" },
    mobileVideo: { webm: "/assets/media/hero/nomada-hero-mobile.webm", mp4: "/assets/media/hero/nomada-hero-mobile.mp4" },
    desktopPoster: { src: "/assets/media/hero/nomada-hero-poster-desktop.webp", width: 2560, height: 1440 },
    mobilePoster: { src: "/assets/media/hero/nomada-hero-poster-mobile.webp", width: 1080, height: 1920 },
    desktopPosition: "62% 50%",
    mobilePosition: "50% 50%",
    portraitQuery: "(orientation: portrait)",
    // Temporary licensed stock footage until original Nomada media is supplied.
    isPlaceholder: true,
  },
  overlay: { topOpacity: 0.55, bottomOpacity: 0.6, grainOpacity: 0.04 },
  editorialCaption: { enabled: true, text: siteConfig.statement },
  motion: { autoplay: true, loop: true, respectSaveData: true },
};

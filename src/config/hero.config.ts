export type HeroVideoSource = { webm: string; mp4: string };
export type HeroImageAsset = { src: string; width: number; height: number };
export type HeroNavLink = {
  label: string;
  href: string;
  external: boolean;
  accessibleHint: string | null;
  emphasis: "plain" | "underline";
};
export type HeroConfig = {
  media: {
    desktopVideo: HeroVideoSource | null;
    mobileVideo: HeroVideoSource | null;
    desktopPoster: HeroImageAsset;
    mobilePoster: HeroImageAsset | null;
    desktopPosition: string;
    mobilePosition: string;
    portraitQuery: string;
    isPlaceholder: boolean;
  };
  overlay: { topOpacity: number; bottomOpacity: number; grainOpacity: number };
  branding: { symbol: HeroImageAsset; alt: string };
  navigation: { ariaLabel: string; links: HeroNavLink[] };
  editorialCaption: { enabled: boolean; text: string };
  motion: { autoplay: boolean; loop: boolean; respectSaveData: boolean };
};

export const heroConfig: HeroConfig = {
  media: {
    desktopVideo: { webm: "/assets/media/hero/nomada-hero-desktop.webm", mp4: "/assets/media/hero/nomada-hero-desktop.mp4" },
    mobileVideo: { webm: "/assets/media/hero/nomada-hero-mobile.webm", mp4: "/assets/media/hero/nomada-hero-mobile.mp4" },
    desktopPoster: { src: "/assets/media/hero/nomada-hero-poster-desktop.webp", width: 1920, height: 1080 },
    mobilePoster: { src: "/assets/media/hero/nomada-hero-poster-mobile.webp", width: 1080, height: 1920 },
    desktopPosition: "62% 50%",
    mobilePosition: "50% 50%",
    portraitQuery: "(orientation: portrait)",
    // Temporary licensed stock footage until original Nomada media is supplied.
    isPlaceholder: true,
  },
  overlay: { topOpacity: 0.55, bottomOpacity: 0.45, grainOpacity: 0.06 },
  branding: { symbol: { src: "/assets/brand/nomada-symbol-white.png", width: 393, height: 324 }, alt: "Nómada" },
  navigation: {
    ariaLabel: "Principal",
    links: [
      { label: "Menú", href: "https://www.instagram.com/nomada.bar/", external: true, accessibleHint: "abre Instagram en una pestaña nueva", emphasis: "plain" },
      { label: "Reservar", href: "https://ig.me/m/nomada.bar", external: true, accessibleHint: "abre un mensaje directo de Instagram en una pestaña nueva", emphasis: "underline" },
    ],
  },
  editorialCaption: { enabled: true, text: "Experimentar es parte del viaje." },
  motion: { autoplay: true, loop: true, respectSaveData: true },
};

export type ImageAsset = { src: string; width: number; height: number };
export type NavLink = { label: string; href: string; external: boolean; accessibleHint: string | null; emphasis: "plain" | "underline" };
export type SiteConfig = {
  branding: { symbol: ImageAsset; symbolInk: ImageAsset; logoInk: ImageAsset; alt: string };
  navigation: { ariaLabel: string; links: NavLink[] };
  instagram: { href: string; accessibleHint: string };
  statement: string;
};

export const siteConfig: SiteConfig = {
  branding: { symbol: { src: "/assets/brand/nomada-symbol-white.png", width: 393, height: 324 }, symbolInk: { src: "/assets/brand/nomada-symbol-ink.png", width: 393, height: 324 }, logoInk: { src: "/assets/brand/nomada-logo-ink.png", width: 393, height: 444 }, alt: "Nómada" },
  navigation: {
    ariaLabel: "Principal",
    links: [
      { label: "Menú", href: "/menu", external: false, accessibleHint: null, emphasis: "plain" },
      { label: "Reservar", href: "https://ig.me/m/nomada.bar", external: true, accessibleHint: "abre un mensaje directo de Instagram en una pestaña nueva", emphasis: "underline" },
    ],
  },
  instagram: { href: "https://www.instagram.com/nomada.bar/", accessibleHint: "abre Instagram en una pestaña nueva" },
  statement: "Experimentar es parte del viaje.",
};

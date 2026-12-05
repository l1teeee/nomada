import type { CSSProperties } from "react";
import type { HeroConfig } from "@/config/hero.config";
import type { SiteConfig } from "@/config/site.config";
import { SiteHeader } from "@/components/site/SiteHeader";
import { HeroPoster } from "./HeroPoster";
import { HeroBackground } from "./HeroBackground";
import styles from "./hero.module.css";

export function NomadaHero({ config, site }: { config: HeroConfig; site: SiteConfig }) {
  const heroVariables: Record<`--${string}`, string> = {
    "--hero-position-desktop": config.media.desktopPosition,
    "--hero-position-mobile": config.media.mobilePosition,
    "--hero-overlay-top": String(config.overlay.topOpacity),
    "--hero-overlay-bottom": String(config.overlay.bottomOpacity),
    "--hero-grain-opacity": String(config.overlay.grainOpacity),
  };
  return (
    <div className={styles.hero} style={heroVariables as CSSProperties}>
      <SiteHeader
        site={site}
        currentPath="/"
        brandAsHeading
        brandTransitionTypes={[]}
        surface="dark"
      />
      <main className={styles.stage}>
        <HeroPoster media={config.media} />
        <HeroBackground media={config.media} motion={config.motion} />
        <div className={styles.overlay} aria-hidden="true" />
        <div className={styles.grain} aria-hidden="true" />
        {config.editorialCaption.enabled && <p className={styles.caption}>{config.editorialCaption.text}</p>}
      </main>
    </div>
  );
}

import type { CSSProperties } from "react";
import type { HeroConfig } from "@/config/hero.config";
import { HeroPoster } from "./HeroPoster";
import { HeroBackground } from "./HeroBackground";
import { HeroBrandSymbol } from "./HeroBrandSymbol";
import { HeroNavigation } from "./HeroNavigation";
import styles from "./hero.module.css";

export function NomadaHero({ config }: { config: HeroConfig }) {
  const heroVariables: Record<`--${string}`, string> = {
    "--hero-position-desktop": config.media.desktopPosition,
    "--hero-position-mobile": config.media.mobilePosition,
    "--hero-overlay-top": String(config.overlay.topOpacity),
    "--hero-overlay-bottom": String(config.overlay.bottomOpacity),
    "--hero-grain-opacity": String(config.overlay.grainOpacity),
  };
  return (
    <div className={styles.hero} style={heroVariables as CSSProperties}>
      <header className={styles.topBar}>
        <HeroBrandSymbol branding={config.branding} />
        <HeroNavigation navigation={config.navigation} />
      </header>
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

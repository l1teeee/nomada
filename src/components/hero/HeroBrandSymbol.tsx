import Image from "next/image";
import type { HeroConfig } from "@/config/hero.config";
import styles from "./hero.module.css";

export function HeroBrandSymbol({ branding }: { branding: HeroConfig["branding"] }) {
  return (
    <h1 className={styles.brand}>
      <Image
        src={branding.symbol.src}
        width={branding.symbol.width}
        height={branding.symbol.height}
        alt={branding.alt}
        sizes="48px"
        quality={90}
        loading="eager"
        className={styles.brandImage}
      />
    </h1>
  );
}

import Image from "next/image";
import type { ImageAsset } from "@/config/site.config";
import styles from "./menu.module.css";

export function MenuPanel({ image }: { image: ImageAsset }) {
  return (
    <div className={styles.panel} aria-hidden="true">
      <Image
        src={image.src}
        alt=""
        fill
        sizes="(max-width: 1023px) 100vw, 42vw"
        quality={90}
        loading="eager"
        fetchPriority="high"
        className={styles.panelImage}
      />
      <div className={styles.panelOverlay} />
      <div className={styles.panelGrain} />
    </div>
  );
}

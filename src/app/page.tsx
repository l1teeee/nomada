import { NomadaHero } from "@/components/hero/NomadaHero";
import { heroConfig } from "@/config/hero.config";
import { siteConfig } from "@/config/site.config";

export default function Home() {
  return <NomadaHero config={heroConfig} site={siteConfig} />;
}


import { NomadaHero } from "@/components/hero/NomadaHero";
import { heroConfig } from "@/config/hero.config";

export default function Home() {
  return <NomadaHero config={heroConfig} />;
}


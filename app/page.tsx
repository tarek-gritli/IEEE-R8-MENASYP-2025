import AboutMenaSYP from "@/components/home/AboutMenaSYP";
import Hero from "@/components/home/Hero";
import ParticipatingCountries from "@/components/home/ParticipatingCountries";
import Partners from "@/components/Partners";
import Sponsors from "@/components/Sponsors";
import TunisiaImages from "@/components/tunisia-images";
import { PageTransition } from "@/lib/animations/PageTransition";

export default function Home() {
  return (
    <PageTransition>
      <div>
        <Hero />
        <AboutMenaSYP />
        <TunisiaImages isHomePage={true} />
        <ParticipatingCountries />
        <Partners />
        <Sponsors />
      </div>
    </PageTransition>
  );
}

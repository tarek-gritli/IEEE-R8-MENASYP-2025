import AboutMenaSYP from "@/components/home/AboutMenaSYP";
import Hero from "@/components/home/Hero";
import ParticipatingCountries from "@/components/home/ParticipatingCountries";
import Sponsors from "@/components/Sponsors";
import IEEESponsors from "@/components/IEEESponsors";
import TunisiaImages from "@/components/tunisia-images";
import { PageTransition } from "@/lib/animations/PageTransition";
import { ieeePartners, sponsors } from "@/data";

export default function Home() {
  return (
    <PageTransition>
      <div>
        <Hero />
        <AboutMenaSYP />
        <TunisiaImages isHomePage={true} />
        <ParticipatingCountries />
        <Sponsors
          title="Our IEEE Partners"
          description="Made by IEEE Members, for IEEE Members"
          data={ieeePartners}
        />
        <IEEESponsors />
        <Sponsors
          title="Our Sponsors"
          description="Check out our sponsors"
          data={sponsors}
        />
      </div>
    </PageTransition>
  );
}

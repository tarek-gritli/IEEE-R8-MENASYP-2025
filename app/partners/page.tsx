import Hero from "@/components/partners/Hero";
import IEEESponsors from "@/components/IEEESponsors";
import { PageTransition } from "@/lib/animations/PageTransition";
import Sponsors from "@/components/Sponsors";
import { ieeePartners, sponsors } from "@/data";

export default function PartnersPage() {
  return (
    <PageTransition>
      <div>
        <Hero />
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

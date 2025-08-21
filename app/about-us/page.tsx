import Hero from "@/components/about-us/Hero";
import AboutMenaSYP from "@/components/about-us/AboutMenaSYP";
import ParticipatingCountries from "@/components/about-us/ParticipatingCountries";
import AboutTunisiaSection from "@/components/about-us/AboutTunisiaSection";
import AboutStudentBranch from "@/components/about-us/AboutStudentBranch";
import OC from "@/components/about-us/OC";
import { PageTransition } from "@/lib/animations/PageTransition";

const AboutUs = () => {
  return (
    <PageTransition>
      <div>
        <Hero />
        <AboutMenaSYP />
        <ParticipatingCountries />
        <AboutTunisiaSection />
        <AboutStudentBranch />
        <OC />
      </div>
    </PageTransition>
  );
};

export default AboutUs;

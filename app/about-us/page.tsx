import Hero from "@/components/about-us/Hero";
import AboutMenaSYP from "@/components/about-us/AboutMenaSYP";
import ParticipatingCountries from "@/components/about-us/ParticipatingCountries";
import AboutTunisiaSection from "@/components/about-us/AboutTunisiaSection";
import AboutStudentBranch from "@/components/about-us/AboutStudentBranch";
import MeetOurTeam from "@/components/about-us/MeetOurTeam";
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
        <MeetOurTeam />
      </div>
    </PageTransition>
  );
};

export default AboutUs;

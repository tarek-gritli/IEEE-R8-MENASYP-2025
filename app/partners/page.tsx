import Hero from "@/components/partners/Hero";
import Partners from "@/components/Partners";
import Sponsors from "@/components/Sponsors";
import { PageTransition } from "@/lib/animations/PageTransition";

export default function PartnersPage() {
  return (
    <PageTransition>
      <div>
        <Hero />
        <Partners />
        <Sponsors />
      </div>
    </PageTransition>
  );
}

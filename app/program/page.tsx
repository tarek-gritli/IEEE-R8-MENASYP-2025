import Hero from "@/components/program/Hero";
import Schedule from "@/components/program/Schedule";
import { PageTransition } from "@/lib/animations/PageTransition";

export default function Program() {
  return (
    <PageTransition>
      <div>
        <Hero />
        <Schedule />
      </div>
    </PageTransition>
  );
}

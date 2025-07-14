import RegistrationForm from "@/components/registration/RegistrationForm";
import Hero from "@/components/registration/Hero";
import { PageTransition } from "@/lib/animations/PageTransition";

export default function Home() {
  return (
    <PageTransition>
      <div>
        <Hero />
        <RegistrationForm />
      </div>
    </PageTransition>
  );
}

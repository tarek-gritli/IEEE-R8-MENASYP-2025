import HeroGradient from "../hero/HeroGradient";
import HeroText from "../hero/HeroText";

const Hero = () => {
  return (
    <HeroGradient
      backgroundType="image"
      backgroundSrc="https://res.cloudinary.com/dndykifci/image/upload/v1753199479/program-hero_ox20zx.webp"
    >
      <HeroText
        imgSrc="/images/calendar-logo.png"
        altText="Calendar logo"
        title="Timeline & Schedule"
        description="Learn more about the MENASYP 2025 schedule and activities"
        arrowText="Check the program"
        takeMeTo="schedule"
      />
    </HeroGradient>
  );
};

export default Hero;

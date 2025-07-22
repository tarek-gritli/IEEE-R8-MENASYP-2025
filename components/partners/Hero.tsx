import HeroGradient from "../hero/HeroGradient";
import HeroText from "../hero/HeroText";

const Hero = () => {
  return (
    <HeroGradient
      backgroundType="image"
      backgroundSrc="https://res.cloudinary.com/dndykifci/image/upload/v1753199467/sponsors-partners-hero_r6diyk.jpg"
    >
      <HeroText
        imgSrc="/images/coin-logo.png"
        altText="Coin logo"
        title="Sponsors & Partners"
        description="Partners of the MENASYP 2025 Congress"
        arrowText="Check them out"
        takeMeTo="partners"
      />
    </HeroGradient>
  );
};

export default Hero;

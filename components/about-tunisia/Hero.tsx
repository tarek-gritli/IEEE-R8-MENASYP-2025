import HeroGradient from "../hero/HeroGradient";
import HeroText from "../hero/HeroText";

const Hero = () => {
  return (
    <HeroGradient
      backgroundType="video"
      backgroundSrc="https://res.cloudinary.com/dndykifci/video/upload/v1753193932/tunisia-video_g8wzuh.mp4"
    >
      <HeroText
        imgSrc="https://cdn.countryflags.com/thumbs/tunisia/flag-400.png"
        altText="Tunisia logo"
        imgDim={100}
        title="Tunisia"
        description="IEEE R8 MENASYP 2025 Host Country"
        arrowText="Learn more about Tunisia"
        takeMeTo="discover"
      />
    </HeroGradient>
  );
};

export default Hero;

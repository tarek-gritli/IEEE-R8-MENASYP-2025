import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { motion } from "framer-motion";

interface SpeakerCardProps {
  speaker: Speaker;
  index: number;
  isGuestSpeaker?: boolean;
  variants: {
    card: any;
    hover: any;
    tap: any;
  };
}

const SpeakerCard: React.FC<SpeakerCardProps> = ({
  speaker,
  index,
  isGuestSpeaker = false,
  variants,
}) => {
  const getCountryFlagUrl = (country: string) => {
    return `https://cdn.countryflags.com/thumbs/${country
      .toLowerCase()
      .replace(/ /g, "-")}/flag-400.png`;
  };

  const getFlagUrl = (speaker: Speaker) => {
    if (speaker.customFlag) {
      return speaker.customFlag;
    }
    return getCountryFlagUrl(speaker.country);
  };

  const getDisplayCountryName = (speaker: Speaker) => {
    return speaker.customCountryName || speaker.country;
  };

  const cardStyles = isGuestSpeaker
    ? "bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-600"
    : "bg-white border border-gray-200";

  const textStyles = isGuestSpeaker
    ? { title: "text-white", org: "text-gray-300", country: "text-gray-500" }
    : { title: "text-black", org: "text-gray-700", country: "text-gray-500" };

  const imageSize = isGuestSpeaker
    ? { container: "w-24 h-24 sm:w-32 sm:h-32", width: 128, height: 128 }
    : { container: "w-26 h-26", width: 96, height: 96 };

  return (
    <motion.div
      key={isGuestSpeaker ? `guest-${index}` : index}
      variants={variants.card}
      whileHover={variants.hover}
      whileTap={variants.tap}
      style={{ opacity: 1, transform: 'none' }}
    >
      <Card
        className={`h-full transition-shadow duration-300 hover:shadow-lg ${cardStyles} ${
          isGuestSpeaker ? "relative overflow-hidden" : ""
        }`}
      >
        {isGuestSpeaker && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
        )}
        <CardHeader className={`pb-3 ${isGuestSpeaker ? "relative z-10" : ""}`}>
          {isGuestSpeaker && (
            <div
              className={`${imageSize.container} mx-auto mb-4 rounded-full overflow-hidden bg-gray-700 shadow-lg`}
            >
              <Image
                src={speaker.image}
                alt={speaker.name}
                className="object-cover filter brightness-75"
                width={imageSize.width}
                height={imageSize.height}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>
          )}
          {!isGuestSpeaker && speaker.image && (
            <Image
              src={speaker.image}
              alt={speaker.name}
              className={`object-cover mx-auto rounded-full ${imageSize.container}`}
              width={imageSize.width}
              height={imageSize.height}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          )}
          <CardTitle
            className={`${
              isGuestSpeaker
                ? "text-xl sm:text-2xl"
                : "text-sm sm:text-base md:text-lg"
            } font-${isGuestSpeaker ? "bold" : "semibold"} text-center ${
              isGuestSpeaker ? "leading-normal" : "leading-tight"
            } ${textStyles.title}`}
          >
            {speaker.name}
          </CardTitle>
        </CardHeader>
        <CardContent
          className={`text-center space-y-2 ${
            isGuestSpeaker ? "relative z-10" : ""
          }`}
        >
          <p
            className={`text-${isGuestSpeaker ? "base" : "sm"} font-medium ${
              textStyles.org
            } ${isGuestSpeaker ? "italic" : ""}`}
          >
            {speaker.organisation}
          </p>
          <div className="flex items-center justify-center gap-2">
            {speaker.country && (
              <Image
                src={getFlagUrl(speaker)}
                alt={`${getDisplayCountryName(speaker)} flag`}
                width={24}
                height={16}
                className="object-cover rounded-sm"
              />
            )}
            <p className={`text-sm ${textStyles.country}`}>
              {getDisplayCountryName(speaker)}
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default SpeakerCard;

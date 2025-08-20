"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { speakers } from "@/data";
import Section from "@/components/Section";
import Image from "next/image";
import { motion } from "framer-motion";

const Speakers = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 30,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 12,
        duration: 0.6,
      },
    },
  };

  return (
    <Section
      title="Our Speakers"
      description="Meet our distinguished speakers from around the world, bringing expertise and insights from various fields of technology and innovation."
      className="items-center mt-20 md:mt-24"
      disableAnimation={true}
    >
      <div className="container mx-auto px-4">
        <motion.div
          className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05, margin: "-100px" }}
        >
          {speakers.map((speaker, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{
                scale: 1.05,
                transition: { duration: 0.2, type: "spring", stiffness: 300 },
              }}
              whileTap={{ scale: 0.98 }}
            >
              <Card className="h-full transition-shadow duration-300 hover:shadow-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                <CardHeader className="pb-3">
                  {speaker.image && (
                    <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 mx-auto mb-2 rounded-full overflow-hidden bg-gray-200">
                      <Image
                        src={speaker.image}
                        alt={speaker.name}
                        className="object-cover"
                        width={96}
                        height={96}
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    </div>
                  )}
                  <CardTitle className="text-sm sm:text-base md:text-lg font-semibold text-center leading-tight">
                    {speaker.name}
                  </CardTitle>
                </CardHeader>

                <CardContent className="text-center space-y-2">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {speaker.organisation}
                  </p>
                  <div className="flex items-center justify-center gap-2">
                    {speaker.country && (
                      <Image
                        src={`https://cdn.countryflags.com/thumbs/${speaker.country
                          .toLowerCase()
                          .replace(/ /g, "-")}/flag-400.png`}
                        alt={`${speaker.country} flag`}
                        width={24}
                        height={16}
                        className="object-cover rounded-sm"
                      />
                    )}
                    <p className="text-sm text-gray-500 dark:text-gray-500">
                      {speaker.country}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
};

export default Speakers;

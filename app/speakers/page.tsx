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

  const mysteryGuestSpeakers = [
    {
      name: "Guest Speaker",
      organisation: "To be announced",
      country: "To be announced",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGa9i9GSUyIWORB2ttbkwW0tNUPLjnMGzpQU91cEE4GzENS9c4_yBqzORcDs4z4H5a6t0&usqp=CAU",
    },
    {
      name: "Guest Speaker",
      organisation: "To be announced",
      country: "To be announced",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGa9i9GSUyIWORB2ttbkwW0tNUPLjnMGzpQU91cEE4GzENS9c4_yBqzORcDs4z4H5a6t0&usqp=CAU",
    },
  ];

  return (
    <Section
      title="Our Speakers"
      description="Meet our distinguished speakers from around the world, bringing expertise and insights from various fields of technology and innovation."
      className="items-center mt-20 md:mt-24"
      disableAnimation={true}
    >
      <div className="container mx-auto px-4">
        {/* Guest Speakers Section */}
        <div className="mb-6">
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05, margin: "-100px" }}
          >
            {mysteryGuestSpeakers.map((speaker, index) => (
              <motion.div
                key={`guest-${index}`}
                variants={cardVariants}
                whileHover={{
                  scale: 1.05,
                  transition: { duration: 0.2, type: "spring", stiffness: 300 },
                }}
                whileTap={{ scale: 0.98 }}
              >
                <Card className="h-full transition-shadow duration-300 hover:shadow-lg bg-gradient-to-br from-gray-900 to-gray-800 dark:from-gray-800 dark:to-gray-700 border border-gray-600 dark:border-gray-500 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                  <CardHeader className="pb-3 relative z-10">
                    <div className="w-24 h-24 sm:w-32 sm:h-32 mx-auto mb-4 rounded-full overflow-hidden bg-gray-700 shadow-lg">
                      <Image
                        src={speaker.image}
                        alt={speaker.name}
                        className="object-cover filter brightness-75"
                        width={128}
                        height={128}
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    </div>
                    <CardTitle className="text-xl sm:text-2xl font-bold text-center text-white">
                      {speaker.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-center space-y-2 relative z-10">
                    <p className="text-base font-medium text-gray-300 italic">
                      {speaker.organisation}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Regular Speakers Section */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-gray-800 dark:text-gray-100">
            Speakers
          </h2>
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
      </div>
    </Section>
  );
};

export default Speakers;

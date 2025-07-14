"use client";

import { eligibleCountries } from "@/constants";
import Section from "../Section";
import { count } from "console";
import Image from "next/image";
import { SlideInLeft, SlideInRight, FadeInUp } from "@/lib/animations/components";
import { motion } from "framer-motion";

export default function VisaApplication() {
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 10,
        duration: 0.6
      }
    }
  };

  return (
    <Section
      title="How to Apply for a Tunisian Visa"
      className="flex flex-col items-center"
    >
      <div className="flex flex-wrap justify-center gap-6 w-full">
        {/* Option 1: Visa on Arrival */}
        <SlideInLeft className="w-full lg:w-5/12 border-2 border-primary100 rounded-lg shadow-lg overflow-hidden">
          <div className="bg-primary100 text-white p-4">
            <h2 className="text-xl font-bold">Option 1: Visa on Arrival</h2>
          </div>

          <div className="p-6">
            <FadeInUp>
              <div className="border-l-4 border-primary100 pl-4 mb-6">
                <p className="text-white">
                  Some nationalities can obtain a visa upon arrival at
                  Tunis-Carthage Airport or other entry points. Always check
                  eligibility before traveling.
                </p>
              </div>
            </FadeInUp>

            <FadeInUp>
              <h3 className="font-bold text-lg text-white mb-3">
                Eligible Countries Include:
              </h3>
            </FadeInUp>
            <motion.div 
              className="flex flex-wrap gap-2 mb-6"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              {eligibleCountries.map((country, index) => (
                <motion.div
                  key={country.name + index + "flag"}
                  className="flex items-center bg-gray-100 rounded-full px-4 py-2"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Image
                    src={country.image}
                    alt={country.name + " flag"}
                    className="mr-2"
                    height={30}
                    width={35}
                  />
                  <span>{country.name}</span>
                </motion.div>
              ))}

              <motion.div 
                className="flex items-center bg-gray-100 rounded-full px-4 py-2"
                variants={itemVariants}
              >
                <span>And others...</span>
              </motion.div>
            </motion.div>

            <FadeInUp>
              <h3 className="font-bold text-lg text-white mb-3">
                Required Documents
              </h3>
            </FadeInUp>

            <motion.div 
              className="space-y-4"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <motion.div 
                className="flex items-start border-l-4 border-primary100 pl-4 py-2"
                variants={itemVariants}
              >
                <div className="mr-4 bg-blue-100 p-2 rounded">
                  <span className="text-2xl">🛂</span>
                </div>
                <div>
                  <h4 className="font-bold text-primary100">Valid Passport</h4>
                  <p className="text-sm text-white">
                    Valid for at least 6 months beyond your stay
                  </p>
                </div>
              </motion.div>

              <motion.div 
                className="flex items-start border-l-4 border-primary100 pl-4 py-2"
                variants={itemVariants}
              >
                <div className="mr-4 bg-blue-100 p-2 rounded">
                  <span className="text-2xl">🎫</span>
                </div>
                <div>
                  <h4 className="font-bold text-primary100">Return Ticket</h4>
                  <p className="text-sm text-white">
                    Confirmed flight reservation showing departure
                  </p>
                </div>
              </motion.div>

              <motion.div 
                className="flex items-start border-l-4 border-primary100 pl-4 py-2"
                variants={itemVariants}
              >
                <div className="mr-4 bg-blue-100 p-2 rounded">
                  <span className="text-2xl">🏨</span>
                </div>
                <div>
                  <h4 className="font-bold text-primary100">Hotel Booking</h4>
                  <p className="text-sm text-white">
                    Proof of accommodation for your entire stay
                  </p>
                </div>
              </motion.div>

              <motion.div 
                className="flex items-start border-l-4 border-primary100 pl-4 py-2"
                variants={itemVariants}
              >
                <div className="mr-4 bg-blue-100 p-2 rounded">
                  <span className="text-2xl">💰</span>
                </div>
                <div>
                  <h4 className="font-bold text-primary100">
                    Sufficient Funds
                  </h4>
                  <p className="text-sm text-white">
                    Cash or bank statements showing financial capability
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </SlideInLeft>

        {/* Option 2: Embassy Application */}
        <SlideInRight className="w-full lg:w-5/12 border-2 border-primary100 rounded-lg shadow-lg overflow-hidden">
          <div className="bg-primary100 text-white p-4">
            <h2 className="text-xl font-bold">Option 2: Embassy Application</h2>
          </div>

          <div className="p-6">
            <FadeInUp>
              <div className="border-l-4 border-primary100 pl-4 mb-6">
                <p className="text-white">
                  If your country is not eligible for visa-free or visa-on-arrival
                  entry, you must apply in advance through a Tunisian embassy or
                  consulate.
                </p>
              </div>
            </FadeInUp>

            <FadeInUp>
              <h3 className="font-bold text-lg text-white mb-3">
                Application Process
              </h3>
            </FadeInUp>

            <motion.div 
              className="space-y-6"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <motion.div 
                className="flex"
                variants={itemVariants}
              >
                <div className="flex-shrink-0 mr-4">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center text-primary100 font-bold">
                    1
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-primary100 flex items-center">
                    <span className="mr-2">🏢</span>
                    Find Embassy
                  </h4>
                  <p className="text-sm text-white mt-1">
                    Locate your nearest Tunisian diplomatic mission
                  </p>
                </div>
              </motion.div>

              <motion.div 
                className="flex"
                variants={itemVariants}
              >
                <div className="flex-shrink-0 mr-4">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center text-primary100 font-bold">
                    2
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-primary100 flex items-center">
                    <span className="mr-2">📋</span>
                    Prepare Documents
                  </h4>
                  <p className="text-sm text-white mt-1">
                    Gather all required application materials
                  </p>
                  <ul className="list-disc ml-5 mt-2 text-sm text-white">
                    <li>Completed visa application form</li>
                    <li>Recent passport-sized photos</li>
                    <li>Flight itinerary & hotel booking</li>
                    <li>Invitation letter from conference organizers</li>
                    <li>Bank statements (proof of funds)</li>
                  </ul>
                </div>
              </motion.div>

              <motion.div 
                className="flex"
                variants={itemVariants}
              >
                <div className="flex-shrink-0 mr-4">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center text-primary100 font-bold">
                    3
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-primary100 flex items-center">
                    <span className="mr-2">📄</span>
                    Submit Application
                  </h4>
                  <p className="text-sm text-white mt-1">
                    Apply in person or by mail depending on embassy requirements
                  </p>
                </div>
              </motion.div>

              <motion.div 
                className="flex"
                variants={itemVariants}
              >
                <div className="flex-shrink-0 mr-4">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center text-primary100 font-bold">
                    4
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-primary100 flex items-center">
                    <span className="mr-2">💳</span>
                    Pay Fee
                  </h4>
                  <p className="text-sm text-white mt-1">
                    Visa fees vary by nationality and visa type
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </SlideInRight>
      </div>
    </Section>
  );
}

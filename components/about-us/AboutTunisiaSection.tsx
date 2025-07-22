"use client";

import Image from "next/image";
import ActionButton from "../ActionButton";
import Link from "next/link";
import {
  SlideInLeft,
  SlideInRight,
  FadeInUp,
} from "@/lib/animations/components";

const AboutTunisiaSection = () => {
  return (
    <section className="bg-dark flex justify-center items-center py-12 px-4 md:px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 md:gap-16 items-center">
        <SlideInLeft className="space-y-4 md:space-y-6 text-white order-2 md:order-1">
          <FadeInUp>
            <h2 className="text-3xl md:text-4xl font-bold">
              IEEE Tunisia Section
            </h2>
          </FadeInUp>

          <FadeInUp>
            <p className="text-base md:text-lg font-medium">
              IEEE Tunisia Section aims to spread IEEE Activities to all corners
              of the country through educational and technical activities,
              networking opportunities, and to develop technology and its
              applications for humanitarian goals. The section supports
              chapters, special interest groups, student activities and student
              awards.
            </p>
          </FadeInUp>
          <FadeInUp className="pt-2">
            <Link href="https://ieee.tn/" target="_blank">
              <ActionButton text="Learn More" />
            </Link>
          </FadeInUp>
        </SlideInLeft>
        <SlideInRight className="flex justify-center order-1 md:order-2 mb-8 md:mb-0">
          <Image
            src="https://res.cloudinary.com/dndykifci/image/upload/v1753200134/ieee-tunisia-section-pattern_o2iroq.png"
            alt="IEEE Tunisia Section logo"
            width={400}
            height={400}
            className="max-w-full h-auto"
          />
        </SlideInRight>
      </div>
    </section>
  );
};

export default AboutTunisiaSection;

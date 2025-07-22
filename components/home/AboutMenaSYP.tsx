"use client";

import Image from "next/image";
import ActionButton from "../ActionButton";
import Link from "next/link";
import {
  FadeInUp,
  SlideInLeft,
  SlideInRight,
} from "@/lib/animations/components";

export default function AboutSection() {
  return (
    <section className="bg-dark flex justify-center items-center py-12 px-4 md:px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 md:gap-16 items-center">
        <SlideInLeft className="space-y-4 md:space-y-6 text-white order-2 md:order-1">
          <FadeInUp>
            <h2 className="text-3xl md:text-4xl font-bold">MENASYP: About</h2>
          </FadeInUp>

          <FadeInUp>
            <p className="text-base md:text-lg font-medium">
              The IEEE R8 MENA Student and Young Professional Congress (MENASYP)
              is a premier regional event that unites students, young
              professionals, and industry leaders from across the MENA region.
            </p>
          </FadeInUp>

          <FadeInUp>
            <p className="text-base md:text-lg font-medium">
              Taking place from August 27-29, 2025, in Gammarth, Tunis, Tunisia,
              MENASYP 2025 aims to empower participants, foster professional
              growth, and build meaningful connections through a dynamic program
              of technical workshops, keynote sessions, industrial tours, and
              cultural activities.
            </p>
          </FadeInUp>

          <FadeInUp>
            <p className="text-base md:text-lg font-medium">
              This edition embraces the rich heritage of Tunisian folklore,
              infusing the event with cultural experiences that highlight
              Tunisia's traditions.
            </p>
          </FadeInUp>
          <FadeInUp className="pt-2">
            <Link href="/about-us">
              <ActionButton text="Learn More" />
            </Link>
          </FadeInUp>
        </SlideInLeft>
        <SlideInRight className="flex justify-center order-1 md:order-2 mb-8 md:mb-0">
          <Image
            src="https://res.cloudinary.com/dndykifci/image/upload/v1753194636/menasyp-stacked_bw3qs9.png"
            alt="Stacked IEEE images"
            width={800}
            height={400}
            className="max-w-full h-auto"
            priority
          />
        </SlideInRight>
      </div>
    </section>
  );
}

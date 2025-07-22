"use client";

import Image from "next/image";
import ActionButton from "../ActionButton";
import Link from "next/link";
import {
  SlideInLeft,
  SlideInRight,
  FadeInUp,
} from "@/lib/animations/components";

const Map = () => {
  return (
    <section className="bg-dark flex justify-center items-center py-12 px-4 md:px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 md:gap-16 items-center">
        <SlideInLeft className="space-y-4 md:space-y-6 text-white order-2 md:order-1">
          <FadeInUp>
            <h2 className="text-3xl md:text-4xl font-bold">
              The Heart of North Africa
            </h2>
          </FadeInUp>

          <FadeInUp>
            <p className="text-base md:text-lg font-medium">
              Tunisia is a vibrant country located in North Africa. It is
              characterized by the many cultures and civilizations that were
              established on its land. Tunisia is a true melting pot of Amazigh,
              Arab Muslim, Ottoman, Roman, and Carthage cultures.
            </p>
          </FadeInUp>
          <FadeInUp className="pt-2">
            <Link
              href="https://maps.app.goo.gl/PsDPbsZ3mMj3L9keA"
              target="_blank"
            >
              <ActionButton text="View on Maps" />
            </Link>
          </FadeInUp>
        </SlideInLeft>
        <SlideInRight className="flex justify-center order-1 md:order-2 mb-8 md:mb-0">
          <Image
            src="https://res.cloudinary.com/dndykifci/image/upload/v1753194634/tunisia-map_ajec6u.jpg"
            alt="Tunisia Map"
            width={600}
            height={400}
            className="max-w-full h-auto"
            priority
          />
        </SlideInRight>
      </div>
    </section>
  );
};

export default Map;

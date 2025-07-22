"use client";

import Image from "next/image";
import Link from "next/link";
import ActionButton from "../ActionButton";
import { cn } from "@/lib/utils";
import { FadeInUp, ScaleIn, SlideInLeft, SlideInRight } from "@/lib/animations/components";

const TunisiaImages = ({ isHomePage }: { isHomePage: boolean }) => {
  return (
    <div className="bg-dark py-8 px-4 md:px-6">
      <div className="flex flex-col gap-4 max-w-6xl mx-auto">
        <FadeInUp>
          <div className="w-full h-64 sm:h-72 md:h-80 lg:h-[25rem] relative">
            <Image
              src="https://res.cloudinary.com/dndykifci/image/upload/v1753194634/sneak-peak-1_btqrkk.jpg"
              alt="Bizerte port"
              fill
              className="object-cover tunisia-image-border"
            />
          </div>
        </FadeInUp>

        <div
          className={cn(
            "grid gap-4",
            isHomePage
              ? "grid-cols-1 sm:grid-cols-3"
              : "grid-cols-1 sm:grid-cols-2"
          )}
        >
          <SlideInLeft>
            <div className="relative h-64 sm:h-48 md:h-56 lg:h-72 overflow-hidden">
              <Image
                src="https://res.cloudinary.com/dndykifci/image/upload/v1753194635/sneak-peak-2_b5fxrd.png"
                alt="Eljemm Colosseum in Tunisia"
                fill
                className="object-cover tunisia-image-border"
              />
            </div>
          </SlideInLeft>

          {isHomePage && (
            <ScaleIn>
              <div className="flex flex-col items-center justify-center bg-[#1B1123] h-64 sm:h-48 md:h-56 lg:h-72 py-8">
                <div className="flex flex-col items-center justify-center text-white text-center gap-2 relative w-full h-full p-4">
                  <ScaleIn>
                    <Image
                      src="https://cdn.countryflags.com/thumbs/tunisia/flag-400.png"
                      alt="Tunisia flag symbol"
                      width={120}
                      height={80}
                      className="w-20 h-13 sm:w-20 sm:h-13 md:w-20 md:h-13 lg:w-24 lg:h-17"
                    />
                  </ScaleIn>
                  <FadeInUp>
                    <p className="text-xl sm:text-lg md:text-2xl lg:text-3xl font-bold">
                      Tunisia
                    </p>
                  </FadeInUp>

                  <FadeInUp>
                    <p className="font-medium text-sm sm:text-xs md:text-base lg:text-lg mb-2">
                      MENASYP 2025 Host Country
                    </p>
                  </FadeInUp>
                  <FadeInUp>
                    <Link href="about-tunisia">
                      <ActionButton
                        text="Learn More"
                        className="text-sm sm:text-xs md:text-sm"
                      />
                    </Link>
                  </FadeInUp>
                </div>
              </div>
            </ScaleIn>
          )}

          <SlideInRight>
            <div className="relative h-64 sm:h-48 md:h-56 lg:h-72 overflow-hidden">
              <Image
                src="https://res.cloudinary.com/dndykifci/image/upload/v1753194634/sneak-peak-3_e4yack.webp"
                alt="Ancient ruins with columns in Tunisia"
                fill
                className="object-cover tunisia-image-border"
              />
            </div>
          </SlideInRight>
        </div>

        <FadeInUp>
          <div className="w-full h-64 sm:h-72 md:h-80 lg:h-[25rem] relative overflow-hidden">
            <Image
              src="https://res.cloudinary.com/dndykifci/image/upload/v1753194635/sneak-peak-4_sh1zha.png"
              alt="Aerial view of Sousse in Tunisia"
              fill
              className="object-cover tunisia-image-border"
            />
          </div>
        </FadeInUp>
      </div>
    </div>
  );
};

export default TunisiaImages;

"use client";

import TextWithPattern from "./TextWithPattern";
import { FadeInUp } from "@/lib/animations/components";

const Section = ({
  title,
  description,
  children,
  id,
  className = "",
  disableAnimation = false,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
  id?: string;
  className?: string;
  disableAnimation?: boolean;
}) => {
  return (
    <section
      id={id}
      className={`bg-dark flex flex-col py-8 sm:py-10 md:py-12 px-3 sm:px-4 ${className}`}
    >
      <TextWithPattern title={title} description={description} />

      {disableAnimation ? children : <FadeInUp>{children}</FadeInUp>}
    </section>
  );
};

export default Section;

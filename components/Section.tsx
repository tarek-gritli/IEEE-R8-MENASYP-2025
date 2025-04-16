import TextWithPattern from "./TextWithPattern";

const Section = ({
  title,
  description,
  children,
  className = "",
}: {
  title: string;
  description: string;
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <section
      id="partners"
      className={`bg-dark flex flex-col py-8 sm:py-10 md:py-12 px-3 sm:px-4 ${className}`}
    >
      <TextWithPattern title={title} description={description} />

      {children}
    </section>
  );
};

export default Section;

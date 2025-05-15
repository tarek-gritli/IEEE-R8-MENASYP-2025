const RegistrationForm = () => {
  return (
    <section
      id="registration-form"
      className="max-w-6xl mx-auto px-4 md:px-6 py-8"
    >
      <div className="w-full overflow-hidden rounded-lg shadow-lg bg-white">
        <div className="aspect-w-16 aspect-h-9 w-full min-h-[700px]">
          <iframe
            src="https://docs.google.com/forms/d/e/1FAIpQLScFCCQVGRF18c8yV5CHe9lRYOmvH46etZZReANLzBBxP-DTLA/viewform?embedded=true"
            width="100%"
            height="100%"
            frameBorder="0"
            marginHeight={0}
            marginWidth={0}
            className="w-full h-full min-h-[700px]"
            title="Registration Form"
            loading="lazy"
          >
            Loading…
          </iframe>
        </div>
      </div>
    </section>
  );
};

export default RegistrationForm;

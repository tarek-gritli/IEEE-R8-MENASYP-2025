const RegistrationForm = () => {
  return (
    <section
      id="registration-form"
      className="max-w-6xl mx-auto px-4 md:px-6 py-8"
    >
      <div className="w-full overflow-hidden rounded-lg shadow-lg bg-white">
        <div className="aspect-w-16 aspect-h-9 w-full min-h-[700px]">
          <iframe
            src="https://docs.google.com/forms/d/e/1FAIpQLSde8U_ZMy4Eznt_hVXxnYnMHxauBb0Tn42-44niWC0HVbT3xw/viewform?usp=sharing&ouid=111016079671431046009"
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

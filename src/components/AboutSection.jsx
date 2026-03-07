function AboutSection() {
  return (
    <>
      <section id="about" className="container py-20 px-6 animate-fade-in">
        <div className="max-w-3xl mx-auto border border-border rounded-xl p-10 bg-background">
          <h2 className="text-xl md:text-4xl font-bold text-foreground pb-6 ">
            About Me
          </h2>
          <ul className="grid md:grid-cols-2 gap-8 text-left">
            <li>
              <span className="text-primary font-semibold">
                Frontend Developer
              </span>{" "}
              with 2.5+ years of experience building responsive web applications
              using{" "}
              <span className="text-primary font-semibold">
                HTML5, CSS3, JavaScript, jQuery, and React
              </span>
              .
            </li>
            <li>
              Skilled in{" "}
              <span className="text-primary font-semibold">
                UI development, DOM manipulation, responsive design, and
                performance optimization
              </span>
              , with experience mentoring students and creating user-friendly
              web interfaces.
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}

export default AboutSection;

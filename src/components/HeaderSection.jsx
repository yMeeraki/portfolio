function HeaderSection() {
  return (
    <header id="home" className="relative min-h-screen flex items-center justify-center">
      
      <section className="container text-center space-y-6">

        <h1 className="text-4xl md:text-6xl font-bold text-foreground">
          Hi, I am <span className="text-primary">
            Yukti Gupta
          </span>
        </h1>

        <h3 className="text-xl md:text-2xl text-foreground/80">
          I am a <span className="text-primary font-semibold">
            Web Developer
          </span>
        </h3>

        <p className="max-w-xl mx-auto text-foreground/70">
          I build modern, responsive web applications using React, JavaScript,
          and modern frontend technologies.
        </p>

        <div className="flex justify-center gap-4 pt-4">

          <a
            href="#projects"
            className="px-6 py-3 bg-primary text-white rounded-lg hover:opacity-90 transition"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="px-6 py-3 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition"
          >
            Contact Me
          </a>

        </div>

      </section>

    </header>
  );
}

export default HeaderSection;
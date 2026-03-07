function HeaderSection() {
  return (
    <header
      id="home"
      className="relative min-h-screen flex items-center justify-center"
    >
      <section className="container text-center space-y-6 bg-background/80">
        <h1 className="text-4xl md:text-6xl font-bold text-foreground">
          Hi, I'm <span className="text-primary">Yukti Gupta</span>
        </h1>

        <h3 className="text-xl md:text-2xl text-secondary font-semibold">
          Frontend / Web Developer
        </h3>

        <p className="max-w-xl mx-auto text-foreground/80">
          I build responsive and user-friendly web applications using
          <span className="text-primary">
            {" "}
            HTML, CSS, JavaScript, and React
          </span>
          . I enjoy turning ideas into clean, functional interfaces and creating
          smooth user experiences across devices.
        </p>

        <div className="flex justify-center gap-4 pt-4">
          <a
            href="https://github.com/yMeeraki"
            className="px-6 py-3 bg-primary text-black rounded-lg hover:bg-secondary transition"
          >
            Github
          </a>

          <a
            href="https://www.linkedin.com/in/yukti-gupta-developer"
            className="px-6 py-3 border border-primary text-primary rounded-lg hover:bg-secondary hover:text-black transition"
          >
            LinkedIn
          </a>
        </div>
      </section>
    </header>
  );
}

export default HeaderSection;

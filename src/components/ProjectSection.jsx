import scriblio from "../assets/images/scibilio.png";
import crypto from "../assets/images/crypto.png";
import portfolio from "../assets/images/portfolio.png";

function ProjectSection() {
  const projects = [
    {
      img: scriblio,
      name: "Scriblio – Blog Application",
      description:
        "A responsive blog platform built with Vanilla JavaScript and Tailwind CSS that allows users to create, edit, search, and manage blog posts with full CRUD functionality.",
      tech: ["HTML5", "JavaScript", "Tailwind CSS"],
      github: "https://github.com/yMeeraki/Scriblio",
      live: "https://scriblio.netlify.app/",
    },
    {
      img: crypto,
      name: "Crypto Store – Cryptocurrency Dashboard",
      description:
        "A responsive cryptocurrency dashboard featuring sidebar navigation and flip-card UI to display crypto information.",
      tech: ["HTML5", "CSS3", "Flexbox", "Grid"],
      github: "https://github.com/yMeeraki/crypto-store",
      live: "https://crypto-store-singlepage.netlify.app/",
    },
    {
      img: portfolio,
      name: "Developer Portfolio",
      description:
        "Personal portfolio website showcasing projects, technical skills, and experience with responsive design and modern UI layout.",
      tech: ["React", "Tailwind CSS", "JavaScript"],
      github: "https://github.com/yMeeraki/portfolio",
      live: "https://yukti-gupta-portfolio.netlify.app/",
    },
  ];
  return (
    <section id="projects" className="py-20 overflow-hidden container">
      <h2 className="text-4xl font-bold text-center mb-16">Projects</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center items-center">
        {projects.map((project, key) => {
          return (
            <div
              key={key}
              className="flip-card hover:scale-105 transition-transform duration-300 hover:cursor-pointer "
            >
              <div className="flip-card-inner">
                <div className="flip-card-front flex items-center justify-center bg-card/10 p-3">
                  <img
                    src={project.img}
                    alt={project.name}
                    className="max-w-full max-h-full object-contain rounded-lg"
                  />
                </div>
                <div className="flip-card-back flex flex-col gap-5 p-6 bg-card/10 backdrop-blur-xs">
                  <h3 className="text-xl text-secondary">{project.name}</h3>
                  <p className="text-foreground/80 text-sm ">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap justify-center gap-2">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs bg-gray-200 text-black rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex justify-center gap-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 bg-primary text-black rounded-lg hover:bg-secondary transition"
                    >
                      GitHub
                    </a>

                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-3 border border-primary text-primary rounded-lg hover:bg-secondary hover:text-black transition"
                      >
                        Live
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default ProjectSection;

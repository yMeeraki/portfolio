import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

function ExperienceTimeline() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const experiences = [
    {
      role: "Frontend Developer Trainee",
      company: "Invact Metaversity",
      duration: "Jul 2023 – Feb 2024",
      points: [
        "Developed responsive web pages using HTML, CSS, and JavaScript.",
        "Implemented interactive UI features.",
        "Debugged frontend issues and improved performance.",
      ],
    },
    {
      role: "Software Developer Trainee",
      company: "neoG Camp",
      duration: "Feb 2024 – Apr 2025",
      points: [
        "Built UI components using React and JavaScript.",
        "Developed responsive layouts using HTML, CSS, and Bootstrap.",
        "Worked with reusable component-based architecture.",
      ],
    },

    {
      role: "Web Development Mentor",
      company: "Codeyoung",
      duration: "May 2025 – Present",
      points: [
        "Mentored 20+ students in HTML, CSS, and JavaScript.",
        "Conducted live coding sessions and guided frontend projects.",
        "Strengthened fundamentals in JavaScript and DOM manipulation.",
      ],
    },
  ];

  return (
    <section id="experience" className="py-30 container bg-primary/10  backdrop-blur-sm" ref={ref}>
      <h2 className="text-4xl font-bold text-center mb-16">Experience</h2>

      <div className="relative ml-4">
        {/* Background Line */}
        <div className="absolute left-0 top-0 w-[2px] h-full bg-gray-300"></div>

        {/* Animated Progress Line */}
        <motion.div
          style={{ height }}
          className="absolute left-0 top-0 w-[2px] bg-primary"
        />

        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="relative mb-10 ml-6"
          >
            {/* Timeline Dot */}
            <motion.span
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.4 }}
              className="absolute w-4 h-4 bg-primary rounded-full -left-2 top-1"
            />

            <h3 className="text-xl font-semibold">
              {exp.role} | {exp.company}
            </h3>

            <p className="text-sm text-secondary mb-3">{exp.duration}</p>

            <ul className="ml-5 space-y-1 text-sm text-foreground/80">
              {exp.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default ExperienceTimeline;

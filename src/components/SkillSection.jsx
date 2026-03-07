import {
  Code,
  FileCode,
  GitBranch,
  Globe,
  Cpu,
  Layers,
} from "lucide-react";
import { FaCss3, FaGithub, FaHtml5, FaJs, FaReact } from "react-icons/fa";

function SkillsSection() {
  const skills = [
    { name: "HTML5", icon: <FaHtml5/> },
    { name: "CSS3", icon: <FaCss3 /> },
    { name: "JavaScript", icon: <FaJs /> },
    { name: "React", icon: <FaReact /> },
    { name: "jQuery", icon: <Code /> },
    { name: "Git", icon: <GitBranch /> },
    { name: "Github", icon: <FaGithub /> },
    { name: "Web", icon: <Globe /> },
  ];

  return (
    <section className="py-28 overflow-hidden bg-foreground/40 text-background">
      <h2 className="text-4xl font-bold text-center mb-16">Skills</h2>

      <div className="relative overflow-hidden">
        <div className="flex gap-16 animate-marquee">
          {skills.map((skill, key) => {
            return (
              <div
                key={key}
                className="flex items-center gap-2 text-xl hover:scale-110 hover:cursor-pointer hover:text-secondary"
              >
                {skill.icon} <span>{skill.name}</span>
              </div>
            );
          })}
          {/* duplicate for smooth loop */}
          {skills.map((skill, index) => (
            <div
              key={"copy" + index}
              className="flex items-center gap-2 text-xl hover:scale-110 hover:cursor-pointer hover:text-secondary"
            >
              {skill.icon}
              <span>{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;

import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="border-t border-primary-300 py-8 mt-20">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left Side */}
        <div className="text-center md:text-left">
          <h3 className="text-xl font-semibold text-primary">Yukti Gupta</h3>
          <p className="text-sm text-gray-500">
            Frontend Developer | React | JavaScript
          </p>
        </div>

        {/* Social Links */}
        <div className="flex gap-6 text-xl">
          <a
            href="https://github.com/yMeeraki"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/yukti-gupta-developer/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin />
          </a>

          <a
            href="mailto:yukti.gupta.108@gmail.com"
          >
            <FaEnvelope />
          </a>
        </div>

        {/* Copyright */}
        <p className="text-sm text-gray-500 text-center md:text-right">
          © {new Date().getFullYear()} Yukti Gupta. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;

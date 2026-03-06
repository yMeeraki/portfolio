import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { Menu, X } from "lucide-react";

function NavBar() {
  const navItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  const [scrolling, setScrolling] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleScroll = () => {
    setScrolling(window.scrollY > 10);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300
      ${scrolling ? "bg-background/70 backdrop-blur-md shadow-lg" : "bg-transparent"}`}
    >
      <div className="container flex justify-between items-center px-8 py-4">

        {/* Logo */}
        <a
          className="tracking-widest text-primary text-xl font-bold flex items-center"
          href="#home"
        >
          <span className="text-foreground">Portfolio</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8">
          {navItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="text-foreground/80 hover:text-primary transition-colors"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Right Side Controls */}
        <div className="flex items-center gap-4">

          <ThemeToggle />

          {/* Hamburger Button */}
          <button
            className="md:hidden text-foreground cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>

        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-background/85  border-t border-border flex flex-col items-center gap-6 py-6">
          {navItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="text-foreground/80 hover:text-primary transition-colors text-lg"
            >
              {item.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

export default NavBar;
import AboutSection from "../components/AboutSection.jsx";
import BackgroundAnimation from "../components/BackgroundAnimation.jsx";
import ExperienceTimeline from "../components/ExperienceTimeline.jsx";
import Footer from "../components/Footer.jsx";
import HeaderSection from "../components/HeaderSection.jsx";
import NavBar from "../components/NavBar.jsx";
import ProjectSection from "../components/ProjectSection.jsx";
import SkillSection from "../components/SkillSection.jsx";

function HomePage() {
  return (
    <>
      <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
        {/* BackgroundAnimation Effect */}
        <BackgroundAnimation />

        {/* NavBar */}
        <NavBar />
        {/* Main Content */}
        <HeaderSection />
        <AboutSection />
        <SkillSection />
        <ProjectSection />
        <ExperienceTimeline />
        {/* Footer */}
        <Footer />
      </div>
    </>
  );
}

export default HomePage;

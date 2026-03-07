import AboutSection from "../components/AboutSection.jsx";
import BackgroundAnimation from "../components/BackgroundAnimation.jsx";
import HeaderSection from "../components/HeaderSection.jsx";
import NavBar from "../components/NavBar.jsx";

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
        <AboutSection className="fade-in"/>
        {/* Footer */}
      </div>
    </>
  );
}

export default HomePage;

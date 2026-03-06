import BackgroundAnimation from "../components/BackgroundAnimation.jsx";
import HeaderSection from "../components/HeaderSection.jsx";
import NavBar from "../components/NavBar.jsx";

function HomePage() {
  return (
    <>
      <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
        {/* BackgroundAnimation Effect */}
        <BackgroundAnimation />
        {/* Theme Toggle
        <ThemeToggle /> */}

        {/* NavBar */}
        <NavBar />
        {/* Main Content */}
        <HeaderSection />
        {/* Footer */}
      </div>
    </>
  );
}

export default HomePage;

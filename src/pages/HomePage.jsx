import BackgroundAnimation from "../components/BackgroundAnimation.jsx";
import ThemeToggle from "../components/ThemeToggle.jsx";

function HomePage() {
  return (
    <>
      <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
        {/* BackgroundAnimation Effect */}
        <BackgroundAnimation />
        {/* Theme Toggle */}
        <ThemeToggle />

        {/* NavBar */}

        {/* MainContent */}

        {/* Footer */}
      </div>
    </>
  );
}

export default HomePage;

import { useEffect, useState } from "react";

function BackgroundAnimation() {
  const [stars, setStars] = useState([]);

  const generateStarAnimation = () => {
    const countStars = Math.floor(
      (window.innerHeight * window.innerWidth) / 1000
    );

    const neonColors = [
      "#ffffff",
      "#00CAFF",
      "#F6287D",
      "#2CFF05",
      "#B915CC",
    ];

    const newStars = [];

    for (let i = 0; i < countStars; i++) {
      const color = neonColors[Math.floor(Math.random() * neonColors.length)];

      newStars.push({
        id: i,
        size: Math.random() * 3 + 1,
        x: Math.random() * 100,
        y: Math.random() * 100,
        opacity: Math.random(),
        animationDuration: Math.random() * 5 + 1,
        color: color,
      });
    }

    setStars(newStars);
  };

  useEffect(() => {
    generateStarAnimation();
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden">
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full animate-float"
          style={{
            width: `${star.size}px`,
            height: `${star.size}px`,
            left: `${star.x}%`,
            top: `${star.y}%`,
            opacity: star.opacity,
            background: star.color,
            animationDuration: `${star.animationDuration}s`,
            animationDelay: `${Math.random() * 2}s`,
          }}
        ></div>
      ))}
    </div>
  );
}

export default BackgroundAnimation;
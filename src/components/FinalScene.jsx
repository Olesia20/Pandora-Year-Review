import "./FinalScene.css";

function FinalScene({ language, progress }) {
  const opacity = Math.min(progress * 5, 1);
  const scale = 0.85 + opacity * 0.15;

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <section className={`final-scene ${language}`}>
      <div
        className="final-scene-content"
        style={{
          opacity,
          transform: `scale(${scale})`,
        }}
      >
        <p>
          {language === "en"
            ? "Thank you for being here!"
            : "Дякуємо за увагу!"}
        </p>

        <p>
          {language === "en"
            ? "This was my Year in Review 2026."
            : "Це були мої підсумки 2026 року."}
        </p>

        <h3>
          {language === "en"
            ? "See you at our theatre next year!"
            : "Побачимось у нашому театрі наступного року!"}
        </h3>

        <h2>
          {language === "en" ? "Happy New Year! 🎭✨" : "З Новим роком! 🎭✨"}
        </h2>

        <button className="back-to-top" onClick={handleBackToTop}>
          <span>↑</span>
          {language === "en"
            ? "BACK TO THE BEGINNING"
            : "ПОВЕРНУТИСЯ НА ПОЧАТОК"}
        </button>
      </div>
    </section>
  );
}

export default FinalScene;

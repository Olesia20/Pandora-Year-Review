import { useState, useEffect } from "react";
import "./App.css";
import LanguageSwitcher from "./components/LanguageSwitcher";
import Curtains from "./components/Curtains";

function App() {
  const [language, setLanguage] = useState("en");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const value = Math.min(
        Math.max(window.scrollY / window.innerHeight, 0),
        1,
      );

      setProgress(value);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const content = {
    en: {
      title: "Ladies and gentlemen…",
      subtitle: "Please take your seats. The show is about to begin!",
      scroll: "SCROLL TO BEGIN SHOW",
    },
    ua: {
      title: "Пані та панове…",
      subtitle: "Прошу займати свої місця. Вистава ось-ось розпочнеться!",
      scroll: "ПРОКРУТІТЬ, ЩОБ ПОЧАТИ ВИСТАВУ",
    },
  };

  return (
    <main className="show-scroll-track">
      <section className="theater-intro">
        <LanguageSwitcher language={language} onLanguageChange={setLanguage} />

        <div className={`intro-content ${language}`}>
          <h1>{content[language].title}</h1>
          <h2>{content[language].subtitle}</h2>
        </div>

        <div className={`scroll-prompt ${language}`}>
          {content[language].scroll}
        </div>

        <Curtains progress={progress} />
      </section>

      <div className="scroll-space" />
    </main>
  );
}

export default App;

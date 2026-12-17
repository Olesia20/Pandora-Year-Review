import { useState, useEffect } from "react";
import "./App.css";
import LanguageSwitcher from "./components/LanguageSwitcher";
import Curtains from "./components/Curtains";
import ActDivider from "./components/ActDivider";
import PhotoScene from "./components/PhotoScene";
import FinalScene from "./components/FinalScene";
import dusyaPhoto from "./assets/photos/dusia-photo/dusya17.jpg";
import dusyaPhoto2 from "./assets/photos/dusia-photo/dusya2.jpg";
import dusyaPhoto3 from "./assets/photos/dusia-photo/dusya4.jpg";
import dusyaPhoto4 from "./assets/photos/dusia-photo/dusya9.jpg";
import dusyaPhoto5 from "./assets/photos/dusia-photo/dusya3.jpg";
import dusyaPhoto6 from "./assets/photos/dusia-photo/dusya1.jpg";
import dusyaPhoto7 from "./assets/photos/dusia-photo/dusya7.jpg";
import dusyaPhoto8 from "./assets/photos/dusia-photo/dusya8.jpg";
import dusyaPhoto9 from "./assets/photos/dusia-photo/dusya10.jpg";
import dusyaPhoto10 from "./assets/photos/dusia-photo/dusya13.jpg";
import dusyaPhoto11 from "./assets/photos/dusia-photo/dusya14.jpg";
import dusyaPhoto12 from "./assets/photos/dusia-photo/dusya11.jpg";
import dusyaPhoto13 from "./assets/photos/dusia-photo/dusya12.jpg";
import dusyaPhoto14 from "./assets/photos/dusia-photo/dusya16.jpg";
import dusyaPhoto15 from "./assets/photos/dusia-photo/dusya15.jpg";

function App() {
  const [language, setLanguage] = useState("en");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const value = Math.max(window.scrollY / (window.innerHeight * 2.5), 0);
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

      theater: "THE ONE-ACTOR THEATRE",
      showTitle: "YEAR IN REVIEW 2026",
      genre: "A comedy in two acts",
      author: "Written by",
      author1: "Olesia Kononova",
      photographer: "Photography",
      design: "Art direction",
      heroine: "The leading character",
      heroineText: "Pandora, but everyone calls her Dusya",
      setting: "Setting",
      settingText: "Dusya's life with her humans",
      narration: "Narrated",
      narrationText: "By the leading lady herself — Dusya",

      act: "ACT I",
      actTitle: "An Introduction and First Highlights",
      actDescription: "Dusya sits among the flowers, lost in thought...",

      dusyaGreeting: "Hello, humans! I'm Dusya!",
      dusyaStory:
        "I'm sitting here, looking back on my year and already dreaming up new adventures for my fluffy little derrière!",
      act2: "ACT II",
      act2Title: "Continuation of Act I",
      act2Description:
        "Dusya is lying in bed, pretending to be one of the humans…",
    },

    ua: {
      title: "Пані та панове…",
      subtitle: "Прошу займати свої місця. Вистава ось-ось розпочнеться!",
      scroll: "ПРОКРУТІТЬ, ЩОБ ПОЧАТИ ВИСТАВУ",

      theater: "ТЕАТР ОДНОГО АКТОРА",
      showTitle: "ПІДСУМОК РОКУ 2026",
      genre: "Комедія на 2 дії",
      author: "Автор",
      author1: "Олеся Кононова",
      photographer: "Фотограф",
      design: "Художнє оформлення",
      heroine: "Головна дійова особа",
      heroineText: "Пандора, але всі кличуть її Дуся",
      setting: "Місце дії",
      settingText: "Життя Дусі з кожаними",
      narration: "Оповідь",
      narrationText: "Від імені головної героїні — Дусі",

      act: "ДІЯ ПЕРША",
      actTitle: "ЗНАЙОМСТВО І ПЕРШІ ПІДСУМКИ",
      actDescription: "Дуся сидить серед квітів і задумливо гадає…",

      dusyaGreeting: "Привіт, кожані! Я — Дуся!",
      dusyaStory:
        "Сиджу тут, підбиваю підсумки року й уже вигадую нові пригоди для своєї пухнастої дупи!",
      act2: "ДІЯ ДРУГА",
      act2Title: "Продовження першої дії",
      act2Description: "Дуся лежить у ліжку й прикидається кожанкою…",
    },
  };

  // Фотографії першої дії
  const firstActScenes = [
    {
      image: dusyaPhoto,
      text: {
        en: `${content.en.dusyaGreeting} ${content.en.dusyaStory}`,
        ua: `${content.ua.dusyaGreeting} ${content.ua.dusyaStory}`,
      },
    },
    {
      image: dusyaPhoto2,
      text: {
        en: "Well, I was the queen-all 365 days of the year!",
        ua: "Отже, я була королевою-усі 365 днів!",
      },
    },
    {
      image: dusyaPhoto3,
      text: {
        en: "And, of course, I was a ballerina whenever I felt like it.!",
        ua: "А ще, звичайно,Я була балериною, коли мала настрій.",
      },
    },
    {
      image: dusyaPhoto4,
      text: {
        en: "And sometimes I was the MonaCat!",
        ua: "А деколи я була  МонаКиця!",
      },
    },
    {
      image: dusyaPhoto5,
      text: {
        en: "I am a queen again",
        ua: "Знов я королева!",
      },
    },
    {
      image: dusyaPhoto6,
      text: {
        en: "And I am a ballerina again",
        ua: "І знов я балерина!",
      },
    },
    {
      image: dusyaPhoto7,
      text: {
        en: "I was a queen and a ballerina so many times!",
        ua: "Багато я була королева і балерина!",
      },
    },
    {
      image: dusyaPhoto8,
      text: {
        en: "And, of course, I was a little sausage!",
        ua: "І звичайно я була маленька сосиска!",
      },
    },
  ];

  // Фотографії другої дії — додамо наступні 8
  const secondActScenes = [
    {
      image: dusyaPhoto9,
      text: {
        en: "Yes, yes, here I am, lounging around like a human!",
        ua: "Так, так я тут типу кожанка лежу!",
      },
    },
    {
      image: dusyaPhoto10,
      text: {
        en: "I’m lounging on a human too!",
        ua: "Також я на кожанці лежу!",
      },
    },
    {
      image: dusyaPhoto11,
      text: {
        en: "And I worked as an electrician, No days off!",
        ua: "А ще я працювала електриком.Без вихідних!",
      },
    },
    {
      image: dusyaPhoto12,
      text: {
        en: "And I worked out a lot, too. Hard work every day!",
        ua: "І дуже багато займалась спортом. Кожень день важка праця!",
      },
    },
    {
      image: dusyaPhoto13,
      text: {
        en: "And, of course, I did a lot of reading, too!",
        ua: "Звичайно я ще багато читала!",
      },
    },
    {
      image: dusyaPhoto14,
      text: {
        en: "And, of course, I sang every day. My concerts were free!",
        ua: "Авжеж я співала щодня. Мої концерти були безкоштовними!!",
      },
    },
    {
      image: dusyaPhoto15,
      text: {
        en: "The year was very eventful-lots of work, but also planty of rest",
        ua: "Рік був дуже насичений, багато праці, але і багато відпочинку",
      },
    },
  ];

  const clamp = (value) => Math.min(Math.max(value, 0), 1);

  // Театральний вступ
  const curtainProgress = clamp(progress / 0.48);

  const introProgress = clamp((progress - 0.52) / 0.18);
  const introOpacity = 1 - introProgress;
  const introScale = 1 + introProgress * 1.5;

  // Програмка
  const infoProgress = clamp((progress - 0.74) / 0.18);
  const infoFade = clamp((progress - 0.92) / 0.08);
  const infoOpacity = infoProgress * (1 - infoFade);

  // Перша дія
  const actProgress = clamp((progress - 1.0) / 0.45);
  const actFadeOut = clamp((progress - 1.3) / 0.18);

  // Перша дія — фотографії
  const firstPhotoStart = 1.5;
  const photoInterval = 1.0;

  // Початок другої дії після перших 8 фото
  const secondActStart =
    firstPhotoStart + firstActScenes.length * photoInterval;

  const secondActProgress = clamp((progress - secondActStart) / 0.45);

  const secondActFadeOut = clamp((progress - (secondActStart + 0.65)) / 0.18);

  // Фотографії другої дії
  const secondPhotoStart = secondActStart + 1.0;

  // Фінальна сцена після всіх фотографій
  const finalStart = secondPhotoStart + secondActScenes.length * photoInterval;

  const finalProgress = clamp((progress - finalStart) / 0.35);

  // Закриття гардин
  const curtainCloseStart = finalStart + 0.35;
  const curtainCloseProgress = clamp((progress - curtainCloseStart) / 0.35);

  const finalCurtainProgress = curtainProgress * (1 - curtainCloseProgress);

  // Автоматична висота прокручування
  const maxProgress = curtainCloseStart + 0.35;
  const trackHeight = (1 + maxProgress * 2.5) * 100;

  return (
    <main className="show-scroll-track" style={{ height: `${trackHeight}vh` }}>
      <section className="theater-intro">
        <LanguageSwitcher language={language} onLanguageChange={setLanguage} />

        <div
          className={`intro-content ${language}`}
          style={{
            opacity: introOpacity,
            transform: `scale(${introScale})`,
          }}
        >
          <h1>{content[language].title}</h1>
          <h2>{content[language].subtitle}</h2>
        </div>

        <div
          className={`show-info ${language}`}
          style={{
            opacity: infoOpacity,
            transform: `translate(-50%, calc(-50% + ${(1 - infoOpacity) * 25}px))`,
          }}
        >
          <div className="show-info-heading">
            <span>{content[language].theater}</span>
            <h2>{content[language].showTitle}</h2>
            <p>{content[language].genre}</p>
          </div>

          <div className="show-info-credits">
            <div>
              <span>{content[language].author}</span>
              <p>{content[language].author1}</p>
            </div>
            <div>
              <span>{content[language].photographer}</span>
              <p>{content[language].author1}</p>
            </div>
            <div>
              <span>{content[language].design}</span>
              <p>{content[language].author1}</p>
            </div>
          </div>

          <div className="show-info-story">
            <div>
              <span>{content[language].heroine}</span>
              <h3>{content[language].heroineText}</h3>
            </div>

            <div>
              <span>{content[language].setting}</span>
              <h3>{content[language].settingText}</h3>
            </div>

            <div>
              <span>{content[language].narration}</span>
              <h3>{content[language].narrationText}</h3>
            </div>
          </div>
        </div>

        {/* Перша дія */}
        <ActDivider
          number={content[language].act}
          title={content[language].actTitle}
          description={content[language].actDescription}
          language={language}
          progress={actProgress}
          fadeOut={actFadeOut}
        />

        {firstActScenes.map((scene, index) => {
          const sceneStart = firstPhotoStart + index * photoInterval;
          const sceneProgress = clamp((progress - sceneStart) / 0.7);
          const sceneFadeOut = clamp((progress - (sceneStart + 0.75)) / 0.2);

          return (
            <PhotoScene
              key={`first-${index}`}
              image={scene.image}
              text={scene.text}
              language={language}
              progress={sceneProgress}
              fadeOut={sceneFadeOut}
            />
          );
        })}

        {/* Друга дія */}
        <ActDivider
          number={content[language].act2}
          title={content[language].act2Title}
          description={content[language].act2Description}
          language={language}
          progress={secondActProgress}
          fadeOut={secondActFadeOut}
        />

        {secondActScenes.map((scene, index) => {
          const sceneStart = secondPhotoStart + index * photoInterval;
          const sceneProgress = clamp((progress - sceneStart) / 0.7);
          const sceneFadeOut = clamp((progress - (sceneStart + 0.75)) / 0.2);

          return (
            <PhotoScene
              key={`second-${index}`}
              image={scene.image}
              text={scene.text}
              language={language}
              progress={sceneProgress}
              fadeOut={sceneFadeOut}
            />
          );
        })}

        <FinalScene language={language} progress={finalProgress} />
        <div
          className={`scroll-prompt ${language}`}
          style={{
            opacity: Math.max(0, 1 - progress * 10),
            animation: progress > 0 ? "none" : undefined,
          }}
        >
          {content[language].scroll}
        </div>

        <Curtains progress={finalCurtainProgress} />
      </section>

      <div className="scroll-space" />
    </main>
  );
}

export default App;

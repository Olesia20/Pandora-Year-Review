function LanguageSwitcher({ language, onLanguageChange }) {
  return (
    <div className="language-switcher">
      <button
        className={language === "en" ? "active" : ""}
        onClick={() => onLanguageChange("en")}
      >
        EN
      </button>
      <span>/</span>
      <button
        className={language === "ua" ? "active" : ""}
        onClick={() => onLanguageChange("ua")}
      >
        UA
      </button>
    </div>
  );
}

export default LanguageSwitcher;

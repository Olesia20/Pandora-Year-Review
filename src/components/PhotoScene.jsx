import "./PhotoScene.css";

function PhotoScene({ image, text, language, progress, fadeOut }) {
  const opacity = Math.min(progress * 5, 1) * (1 - fadeOut);
  const scale = 1 + progress * 0.35;

  return (
    <section
      className="photo-scene"
      style={{
        opacity: opacity > 0 ? 1 : 0,
        zIndex: progress > 0 && fadeOut < 1 ? 4 : 3,
      }}
    >
      <img
        className="photo-scene-image"
        src={image}
        alt="Dusya"
        style={{
          opacity,
          transform: `translate(-50%, -50%) scale(${scale})`,
        }}
      />

      <div className={`photo-scene-caption ${language}`} style={{ opacity }}>
        {text[language]}
      </div>
    </section>
  );
}

export default PhotoScene;

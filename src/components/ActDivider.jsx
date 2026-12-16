import "./ActDivider.css";

function ActDivider({
  number,
  title,
  description,
  language,
  progress,
  fadeOut,
}) {
  const opacity = Math.min(progress * 5, 1) * (1 - fadeOut);
  const scale = 0.85 + Math.min(progress * 5, 1) * 0.15;

  return (
    <section className={`act-divider ${language}`}>
      <div
        className="act-divider-content"
        style={{
          opacity,
          transform: `scale(${scale})`,
        }}
      >
        <span>{number}</span>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </section>
  );
}

export default ActDivider;

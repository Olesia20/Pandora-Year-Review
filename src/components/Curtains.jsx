function Curtains({ progress }) {
  const leftTransform = `translateX(${-progress * 100}%)`;
  const rightTransform = `translateX(${progress * 100}%)`;

  return (
    <div className="curtains">
      <div
        className="curtain curtain-left"
        style={{ transform: leftTransform }}
      />

      <div
        className="curtain curtain-right"
        style={{ transform: rightTransform }}
      />
    </div>
  );
}

export default Curtains;

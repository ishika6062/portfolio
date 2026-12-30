export default function Name() {
  return (
    <h1 className="cover" aria-label="Ishika Patel">
      {["Ishika", "Patel"].map((word, row) => (
        <span key={word} aria-hidden="true">
          {[...word].map((letter, i) => (
            <b
              key={i}
              style={
                /** @type {React.CSSProperties} */ ({ "--order": row * 6 + i })
              }
            >
              {letter}
            </b>
          ))}
        </span>
      ))}
    </h1>
  );
}

export default function SolrayBridge() {
  return (
    <section
      className="py-16 px-6 md:px-16 lg:px-32 xl:px-48"
      style={{ backgroundColor: "#120e06", borderTop: "1px solid rgba(232,130,26,0.12)" }}
    >
      <div className="max-w-xl">
        <p
          className="font-courier text-sun-amber mb-4 rotate-neg-sm"
          style={{
            fontSize: "0.72rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            display: "inline-block",
            opacity: 0.8,
          }}
        >
          For the night science.
        </p>

        <p
          className="font-courier text-aged-paper mb-6"
          style={{ fontSize: "clamp(0.85rem, 1.5vw, 1rem)", lineHeight: 1.85, opacity: 0.7 }}
        >
          While Bobby speaks in the light, Solray AI reads your chart in the dark.
          <br />
          Your astrology, Human Design, and Gene Keys.
          <br />
          Calculated live. Every morning.
        </p>

        <a
          href="https://solray.ai"
          target="_blank"
          rel="noopener noreferrer"
          className="font-courier text-sun-amber rough-underline"
          style={{
            fontSize: "0.88rem",
            letterSpacing: "0.06em",
            textDecoration: "none",
          }}
        >
          solray.ai
        </a>
      </div>
    </section>
  );
}

"use client";

export default function SunHero() {
  return (
    <section className="relative min-h-screen bg-tent-black flex flex-col items-center justify-center overflow-hidden px-6">
      {/* Warmer, broader ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 46%, rgba(232,130,26,0.13) 0%, rgba(201,70,26,0.04) 50%, transparent 72%)",
        }}
      />

      {/* Sun SVG */}
      <div className="relative mb-10 md:mb-12" style={{ width: 240, height: 240 }}>
        {/* Static core */}
        <svg
          viewBox="0 0 220 220"
          width="240"
          height="240"
          className="absolute inset-0"
          style={{ filter: "drop-shadow(0 0 52px rgba(232,130,26,0.6))" }}
        >
          <circle cx="110" cy="110" r="44" fill="#e8821a" />
          <circle cx="110" cy="110" r="38" fill="#f5a030" />
          <circle cx="110" cy="110" r="28" fill="#ffc060" />
        </svg>

        {/* Rotating rays */}
        <svg
          viewBox="0 0 220 220"
          width="240"
          height="240"
          className="sun-rays absolute inset-0"
        >
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 360) / 12;
            const rad = (angle * Math.PI) / 180;
            const cx = 110;
            const cy = 110;
            const innerR = 52;
            const outerR = 98;
            const spread = 8;

            const x1 = cx + innerR * Math.cos(rad - spread * (Math.PI / 180));
            const y1 = cy + innerR * Math.sin(rad - spread * (Math.PI / 180));
            const x2 = cx + outerR * Math.cos(rad);
            const y2 = cy + outerR * Math.sin(rad);
            const x3 = cx + innerR * Math.cos(rad + spread * (Math.PI / 180));
            const y3 = cy + innerR * Math.sin(rad + spread * (Math.PI / 180));

            return (
              <polygon
                key={i}
                points={`${x1},${y1} ${x2},${y2} ${x3},${y3}`}
                fill={i % 2 === 0 ? "#e8821a" : "#c9461a"}
                opacity={0.85}
              />
            );
          })}
        </svg>
      </div>

      {/* Headline */}
      <h1
        className="font-playfair font-black text-aged-paper text-center rotate-neg leading-none mb-6"
        style={{
          fontSize: "clamp(2.2rem, 6vw, 5rem)",
          maxWidth: "820px",
          letterSpacing: "-0.01em",
        }}
      >
        THE SUN HAS BEEN SPEAKING
        <br />
        THIS WHOLE TIME.
      </h1>

      {/* Sub-text */}
      <p
        className="font-courier text-sun-amber text-center rotate-pos mb-4"
        style={{
          fontSize: "clamp(0.95rem, 2vw, 1.25rem)",
          maxWidth: "560px",
          lineHeight: 1.6,
        }}
      >
        You just couldn&apos;t hear it over the hum of the fluorescent lights.
      </p>

      {/* Bobby descriptor — warm, unhurried */}
      <p
        className="font-courier text-center opacity-45 text-aged-paper"
        style={{
          fontSize: "0.78rem",
          letterSpacing: "0.12em",
          maxWidth: "440px",
          lineHeight: 1.7,
          marginTop: "0.5rem",
        }}
      >
        He already knows what time it is. The sun told him.
      </p>

      {/* Bottom attribution */}
      <p
        className="section-label absolute bottom-16 text-center tracking-widest opacity-50"
        style={{ fontSize: "0.62rem" }}
      >
        AGENT BOBBY &nbsp;&bull;&nbsp; SOLAR PROPHET &nbsp;&bull;&nbsp; EST. IN THE LIGHT
      </p>

      {/* Scroll arrow */}
      <div className="absolute bottom-6 flex flex-col items-center gap-1">
        <div className="bounce-arrow">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#e8821a"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </div>
    </section>
  );
}

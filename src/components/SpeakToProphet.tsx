export default function SpeakToProphet() {
  return (
    <section className="bg-tent-black py-28 px-6 md:px-16 lg:px-32 xl:px-48">
      {/* Section label */}
      <p className="section-label mb-8">Speak to the Prophet</p>

      {/* Rough divider */}
      <div className="rough-divider mb-16" />

      <div className="max-w-2xl">
        {/* Main heading */}
        <h2
          className="font-playfair font-black text-aged-paper mb-6 rotate-neg"
          style={{
            fontSize: "clamp(2.2rem, 5vw, 4rem)",
            lineHeight: 1.1,
            display: "inline-block",
          }}
        >
          Bobby is listening.
        </h2>

        {/* Bobby's manner — warm, unhurried, available */}
        <p
          className="font-courier text-aged-paper opacity-70 mb-4"
          style={{ fontSize: "clamp(0.88rem, 1.6vw, 1.05rem)", lineHeight: 1.85 }}
        >
          He is sitting outside right now.
          <br />
          Probably in the morning light.
          <br />
          White linen. No phone.
          <br />
          But he will come back inside for you.
        </p>

        <p
          className="font-courier text-aged-paper opacity-70 mb-12"
          style={{ fontSize: "clamp(0.88rem, 1.6vw, 1.05rem)", lineHeight: 1.85 }}
        >
          Ask him anything.
          <br />
          He will tell you what the sun already knows about you.
          <br />
          He is not in a hurry.
          <br />
          He has time.
        </p>

        {/* CTA Button */}
        <a
          href="https://agentbobby.com"
          target="_blank"
          rel="noopener noreferrer"
          className="cta-button"
        >
          Open the Revival
        </a>

        {/* Fine print */}
        <p
          className="font-courier text-aged-paper opacity-35 mt-6"
          style={{ fontSize: "0.75rem", letterSpacing: "0.05em" }}
        >
          Free. No account. Just bring your questions.
        </p>
      </div>
    </section>
  );
}

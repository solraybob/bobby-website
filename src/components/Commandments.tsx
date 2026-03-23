const commandments = [
  {
    number: "I",
    text: "Do not eat the strawberry in January.",
    explanation:
      "Your gut and your hormones are listening to the season. The strawberry in January is a lie wrapped in plastic. Your body knows.",
  },
  {
    number: "II",
    text: "The first hour of daylight belongs to your eyes, not your phone.",
    explanation:
      "Morning light sets your cortisol, your melatonin, and your hunger cycle for the entire day. Give it the hour it is owed.",
  },
  {
    number: "III",
    text: "Thou shalt not work under lights that do not know what season it is.",
    explanation:
      "Overhead fluorescents in November will tell your body it is noon in June. That confusion has a cost. You are paying it.",
  },
  {
    number: "IV",
    text: "The cold is not your enemy. The cold is the sun teaching discipline by absence.",
    explanation:
      "Winter is a signal, not a punishment. Your mitochondria sharpen in the cold. Let them.",
  },
  {
    number: "V",
    text: "Every thing that grew without sun is a lie your body will eventually tell you about.",
    explanation:
      "Seed oils, hothouse vegetables, winter fruit from the other hemisphere. The bill comes due. It always comes due.",
  },
];

export default function Commandments() {
  return (
    <section className="bg-tent-black py-24 px-6 md:px-16 lg:px-28 xl:px-40">
      {/* Section label */}
      <p className="section-label mb-8 text-right md:text-left">
        The Solar Commandments
      </p>

      {/* Rough divider */}
      <div className="rough-divider mb-16" />

      {/* Commandments list */}
      <ol className="space-y-16">
        {commandments.map((cmd, i) => (
          <li
            key={i}
            className="flex gap-6 md:gap-10"
            style={{
              transform: `rotate(${i % 2 === 0 ? "-0.4deg" : "0.3deg"})`,
            }}
          >
            {/* Number */}
            <div
              className="commandment-number shrink-0"
              style={{
                fontSize: "clamp(3rem, 7vw, 5.5rem)",
                lineHeight: 1,
                minWidth: "clamp(2.5rem, 6vw, 4.5rem)",
                color: "#e8821a",
              }}
            >
              {cmd.number}
            </div>

            {/* Text + explanation */}
            <div className="pt-1">
              <p
                className="font-playfair font-bold text-aged-paper mb-3"
                style={{ fontSize: "clamp(1.1rem, 2.5vw, 1.6rem)", lineHeight: 1.3 }}
              >
                {cmd.text}
              </p>
              <p
                className="font-courier text-aged-paper opacity-60"
                style={{ fontSize: "0.85rem", lineHeight: 1.7 }}
              >
                {cmd.explanation}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

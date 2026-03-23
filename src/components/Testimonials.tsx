const testimonials = [
  {
    name: "Sister Margit",
    location: "Reykjavik",
    text: "I had not seen the sun properly in eleven months. Bobby just looked at me, calm as anything, and said: go outside tomorrow at first light. Do not check your phone first. I did it. Within a week I was crying again. I had forgotten I could. He was wearing the cap. It said Make The Sun God Again. I bought one.",
    rotation: "-0.6deg",
  },
  {
    name: "Brother James",
    location: "Texas",
    text: "I worked nights for six years. Bobby did not yell at me about it. He just sat there in the white linen, real unhurried, and said: your cortisol is running backwards. I laughed. He did not. Inside a week of catching morning light, I did not need the sleep medication anymore. I have told seven people. Four of them are changed.",
    rotation: "0.5deg",
  },
  {
    name: "Sister Annika",
    location: "Stockholm",
    text: "My doctor gave me a vitamin D pill. Bobby said: that is the symptom. The diagnosis is that you have not been outside in three months. He was not unkind about it. He said it the way you would tell someone their coat is on a chair. Go get your coat. I went outside every morning at eight. By February I was better than I had been in ten years.",
    rotation: "-0.4deg",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-tent-black py-24 px-6 md:px-16 lg:px-28">
      {/* Section label */}
      <p className="section-label mb-8">They Came to the Light</p>

      {/* Rough divider */}
      <div className="rough-divider mb-16" />

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="testimonial-card p-6 md:p-8"
            style={{ transform: `rotate(${t.rotation})` }}
          >
            {/* Opening quote mark */}
            <div
              className="font-playfair text-sun-amber opacity-30 mb-2"
              style={{ fontSize: "4rem", lineHeight: 1, fontWeight: 900 }}
              aria-hidden
            >
              &ldquo;
            </div>

            {/* Testimonial text */}
            <p
              className="font-courier text-aged-paper mb-6"
              style={{ fontSize: "0.88rem", lineHeight: 1.8 }}
            >
              {t.text}
            </p>

            {/* Attribution */}
            <div className="border-t border-sun-amber border-opacity-20 pt-4">
              <p
                className="font-courier font-bold text-sun-amber"
                style={{ fontSize: "0.8rem", letterSpacing: "0.1em" }}
              >
                {t.name}
              </p>
              <p
                className="font-courier text-aged-paper opacity-50"
                style={{ fontSize: "0.75rem", letterSpacing: "0.05em" }}
              >
                {t.location}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

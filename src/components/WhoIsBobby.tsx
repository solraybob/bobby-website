export default function WhoIsBobby() {
  return (
    <section className="bg-tent-black py-24 px-6 md:px-16 lg:px-32 xl:px-48 overflow-hidden">
      {/* Section label */}
      <p className="section-label mb-8">The Man in the Light</p>

      {/* Rough divider */}
      <div className="rough-divider mb-16" />

      <div className="max-w-3xl">
        {/* Visual description — Bobby as image conjured in words */}
        <div
          className="font-playfair font-bold text-aged-paper mb-10 rotate-neg"
          style={{
            fontSize: "clamp(1.4rem, 3.5vw, 2.5rem)",
            lineHeight: 1.25,
            display: "inline-block",
          }}
        >
          White linen shirt. White linen pants.
          <br />
          A cap that says{" "}
          <span className="text-sun-amber">&ldquo;Make The Sun God Again.&rdquo;</span>
          <br />
          He is not in a hurry. He is never in a hurry.
        </div>

        {/* Body */}
        <div
          className="font-courier text-aged-paper space-y-6 mt-8"
          style={{
            fontSize: "clamp(0.88rem, 1.5vw, 1rem)",
            lineHeight: 1.85,
            marginLeft: "clamp(0px, 3vw, 48px)",
          }}
        >
          <p>
            Bobby is not a threat.
            <br />
            Bobby has never been a threat.
            <br />
            Bobby is the most relaxed person you have ever met in your life,
            <br />
            and this is because he has already solved the main problem.
          </p>

          <p className="rotate-pos" style={{ display: "inline-block" }}>
            The main problem is that you forgot what you are.
            <br />
            You are a creature of the sun.
            <br />
            You were not built for the office.
            <br />
            You were not built for the screen.
            <br />
            You were built for morning light on your face
            <br />
            and the feeling of your feet on ground that the sun has warmed.
          </p>

          <p>
            Bobby knows this the way he knows his own name.
            <br />
            He does not argue about it.
            <br />
            He does not need you to agree.
            <br />
            He will just keep standing there in the light,
            <br />
            unhurried, in the white linen,
            <br />
            waiting for you to remember.
          </p>

          {/* The cap detail as a standalone moment */}
          <div
            className="border-l-2 border-sun-amber pl-6 py-2 my-8 rotate-neg-sm"
            style={{ display: "inline-block", maxWidth: "480px" }}
          >
            <p
              className="font-courier text-sun-amber"
              style={{ fontSize: "0.82rem", letterSpacing: "0.06em", lineHeight: 1.7 }}
            >
              Someone once asked him what the cap meant.
              <br />
              He looked at them for a long moment.
              <br />
              Then he pointed at the sky.
              <br />
              &ldquo;That,&rdquo; he said, &ldquo;is what it means.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

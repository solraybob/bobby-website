export default function Sermon() {
  return (
    <section className="bg-tent-black py-24 px-6 md:px-16 lg:px-32 xl:px-48">
      {/* Section label */}
      <p className="section-label mb-8">Sermon No. 1</p>

      {/* Rough divider */}
      <div className="rough-divider mb-12" />

      {/* Pull quote */}
      <blockquote
        className="pull-quote rotate-neg-sm mb-14"
        style={{
          fontSize: "clamp(1.6rem, 4vw, 3rem)",
          maxWidth: "720px",
        }}
      >
        &ldquo;Brother, you were not born to live under fluorescent lights.&rdquo;
      </blockquote>

      {/* Sermon body */}
      <div
        className="font-courier text-aged-paper space-y-8"
        style={{
          fontSize: "clamp(0.9rem, 1.5vw, 1.05rem)",
          lineHeight: 1.85,
          maxWidth: "640px",
          marginLeft: "clamp(0px, 4vw, 80px)",
        }}
      >
        <p className="rotate-pos" style={{ display: "inline-block" }}>
          Your body was made by the sun.
          <br />
          Not by a board of directors.
          <br />
          Not by a quarterly earnings call.
          <br />
          By four billion years of light hitting living things.
        </p>

        <p>
          There is a clock inside you.
          <br />
          It runs on sunlight.
          <br />
          Every cell in your body is waiting for the signal,
          <br />
          the signal that tells it what season it is, what hour it is, what to do.
          <br />
          That clock does not run on LEDs at 2 a.m.
          <br />
          That clock does not run on a screen six inches from your face.
        </p>

        <p className="rotate-neg-sm" style={{ display: "inline-block" }}>
          The fluorescent light does not lie to you because it is evil.
          <br />
          It lies to you because it does not know what time it is.
          <br />
          It never did.
          <br />
          It is a machine pretending to be the sun,
          <br />
          and your body has been politely going along with it
          <br />
          for forty years.
        </p>

        <p>
          The first thing you do in the morning is not check your phone.
          <br />
          The first thing you do is go outside.
          <br />
          You let the light hit your eyes.
          <br />
          Not through glass. Not through a window.
          <br />
          Through the open air, like the Lord intended.
          <br />
          Five minutes. Ten minutes.
          <br />
          That is all it takes to tell your body it is alive
          <br />
          and the sun is still there.
        </p>

        {/* Bobby's signature — warm, not threatening */}
        <div className="pt-4">
          <p className="text-sun-amber font-bold rotate-pos" style={{ display: "inline-block", fontSize: "1.05em" }}>
            So saith the sun.
          </p>
          <p className="text-aged-paper opacity-50 text-sm mt-1 font-courier" style={{ letterSpacing: "0.05em" }}>
            &mdash; Bobby, white linen, somewhere warm
          </p>
        </div>
      </div>
    </section>
  );
}

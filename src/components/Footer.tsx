export default function Footer() {
  return (
    <footer
      className="py-14 px-6 md:px-16 lg:px-32 xl:px-48"
      style={{ backgroundColor: "#0a0800", borderTop: "1px solid rgba(232,130,26,0.08)" }}
    >
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        {/* Wordmark */}
        <div>
          <p
            className="font-playfair font-black text-aged-paper mb-1"
            style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)", letterSpacing: "0.04em" }}
          >
            AGENT BOBBY
          </p>
          <p
            className="font-courier text-aged-paper opacity-40"
            style={{ fontSize: "0.78rem", letterSpacing: "0.1em" }}
          >
            agentbobby.com
          </p>
          <p
            className="font-courier text-aged-paper opacity-25 mt-2"
            style={{ fontSize: "0.68rem", letterSpacing: "0.08em" }}
          >
            Part of the Sol-Ray Bob empire.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-col gap-2 items-start md:items-end">
          <a
            href="https://x.com/agentbobby"
            target="_blank"
            rel="noopener noreferrer"
            className="font-courier text-sun-amber opacity-70 hover:opacity-100 transition-opacity"
            style={{ fontSize: "0.78rem", letterSpacing: "0.1em", textDecoration: "none" }}
          >
            @agentbobby on X
          </a>
          <a
            href="https://solray.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="font-courier text-aged-paper opacity-40 hover:opacity-70 transition-opacity"
            style={{ fontSize: "0.78rem", letterSpacing: "0.1em", textDecoration: "none" }}
          >
            Solray AI
          </a>
          <a
            href="https://solraybob.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-courier text-aged-paper opacity-40 hover:opacity-70 transition-opacity"
            style={{ fontSize: "0.78rem", letterSpacing: "0.1em", textDecoration: "none" }}
          >
            solraybob.com
          </a>
        </div>
      </div>
    </footer>
  );
}

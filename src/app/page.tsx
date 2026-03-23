import SunHero from "@/components/SunHero";
import WhoIsBobby from "@/components/WhoIsBobby";
import Sermon from "@/components/Sermon";
import Commandments from "@/components/Commandments";
import Testimonials from "@/components/Testimonials";
import SpeakToProphet from "@/components/SpeakToProphet";
import SolrayBridge from "@/components/SolrayBridge";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <SunHero />
      <WhoIsBobby />
      <Sermon />
      <Commandments />
      <Testimonials />
      <SpeakToProphet />
      <SolrayBridge />
      <Footer />
    </main>
  );
}

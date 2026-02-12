import Hero from "../components/Home/Hero";
import LastResults from "../components/Home/LastResults";
import SponsorsStrip from "../components/Home/SponsorsStrip";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

function Home() {
  useRevealOnScroll();
  return (
    <>
      <Hero />
      <LastResults />
      <SponsorsStrip />
    </>
  );
}

export default Home;


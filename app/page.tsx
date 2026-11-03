import Hero from "./components/Hero";
import About from "./components/About";
import Classes from "./components/Classes";
import Studio from "./components/Studio";
import MassageTeaser from "./components/MassageTeaser";
import BookingCTA from "./components/BookingCTA";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <MassageTeaser />
      <Classes />
      <Studio />
      <BookingCTA />
      <Gallery />
      <Contact />
    </main>
  );
}

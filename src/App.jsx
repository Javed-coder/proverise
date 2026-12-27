import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Offer from "./components/Offer";
import Proof from "./components/Proof";
import Process from "./components/Process";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-paper">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Offer />
        <Proof />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

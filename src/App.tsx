import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { Pricing } from "./components/Pricing";
import { Testimonials } from "./components/Testimonials";
import { Philosophy } from "./components/Philosophy";
import { Gallery } from "./components/Gallery";
import { Footer } from "./components/Footer";
import { GeometricBackground } from "./components/GeometricBackground";

function App() {
  return (
    <div className="min-h-screen bg-navy-950 text-white font-sans selection:bg-usa-red selection:text-white relative">
      <GeometricBackground />
      <Header />
      <main className="relative z-10">
        <Hero />
        <Services />
        <Pricing />
        <Testimonials />
        <Philosophy />
        <Gallery />
      </main>
      <Footer />
    </div>
  );
}

export default App;

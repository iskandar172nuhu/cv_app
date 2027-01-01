import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Certifications from "./components/Certifications";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-gray-950 min-h-screen font-sans">
      <Navbar />
      <Hero />
      <Skills />
      <Experience />
      <Certifications />
      <Footer />
    </div>
  );
}

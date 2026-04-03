import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import VideoSection from './components/VideoSection';
import Support from './components/Support';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navigation />
      <Hero />
      <Gallery />
      <VideoSection />
      <Support />
      <Contact />

      <footer className="bg-black py-8 px-6 text-center">
        <p className="text-gray-400">
          2026 – Cri de la rue – Tous droits réservés
        </p>
      </footer>
    </div>
  );
}

export default App;

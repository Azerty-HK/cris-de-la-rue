import { Play } from 'lucide-react';

export default function VideoSection() {
  return (
    <section id="video" className="py-20 px-6 bg-gradient-to-b from-[#0a0a0a] to-[#1a1a1a]">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
          Notre Histoire
        </h2>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          Découvrez le cri de la rue à travers cette vidéo
        </p>

        <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
          <video
            controls
            className="w-full"
            poster="/images/hero.jpg/WhatsApp_Image_2026-04-02_at_23.58.05.jpeg"
          >
            <source src="/images/VideoInteraction.mp4" type="video/mp4" />
            Votre navigateur ne supporte pas la lecture de vidéos.
          </video>

          <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none flex items-center justify-center">
            <Play className="w-20 h-20 text-white/80" />
          </div>
        </div>
      </div>
    </section>
  );
}

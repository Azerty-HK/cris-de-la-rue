import { Heart, Mail } from 'lucide-react';
import { useState } from 'react';

export default function Support() {
  const [showMessage, setShowMessage] = useState(false);

  const handleMobileMoneyClick = () => {
    setShowMessage(true);
    setTimeout(() => setShowMessage(false), 3000);
  };

  const handleEmailSupport = () => {
    const subject = encodeURIComponent('Soutien - Cri de la rue');
    const body = encodeURIComponent(`Bonjour,

Je souhaite soutenir votre cause "Cri de la rue".

Nom:
Montant:
Message:

Cordialement,`);

    // Use a single primary recipient for maximum compatibility with all email clients
    window.location.href = `mailto:Jaellebelemamasaki13@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="support" className="py-20 px-6 bg-[#0a0a0a]">
      <div className="max-w-4xl mx-auto text-center">
        <Heart className="w-16 h-16 text-[#e63946] mx-auto mb-6" />
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Nous Soutenir
        </h2>
        <p className="text-xl text-gray-300 mb-8 italic">
          "Chacun donne selon son cœur"
        </p>

        <div className="bg-[#1a1a1a] rounded-2xl p-8 mb-8">
          <h3 className="text-2xl font-semibold text-white mb-6">
            Mobile Money
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <button
              onClick={() => handleMobileMoneyClick()}
              className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white py-4 px-6 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105"
            >
              M-Pesa
            </button>
            <button
              onClick={() => handleMobileMoneyClick()}
              className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white py-4 px-6 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105"
            >
              Airtel Money
            </button>
            <button
              onClick={() => handleMobileMoneyClick()}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-4 px-6 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105"
            >
              Orange Money
            </button>
          </div>

          {showMessage && (
            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 mb-6 animate-fade-in">
              <p className="text-yellow-400 font-medium">
                Nous serons bientôt disponibles sur ces plateformes.
              </p>
            </div>
          )}

          <button
            onClick={handleEmailSupport}
            className="group bg-[#e63946] hover:bg-[#d62839] text-white px-10 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl flex items-center gap-3 mx-auto"
          >
            <Mail className="w-5 h-5" />
            Nous soutenir par email
          </button>
        </div>
      </div>
    </section>
  );
}

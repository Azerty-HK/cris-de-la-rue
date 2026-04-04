import { useState, FormEvent } from 'react';
import { Mail, Phone, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);

  const handleEmailContact = () => {
    const subject = encodeURIComponent('Contact - Cri de la rue');
    const body = encodeURIComponent(`Bonjour,

Je vous contacte au sujet de votre initiative "Cri de la rue".

Message:


Cordialement,`);

    // Use a single primary recipient for maximum compatibility with all email clients
    window.location.href = `mailto:Jaellebelemamasaki13@gmail.com?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

      if (!supabaseUrl || !supabaseKey) {
        throw new Error('Supabase configuration is missing');
      }

      const apiUrl = `${supabaseUrl}/functions/v1/send-contact-email`;

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${supabaseKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.success) {
        setSubmitStatus('success');
        setFormData({ name: '', phone: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 px-6 bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a]">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
          Nous Contacter
        </h2>
        <p className="text-gray-400 text-center mb-12">
          Votre voix compte. Partagez vos pensées avec nous.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-[#1a1a1a] rounded-2xl p-8 border border-gray-800">
            <h3 className="text-2xl font-semibold text-white mb-6">
              Contact Direct
            </h3>

            <button
              onClick={handleEmailContact}
              className="w-full bg-[#e63946] hover:bg-[#d62839] text-white px-6 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3 mb-4"
            >
              <Mail className="w-5 h-5" />
              Nous contacter par email
            </button>

            <a
              href="tel:+243854527777"
              className="w-full bg-gray-800 hover:bg-gray-700 text-white px-6 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3"
            >
              <Phone className="w-5 h-5" />
              +243 854 527 777
            </a>
          </div>

          <div className="bg-[#1a1a1a] rounded-2xl p-8 border border-gray-800">
            <h3 className="text-2xl font-semibold text-white mb-6">
              Formulaire
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="Votre nom"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full bg-[#0a0a0a] text-white px-4 py-3 rounded-lg border border-gray-700 focus:border-[#e63946] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <input
                  type="tel"
                  placeholder="Numéro de téléphone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  className="w-full bg-[#0a0a0a] text-white px-4 py-3 rounded-lg border border-gray-700 focus:border-[#e63946] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <textarea
                  placeholder="Votre message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={4}
                  className="w-full bg-[#0a0a0a] text-white px-4 py-3 rounded-lg border border-gray-700 focus:border-[#e63946] focus:outline-none transition-colors resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#e63946] hover:bg-[#d62839] disabled:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3"
              >
                {isSubmitting ? (
                  'Envoi en cours...'
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Envoyer
                  </>
                )}
              </button>

              {submitStatus === 'success' && (
                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 animate-fade-in">
                  <p className="text-green-400 font-medium text-center">
                    Message envoyé avec succès!
                  </p>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 animate-fade-in">
                  <p className="text-red-400 font-medium text-center">
                    Une erreur est survenue. Veuillez réessayer.
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';

const TextMessageTerms: React.FC = () => {
  return (
    <div className="min-h-screen bg-cream text-espresso font-sans selection:bg-teal/30">
      {/* Navigation */}
      <nav className="px-6 py-8 max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-espresso hover:text-teal transition-colors font-semibold">
          <ArrowLeft size={20} />
          Back to Home
        </Link>
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-white rounded-full p-1 shadow-sm border border-espresso/5 flex items-center justify-center overflow-hidden">
            <img src="/logo.png" alt="Craft & Cream Logo" className="w-full h-full object-contain" />
          </div>
          <span className="font-bold text-xl hidden sm:inline">Craft & Cream</span>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-12 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight">Text Message Terms</h1>
          <p className="text-lg text-slate mb-12 leading-relaxed">
            Last Updated: December 21, 2026
          </p>

          <section className="bg-white p-8 rounded-3xl border border-espresso/5 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <MessageSquare className="text-teal" size={28} />
              <h2 className="text-2xl font-bold">Craft & Cream Texts</h2>
            </div>
            <div className="space-y-4 text-slate leading-relaxed">
              <p>
                These terms cover text messages from Craft And Cream ("Craft & Cream"), an art cafe coming to Aiken, South Carolina. Our texts share news, offers and event updates, such as our opening date, pop-up events and member offers.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>How to join:</strong> tick the texting box on the sign-up form on our website. The box is optional: you don't need it to join our waitlist, and agreeing to texts isn't a condition of any purchase. After you join, we send one text to confirm.</li>
                <li><strong>How often:</strong> these are recurring messages, and message frequency varies.</li>
                <li><strong>Cost:</strong> message and data rates may apply.</li>
                <li><strong>How to stop:</strong> reply STOP to any of our texts at any time. We'll send one text to confirm, and then no more. To join again, reply START.</li>
                <li><strong>Help:</strong> reply HELP, or email us at <span className="font-semibold text-espresso">hello@craftandcream.com</span>.</li>
                <li><strong>Delivery:</strong> mobile carriers are not liable for delayed or undelivered messages.</li>
                <li><strong>Privacy:</strong> we never share your mobile number or your consent to receive texts with third parties for their marketing. See our <Link to="/privacy" className="text-teal hover:underline">Privacy Policy</Link>.</li>
              </ul>
            </div>
          </section>

          <section className="pt-12 mt-12 border-t border-espresso/10">
            <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
            <p className="text-slate leading-relaxed">
              Questions about our texts? Email us at:<br />
              <span className="font-semibold text-espresso">hello@craftandcream.com</span>
            </p>
          </section>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="bg-espresso text-cream py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="opacity-60 text-sm">© 2026 Craft & Cream. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default TextMessageTerms;

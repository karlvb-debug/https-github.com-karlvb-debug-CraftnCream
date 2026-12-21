import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ShieldCheck, Lock, Eye, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';

const PrivacyPolicy: React.FC = () => {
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
          <h1 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight">Privacy Policy</h1>
          <p className="text-lg text-slate mb-12 leading-relaxed">
            Last Updated: December 21, 2026
          </p>

          <div className="space-y-12">
            {/* Introduction */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <ShieldCheck className="text-teal" size={28} />
                <h2 className="text-2xl font-bold">Introduction</h2>
              </div>
              <p className="text-slate leading-relaxed">
                At Craft & Cream, we respect your privacy and are committed to protecting your personal data. This Privacy Policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.
              </p>
            </section>

            {/* Text messages: what carriers check during 10DLC review */}
            <section className="bg-white p-8 rounded-3xl border border-espresso/5 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <MessageSquare className="text-teal" size={28} />
                <h2 className="text-2xl font-bold">Text Messages (SMS)</h2>
              </div>
              <div className="space-y-4 text-slate leading-relaxed">
                <p>
                  If you tick the texting box on our sign-up form, you agree to receive recurring marketing text messages (news, offers and event updates) from Craft & Cream at the mobile number you give us. Texting is optional, and agreeing isn't a condition of any purchase.
                </p>
                <div className="bg-cream/50 p-4 rounded-xl border-l-4 border-teal">
                  <p className="font-semibold text-espresso mb-2">Data Privacy Guarantee:</p>
                  <p>
                    <strong>No mobile information will be shared with third parties/affiliates for marketing/promotional purposes.</strong> All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.
                  </p>
                </div>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Opt-In:</strong> You can opt in by ticking the optional texting box on the sign-up form on our website. We send one text to confirm.</li>
                  <li><strong>Opt-Out:</strong> You can opt out at any time by replying STOP to any of our texts. We will send one text to confirm that you have been unsubscribed, and then no more.</li>
                  <li><strong>Help:</strong> Reply HELP to any of our texts, or email hello@craftandcream.com.</li>
                  <li><strong>Frequency:</strong> Message frequency varies. Message and data rates may apply.</li>
                </ul>
                <p>
                  Full details are in our <Link to="/terms" className="text-teal hover:underline">Text Message Terms</Link>.
                </p>
              </div>
            </section>

            {/* Data Collection */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <Eye className="text-teal" size={28} />
                <h2 className="text-2xl font-bold">Data We Collect</h2>
              </div>
              <p className="text-slate leading-relaxed mb-4">
                We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-slate">
                <li><strong>Identity Data:</strong> includes first name, last name.</li>
                <li><strong>Contact Data:</strong> includes email address and telephone numbers.</li>
                <li><strong>Technical Data:</strong> includes internet protocol (IP) address, browser type and version, time zone setting and location.</li>
              </ul>
            </section>

            {/* Security */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <Lock className="text-teal" size={28} />
                <h2 className="text-2xl font-bold">Data Security</h2>
              </div>
              <p className="text-slate leading-relaxed">
                We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered or disclosed.
              </p>
            </section>

            {/* Contact Us */}
            <section className="pt-8 border-t border-espresso/10">
              <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
              <p className="text-slate leading-relaxed">
                If you have any questions about this Privacy Policy or our privacy practices, please contact us at:<br />
                <span className="font-semibold text-espresso">hello@craftandcream.com</span>
              </p>
            </section>
          </div>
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

export default PrivacyPolicy;

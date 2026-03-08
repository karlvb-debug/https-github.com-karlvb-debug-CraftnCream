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
            Last Updated: March 7, 2026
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

            {/* 10DLC / SMS Marketing Section - CRITICAL FOR COMPLIANCE */}
            <section className="bg-white p-8 rounded-3xl border border-espresso/5 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <MessageSquare className="text-teal" size={28} />
                <h2 className="text-2xl font-bold">SMS Marketing & 10DLC Compliance</h2>
              </div>
              <div className="space-y-4 text-slate leading-relaxed">
                <p>
                  By providing your phone number and opting in to receive text messages from Craft & Cream, you consent to receive recurring marketing and informational text messages (e.g., SMS and MMS).
                </p>
                <div className="bg-cream/50 p-4 rounded-xl border-l-4 border-teal">
                  <p className="font-semibold text-espresso mb-2">Data Privacy Guarantee:</p>
                  <p>
                    <strong>No mobile information will be shared with third parties/affiliates for marketing/promotional purposes.</strong> All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.
                  </p>
                </div>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Opt-In:</strong> You can opt-in to our SMS service by signing up on our website or at our physical location.</li>
                  <li><strong>Opt-Out:</strong> You can cancel the SMS service at any time. Just text "STOP" to our shortcode or longcode. After you send the SMS message "STOP" to us, we will send you an SMS message to confirm that you have been unsubscribed.</li>
                  <li><strong>Help:</strong> If you are experiencing issues with the messaging program you can reply with the keyword HELP for more assistance.</li>
                  <li><strong>Frequency:</strong> Message frequency varies. Message and data rates may apply.</li>
                </ul>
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

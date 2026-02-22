/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Palette, Coffee, Sparkles, Instagram, ArrowRight, IceCream } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToForm = () => {
    document.getElementById('waitlist-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen relative font-sans text-espresso bg-cream">
      {/* Sticky CTA */}
      <div className={`fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-md border-t border-espresso/10 transform transition-transform duration-300 z-50 flex justify-center ${isScrolled ? 'translate-y-0' : 'translate-y-full'}`}>
        <button 
          onClick={scrollToForm}
          className="w-full max-w-md bg-teal hover:bg-teal/90 text-espresso font-semibold py-3 px-6 rounded-full shadow-lg transition-colors flex items-center justify-center gap-2"
        >
          Join the VIP Waitlist <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Dynamic Scrolling Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 opacity-[0.04] flex flex-col justify-center gap-12 -rotate-6 scale-125">
        {[...Array(10)].map((_, i) => (
          <motion.div 
            key={i}
            className="flex whitespace-nowrap gap-8 text-6xl md:text-8xl font-black uppercase text-espresso"
            animate={{ x: i % 2 === 0 ? [0, -1000] : [-1000, 0] }}
            transition={{ duration: 40 + (i % 3) * 10, repeat: Infinity, ease: "linear" }}
          >
            {[...Array(12)].map((_, j) => (
              <span key={j} className="flex items-center gap-8">
                CREATE <Sparkles className="w-12 h-12" /> SIP <Coffee className="w-12 h-12" /> PLAY <Palette className="w-12 h-12" /> TREAT <IceCream className="w-12 h-12" /> RELAX <span className="w-4 h-4 rounded-full bg-espresso"></span>
              </span>
            ))}
          </motion.div>
        ))}
      </div>

      {/* Hero Section */}
      <section className="relative pt-20 pb-24 px-6 lg:pt-32 lg:pb-40 overflow-hidden">
        {/* Floating Elements for Kids Cool Factor */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <motion.div 
            animate={{ y: [0, -30, 0], rotate: [0, 15, 0] }} 
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 left-[10%] text-teal/20"
          >
            <Palette size={120} />
          </motion.div>
          <motion.div 
            animate={{ y: [0, 40, 0], rotate: [0, -20, 0] }} 
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-40 right-[10%] text-mustard/20"
          >
            <Sparkles size={100} />
          </motion.div>
          <motion.div 
            animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }} 
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-10 left-[20%] text-espresso/10"
          >
            <Coffee size={80} />
          </motion.div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-mustard/20 text-espresso text-sm font-medium tracking-wide uppercase">
            Coming Soon to Aiken, SC
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-espresso">
            Sip. Create.<br className="hidden md:block" /> <span className="text-teal">No Cleanup Required.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate mb-10 max-w-2xl mx-auto leading-relaxed">
            Aiken’s first premium process-art studio for kids and specialty coffee sanctuary for parents. We handle the mess; you drink your coffee while it's still hot.
          </p>
          
          <div className="flex flex-col items-center gap-4">
            <button 
              onClick={scrollToForm}
              className="bg-teal hover:bg-teal/90 text-espresso font-semibold text-lg py-4 px-8 rounded-full shadow-xl transition-transform hover:scale-105 flex items-center gap-2"
            >
              Join the VIP Waitlist <ArrowRight className="w-5 h-5" />
            </button>
            <p className="text-sm text-slate max-w-md">
              Sign up today to receive <span className="font-semibold text-espresso">50% off your first walk-in pass</span> and exclusive access to our pre-opening Pop-Up events.
            </p>
          </div>
        </div>
        
        {/* Decorative background elements */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-mustard/10 rounded-full blur-3xl -z-10"></div>
        <div className="absolute top-0 right-0 translate-x-1/3 -translate-y-1/4 w-[500px] h-[500px] bg-teal/10 rounded-full blur-3xl -z-10"></div>
      </section>

      {/* Image Break / Placeholder */}
      <section className="px-6 max-w-6xl mx-auto -mt-10 mb-24 relative z-20">
        <div className="aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl relative border-4 border-white">
          <img 
            src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=1920&auto=format&fit=crop" 
            alt="Coffee and Art Supplies on a Table" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-teal/20 to-mustard/20 mix-blend-overlay"></div>
        </div>
      </section>

      {/* Core Sales Pitch */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 md:gap-8">
            
            {/* Column 1 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-mustard/20 flex items-center justify-center mb-6 text-mustard">
                <Palette className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-espresso">The Craft <span className="text-slate text-lg font-normal block mt-1">(For Them)</span></h3>
              <p className="text-slate leading-relaxed">
                <strong className="text-espresso block mb-2">Unstructured Imagination.</strong>
                A vibrant, durable studio where kids (ages 3-12) can paint, build, and explore with AP-certified non-toxic materials at our staff-run Paint Bar.
              </p>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-espresso/10 flex items-center justify-center mb-6 text-espresso">
                <Coffee className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-espresso">The Cream <span className="text-slate text-lg font-normal block mt-1">(For You & Them)</span></h3>
              <p className="text-slate leading-relaxed">
                <strong className="text-espresso block mb-2">Your New Sanctuary.</strong>
                Fast Wi-Fi and premium local espresso for adults, plus delicious ice cream treats for the kids. Separated from the art floor by an acoustic glass wall, you get 100% line-of-sight supervision with 0% of the noise.
              </p>
            </div>

            {/* Column 3 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-teal/20 flex items-center justify-center mb-6 text-teal">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-espresso">The Catch <span className="text-slate text-lg font-normal block mt-1">(There isn't one)</span></h3>
              <p className="text-slate leading-relaxed">
                <strong className="text-espresso block mb-2">Leave the Mess Behind.</strong>
                When the masterpiece is done, kids drop their smocks at our "Clean & Go" wash stations. You walk to the car with a happy kid and a clean kitchen at home.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Founding Family Teaser */}
      <section className="py-24 px-6 bg-espresso text-cream relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Become a Founding Family.</h2>
          <p className="text-lg md:text-xl text-cream/80 mb-10 leading-relaxed">
            We will be releasing a strictly limited number of Monthly Memberships before our grand opening in the Aiken area. Members receive unlimited messy play, exclusive homeschool co-op hours, and premium cafe discounts.
          </p>
          <button 
            onClick={scrollToForm}
            className="bg-mustard hover:bg-mustard/90 text-espresso font-semibold text-lg py-4 px-8 rounded-full shadow-xl transition-transform hover:scale-105"
          >
            Notify Me When Memberships Open
          </button>
        </div>
      </section>

      {/* Footer & Lead Capture */}
      <section id="waitlist-form" className="py-24 px-6 bg-cream">
        <div className="max-w-xl mx-auto">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-espresso/5">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-espresso mb-3">Join the Waitlist</h2>
              <p className="text-slate">Be the first to know when we open our doors.</p>
            </div>

            <form action="https://api.web3forms.com/submit" method="POST" className="space-y-6">
              {/* Replace with actual Web3Forms access key */}
              <input type="hidden" name="access_key" value="594bb9b4-3d50-45fc-a0e6-cc336f664b84" />
              <input type="hidden" name="subject" value="New Waitlist Signup for Craft & Cream" />
              <input type="hidden" name="redirect" value="https://web3forms.com/success" />
              
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-espresso mb-2">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  required 
                  className="w-full px-4 py-3 rounded-xl border border-slate/20 focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none transition-all bg-cream/50"
                  placeholder="Jane Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-espresso mb-2">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  required 
                  className="w-full px-4 py-3 rounded-xl border border-slate/20 focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none transition-all bg-cream/50"
                  placeholder="jane@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-espresso mb-3">I am mostly interested in:</label>
                <div className="space-y-3">
                  <label className="flex items-center p-3 border border-slate/20 rounded-xl cursor-pointer hover:bg-cream/50 transition-colors">
                    <input type="radio" name="interest" value="Casual Weekend Walk-ins" required className="w-5 h-5 text-teal border-slate/30 focus:ring-teal" />
                    <span className="ml-3 text-slate">Casual Weekend Walk-ins</span>
                  </label>
                  <label className="flex items-center p-3 border border-slate/20 rounded-xl cursor-pointer hover:bg-cream/50 transition-colors">
                    <input type="radio" name="interest" value="Homeschool/Weekday Activities" className="w-5 h-5 text-teal border-slate/30 focus:ring-teal" />
                    <span className="ml-3 text-slate">Homeschool/Weekday Activities</span>
                  </label>
                  <label className="flex items-center p-3 border border-slate/20 rounded-xl cursor-pointer hover:bg-cream/50 transition-colors">
                    <input type="radio" name="interest" value="Moms Group Meetups" className="w-5 h-5 text-teal border-slate/30 focus:ring-teal" />
                    <span className="ml-3 text-slate">Moms Group Meetups</span>
                  </label>
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full bg-espresso hover:bg-espresso/90 text-white font-semibold text-lg py-4 rounded-xl shadow-md transition-colors mt-4"
              >
                Secure My Spot
              </button>
            </form>
          </div>

          <div className="mt-16 text-center">
            <a href="#" className="inline-flex items-center justify-center gap-2 text-espresso hover:text-teal transition-colors font-medium mb-8">
              <Instagram className="w-5 h-5" />
              Follow our build-out journey on Instagram: @CraftAndCreamAiken
            </a>
            <p className="text-sm text-slate">
              &copy; 2026 Craft & Cream. Serving the Greater Aiken, SC Area.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

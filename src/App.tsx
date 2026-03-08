/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Palette, Coffee, Sparkles, Instagram, ArrowRight, IceCream } from 'lucide-react';
import { motion } from 'motion/react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import PrivacyPolicy from './components/PrivacyPolicy';

function Home() {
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
      {/* Header / Navbar */}
      <header className="absolute top-0 left-0 right-0 z-50 px-6 py-6 flex justify-between items-center max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-3 text-espresso font-bold text-2xl md:text-3xl tracking-tight">
          <div className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-full p-1 shadow-sm border border-espresso/5 flex items-center justify-center overflow-hidden">
            {/* When you have the logo.png file, place it in the public folder */}
            <img src="/logo.png" alt="Craft & Cream Logo" className="w-full h-full object-contain" onError={(e) => {
              e.currentTarget.style.display = 'none';
              e.currentTarget.parentElement!.innerHTML = '<div class="text-teal"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-palette w-8 h-8"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.92 0 1.7-.32 2.26-.88.56-.56.74-1.34.74-2.12 0-1.1-.9-2-2-2-1.1 0-2-.9-2-2V8c0-3.3 2.7-6 6-6 1.1 0 2 .9 2 2v1.2c0 .8.6 1.3 1.3 1.3.8 0 1.2-.5 1.2-1.2V8c0-3.3-2.7-6-6-6z"/></svg></div>';
            }} />
          </div>
          <span className="hidden sm:inline">Craft & Cream</span>
        </div>
        
        {/* Future Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-espresso/80 font-medium">
          <a href="#" className="hover:text-teal transition-colors">The Studio</a>
          <a href="#" className="hover:text-teal transition-colors">The Cafe</a>
          <a href="#" className="hover:text-teal transition-colors">Parties</a>
          <button 
            onClick={scrollToForm}
            className="bg-espresso text-cream px-5 py-2.5 rounded-full hover:bg-espresso/90 transition-colors text-sm font-semibold"
          >
            Join Waitlist
          </button>
        </nav>
      </header>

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
      <section className="relative pt-32 pb-24 px-6 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center">
          <div className="inline-block mb-8 px-4 py-1.5 rounded-full bg-mustard/20 text-espresso text-sm font-medium tracking-wide uppercase">
            Coming Soon to Aiken, SC
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-8 relative"
          >
            <div className="w-48 h-48 md:w-64 md:h-64 bg-white rounded-full p-2 shadow-2xl border-4 border-espresso/5 flex items-center justify-center overflow-hidden">
              <img src="/logo.png" alt="Craft & Cream Logo" className="w-full h-full object-contain" />
            </div>
            {/* Decorative sparkles around the logo */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 border-2 border-dashed border-teal/20 rounded-full pointer-events-none"
            ></motion.div>
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-espresso">
            Where Imagination<br />
            <span className="text-teal">Meets a Treat.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate mb-10 max-w-2xl mx-auto leading-relaxed">
            Welcome to Aiken's favorite family hangout. A cozy space where kids dive into art and parents find a moment of peace. Here, we celebrate messy hands, big smiles, and the perfect cup of coffee.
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

      {/* Octopus Divider */}
      <div className="flex justify-center -my-12 relative z-20">
        <motion.div 
          animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }} 
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="w-32 h-32 md:w-48 md:h-48"
        >
          <img src="/octopus.svg" alt="" className="w-full h-full object-contain" />
        </motion.div>
      </div>

      {/* Core Sales Pitch */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 md:gap-8">
            
            {/* Column 1 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-mustard/20 flex items-center justify-center mb-6 text-mustard">
                <Palette className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-espresso">The Craft <span className="text-slate text-lg font-normal block mt-1">(Be the Artist)</span></h3>
              <p className="text-slate leading-relaxed">
                <strong className="text-espresso block mb-2">Their World to Build.</strong>
                Kids take the lead here. They'll explore, create, and take pride in their own masterpieces using safe, fun materials at our kid-friendly Paint Bar.
              </p>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-16 rounded-2xl bg-espresso/10 flex items-center justify-center mb-6 text-espresso gap-3">
                <Coffee className="w-8 h-8" />
                <IceCream className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-espresso">The Cream <span className="text-slate text-lg font-normal block mt-1">(Cozy Up)</span></h3>
              <p className="text-slate leading-relaxed">
                <strong className="text-espresso block mb-2">A Moment of Comfort.</strong>
                Sink into a comfy chair with a warm latte while the kids enjoy a scoop of their favorite ice cream. It's the relaxing break you've been looking for, with a perfect view of the fun.
              </p>
            </div>

            {/* Column 3 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-teal/20 flex items-center justify-center mb-6 text-teal">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-espresso">The Fun Part <span className="text-slate text-lg font-normal block mt-1">(Clean & Go)</span></h3>
              <p className="text-slate leading-relaxed">
                <strong className="text-espresso block mb-2">Growing Together.</strong>
                We believe in the power of "I did it myself!" Kids love the responsibility of tidying up their own creative space at our stations, leaving you with nothing but happy memories.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Paintbrush Divider */}
      <div className="flex justify-center -my-16 md:-my-24 relative z-20">
        <motion.div 
          animate={{ x: [-5, 5, -5], rotate: [90, 85, 95] }} 
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="w-32 h-32 md:w-48 md:h-48"
        >
          <img src="/paintbrush.svg" alt="" className="w-full h-full object-contain" />
        </motion.div>
      </div>
      <section className="py-24 px-6 bg-espresso text-cream relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 italic">Where Imagination Meets a Treat.</h2>
          <p className="text-lg md:text-xl text-cream/80 mb-10 leading-relaxed">
            We're building a community of families who love art and good coffee as much as we do. Join the Craft & Cream family today and be the first to know when we open.
          </p>
          <button 
            onClick={scrollToForm}
            className="bg-mustard hover:bg-mustard/90 text-espresso font-semibold text-lg py-4 px-8 rounded-full shadow-xl transition-transform hover:scale-105"
          >
            Notify Me When Memberships Open
          </button>
        </div>
      </section>

      {/* Ice Cream Divider */}
      <div className="flex justify-center -my-18 md:-my-24 relative z-20">
        <motion.div 
          animate={{ y: [0, 8, 0] }} 
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="w-36 h-36 md:w-48 md:h-48"
        >
          <img src="/icecream.svg" alt="" className="w-full h-full object-contain" />
        </motion.div>
      </div>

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
                <label htmlFor="phone" className="block text-sm font-medium text-espresso mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  id="phone" 
                  name="phone" 
                  required 
                  className="w-full px-4 py-3 rounded-xl border border-slate/20 focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none transition-all bg-cream/50"
                  placeholder="(123) 456-7890"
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

              <div className="flex items-start gap-3 pt-2">
                <input 
                  type="checkbox" 
                  id="agreement" 
                  name="agreement" 
                  required 
                  className="mt-1 w-5 h-5 text-teal border-slate/30 rounded focus:ring-teal"
                />
                <label htmlFor="agreement" className="text-sm text-slate leading-relaxed cursor-pointer">
                  By checking this box, you agree to receive recurring automated marketing and informational text messages (e.g., SMS and MMS) from Craft & Cream at the phone number provided. Consent is not a condition of any purchase. Message and data rates may apply. Message frequency varies. Reply HELP for help and STOP to cancel. View our <Link to="/privacy" className="text-teal hover:underline">Privacy Policy</Link>.
                </label>
              </div>

              <button 
                type="submit" 
                className="w-full bg-espresso hover:bg-espresso/90 text-white font-semibold text-lg py-4 rounded-xl shadow-md transition-colors mt-4"
              >
                Secure My Spot
              </button>
            </form>
          </div>

          {/* Coffee Divider */}
          <div className="flex justify-center mt-12 -mb-6 relative z-20">
            <div className="relative">
              {/* Steam SVG Animation */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ 
                  y: [-5, -15, -5], 
                  opacity: [0.6, 1, 0.6],
                  x: [-2, 2, -2]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                className="absolute -top-10 left-1/2 -translate-x-1/2 w-16 h-16 md:w-20 md:h-20 pointer-events-none"
              >
                <img src="/steam.svg" alt="" className="w-full h-full object-contain" />
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, -8, 0] }} 
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="w-24 h-24 md:w-32 md:h-32"
              >
                <img src="/coffee.svg" alt="" className="w-full h-full object-contain" />
              </motion.div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <a href="https://instagram.com/CraftAndCreamAiken" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 text-espresso hover:text-teal transition-colors font-medium mb-8">
              <Instagram className="w-5 h-5" />
              Follow our build-out journey on Instagram: @CraftAndCreamAiken
            </a>
            <div className="flex justify-center gap-6 mb-4">
              <Link to="/privacy" className="text-sm text-slate hover:text-teal transition-colors underline underline-offset-4">Privacy Policy</Link>
            </div>
            <p className="text-sm text-slate">
              &copy; 2026 Craft & Cream. Serving the Greater Aiken, SC Area.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
      </Routes>
    </BrowserRouter>
  );
}

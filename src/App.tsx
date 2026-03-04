import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Instagram, Music2, Plus, Minus, ChevronRight, Send } from 'lucide-react';

// --- Components ---

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 py-6 bg-transparent">
      <div className="flex flex-col items-start">
        <h1 className="text-3xl font-medium gothic-text leading-none tracking-tighter">artful</h1>
        <h1 className="text-4xl font-bold gothic-text text-brand-red leading-none -mt-1">SIREN</h1>
        <span className="text-[10px] tracking-[0.3em] font-light mt-1 opacity-80 uppercase">✦ Tattoo ✦</span>
      </div>
      
      <div className="hidden md:flex items-center space-x-12">
        {['HOME', 'ABOUT', 'SERVICES', 'GALLERY', 'FAQ'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-xs tracking-[0.2em] font-medium hover:text-brand-red transition-colors duration-300"
          >
            {item}
          </a>
        ))}
        <button className="bg-brand-red text-white px-6 py-3 text-xs tracking-[0.2em] font-bold gothic-text hover:bg-white hover:text-brand-red transition-all duration-300 shadow-lg">
          BOOK APPOINTMENT
        </button>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden flex items-center justify-end px-12 md:px-24">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?q=80&w=2071&auto=format&fit=crop"
          alt="Artful Siren Hero"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 text-right max-w-xl"
      >
        <h2 className="text-6xl md:text-8xl script-text text-brand-red leading-none mb-2">inked</h2>
        <h2 className="text-7xl md:text-9xl gothic-text leading-none mb-4">Passion.</h2>
        <p className="text-sm tracking-[0.5em] font-light uppercase opacity-90">Feminine Flair.</p>
      </motion.div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-32 px-8 md:px-24 bg-brand-black grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-5xl md:text-7xl mb-8">
          <span className="gothic-text text-brand-red">INTRICATE</span>{' '}
          <span className="script-text text-white/80">beauty</span>
        </h2>
        <p className="text-lg font-light leading-relaxed opacity-70 max-w-lg">
          Captivating the essence of feminine beauty with an edgy twist, Artful Siren stands as a beacon of unique and intricate tattoo artistry. Founded by Mimi Han, this studio specializes in creating flowery, feminine designs that resonate with depth and boldness. Each tattoo is not just a piece of art; it's a personal emblem of strength and elegance, crafted with the utmost care and creativity.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative flex justify-center"
      >
        <div className="w-full max-w-md aspect-[3/4] overflow-hidden rounded-full border border-white/10">
          <img
            src="https://images.unsplash.com/photo-1560707303-4e980ce876ad?q=80&w=1932&auto=format&fit=crop"
            alt="About Mimi Han"
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
        </div>
      </motion.div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "PIERCING",
      image: "https://images.unsplash.com/photo-1590439471364-192aa70c0b53?q=80&w=1887&auto=format&fit=crop",
      description: "Each procedure is performed in a safe, sterile environment using the highest quality equipment and jewelry. I guide you through the process, ensuring comfort and customization to match your style. From classic earlobe piercings to more adventurous body piercings, I ensure a safe and satisfying experience."
    },
    {
      title: "TATTOO",
      image: "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?q=80&w=2071&auto=format&fit=crop",
      description: "Transform your ideas into stunning ink with our bespoke tattoo services. I specialize in a range of styles, from intricate black-and-gray to vibrant color pieces. I strive to create a welcoming, collaborative environment where your vision becomes an artistic reality. With a focus on quality and creativity, each tattoo is a unique masterpiece that celebrates your individuality."
    },
    {
      title: "MICROBLADING",
      image: "https://images.unsplash.com/photo-1620331311520-246422fd82f9?q=80&w=1964&auto=format&fit=crop",
      description: "This semi-permanent technique involves meticulously adding fine, hair-like strokes to fill and shape your eyebrows, resulting in a fuller, more defined look. I customize the pigment to match your natural brow color, ensuring a seamless and natural appearance. Perfect for those seeking a low-maintenance, yet flawless brow enhancement."
    }
  ];

  return (
    <section id="services" className="relative bg-brand-red pt-48 pb-32 px-8 md:px-24">
      {/* Sharp transition shape */}
      <div className="absolute top-0 left-0 w-full h-48 bg-brand-black" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 0, 50% 100%, 0 0)' }}></div>
      
      <div className="text-center mb-24">
        <h2 className="text-6xl md:text-8xl gothic-text text-white flex items-center justify-center gap-8">
          <span className="text-3xl opacity-50">✦</span>
          SERVICES
          <span className="text-3xl opacity-50">✦</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {services.map((service, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2, duration: 0.8 }}
            className="flex flex-col items-center"
          >
            <div className="w-full aspect-[4/5] overflow-hidden arched-card mb-8 border-4 border-black/10 shadow-2xl">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <h3 className="text-2xl tracking-[0.3em] font-medium mb-6 text-black">{service.title}</h3>
            <p className="text-sm leading-relaxed text-black/80 text-center px-4">
              {service.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Gallery = () => {
  const images = [
    "https://images.unsplash.com/photo-1550537687-c91072c4792d?q=80&w=1887&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1562962230-16e4623d36e6?q=80&w=1887&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1590247813693-5541d1c609fd?q=80&w=1818&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?q=80&w=1964&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1542382257-80dedb725088?q=80&w=1928&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1560707303-4e980ce876ad?q=80&w=1932&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?q=80&w=2071&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1620331311520-246422fd82f9?q=80&w=1964&auto=format&fit=crop"
  ];

  return (
    <section id="gallery" className="bg-brand-red py-32 px-4 md:px-12">
      <div className="flex justify-center mb-16">
        <button className="bg-white text-black px-12 py-4 text-xl gothic-text tracking-widest hover:bg-black hover:text-white transition-all duration-500 shadow-2xl">
          BOOK APPOINTMENT
        </button>
      </div>

      <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
        {images.map((img, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="overflow-hidden group"
          >
            <img
              src={img}
              alt={`Gallery ${idx}`}
              className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500 cursor-pointer"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    { q: "DO YOU TAKE WALK-INS?", a: "While we prefer appointments to ensure we have enough time for your custom design, we do take walk-ins based on artist availability. It's always best to call ahead!" },
    { q: "HOW SHOULD I PREPARE FOR MY TATTOO SESSION?", a: "Make sure you're well-rested, hydrated, and have eaten a good meal. Wear comfortable clothing that allows easy access to the area being tattooed." },
    { q: "WILL I SEE A DESIGN BEFORE MY APPOINTMENT?", a: "Designs are typically shown at the time of the appointment. This allows for collaborative adjustments in person to ensure the perfect fit and flow." },
    { q: "HOW DO I TAKE CARE OF MY NEW TATTOO?", a: "We provide detailed aftercare instructions. Generally, keep it clean, avoid soaking in water, and use the recommended ointment sparingly." },
    { q: "HOW MUCH DOES A TATTOO COST?", a: "Pricing depends on size, detail, and placement. We have a shop minimum, and larger pieces are usually charged by the hour or a flat day rate." }
  ];

  return (
    <section id="faq" className="bg-brand-black py-32 px-8 md:px-24">
      <h2 className="text-5xl md:text-7xl gothic-text text-brand-red text-center mb-24">FREQUENTLY ASKED QUESTIONS</h2>
      
      <div className="max-w-4xl mx-auto space-y-6">
        {faqs.map((faq, idx) => (
          <div key={idx} className="border-b border-white/10 pb-6">
            <button
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              className="w-full flex justify-between items-center text-left group"
            >
              <span className="text-lg md:text-xl tracking-[0.2em] font-medium group-hover:text-brand-red transition-colors">
                {faq.q}
              </span>
              {openIndex === idx ? <Minus className="text-brand-red" /> : <Plus className="text-white/50 group-hover:text-white" />}
            </button>
            <AnimatePresence>
              {openIndex === idx && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <p className="mt-4 text-white/60 leading-relaxed font-light">
                    {faq.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section className="flex flex-col md:flex-row min-h-screen">
      <div className="flex-1 relative overflow-hidden group">
        <img
          src="https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?q=80&w=2071&auto=format&fit=crop"
          alt="Contact Side"
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center p-12 text-center">
           <div className="flex flex-col items-center mb-8">
            <h1 className="text-6xl font-medium gothic-text leading-none tracking-tighter">artful</h1>
            <h1 className="text-7xl font-bold gothic-text text-brand-red leading-none -mt-2">SIREN</h1>
            <span className="text-xs tracking-[0.4em] font-light mt-2 opacity-80 uppercase">✦ Tattoo ✦</span>
          </div>
        </div>
      </div>

      <div className="flex-1 bg-brand-red p-12 md:p-24 flex flex-col justify-center">
        <h2 className="text-6xl md:text-8xl gothic-text text-white mb-16">GET IN TOUCH</h2>
        
        <form className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative">
              <input type="text" placeholder="NAME" className="w-full bg-black/10 border-none p-4 text-white placeholder:text-white/50 focus:ring-2 focus:ring-white/20 outline-none tracking-widest text-xs" />
            </div>
            <div className="relative">
              <input type="email" placeholder="EMAIL" className="w-full bg-black/10 border-none p-4 text-white placeholder:text-white/50 focus:ring-2 focus:ring-white/20 outline-none tracking-widest text-xs" />
            </div>
          </div>
          
          <input type="text" placeholder="DESIRED LOCATION OF TATTOO?" className="w-full bg-black/10 border-none p-4 text-white placeholder:text-white/50 focus:ring-2 focus:ring-white/20 outline-none tracking-widest text-xs" />
          
          <textarea 
            rows={6} 
            placeholder="SHORT DESCRIPTION OF TATTOO IDEA INCLUDING IF IT'S COLOR, BLACK & WHITE, SIZE, BUDGET, AND BEST DAY OF AVAILABILITY..." 
            className="w-full bg-black/10 border-none p-4 text-white placeholder:text-white/50 focus:ring-2 focus:ring-white/20 outline-none tracking-widest text-xs resize-none"
          ></textarea>

          <button className="group flex items-center gap-4 text-white text-2xl gothic-text italic border-b border-white/30 pb-2 hover:border-white transition-all">
            SEND IT IN
            <ChevronRight className="group-hover:translate-x-2 transition-transform" />
          </button>
        </form>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-cream text-black py-12 px-8 md:px-24">
      <div className="flex flex-col md:flex-row justify-between items-center gap-12 border-b border-black/10 pb-12 mb-8">
        <div className="flex space-x-8 text-[10px] tracking-[0.3em] font-bold">
          <a href="#" className="hover:text-brand-red transition-colors">HOME</a>
          <a href="#" className="hover:text-brand-red transition-colors">ABOUT</a>
          <a href="#" className="hover:text-brand-red transition-colors">SERVICES</a>
        </div>

        <div className="flex flex-col items-center">
          <h1 className="text-2xl font-medium gothic-text leading-none tracking-tighter">artful</h1>
          <h1 className="text-3xl font-bold gothic-text text-brand-red leading-none -mt-1">SIREN</h1>
          <span className="text-[8px] tracking-[0.3em] font-light mt-1 opacity-80 uppercase">✦ Tattoo ✦</span>
        </div>

        <div className="flex items-center space-x-8">
          <div className="flex space-x-8 text-[10px] tracking-[0.3em] font-bold mr-8">
            <a href="#" className="hover:text-brand-red transition-colors">GALLERY</a>
            <a href="#" className="hover:text-brand-red transition-colors">FAQ</a>
            <a href="#" className="hover:text-brand-red transition-colors">BOOK</a>
          </div>
          <div className="flex space-x-4">
            <Instagram size={20} className="hover:text-brand-red cursor-pointer transition-colors" />
            <Music2 size={20} className="hover:text-brand-red cursor-pointer transition-colors" />
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[9px] tracking-[0.2em] font-medium opacity-60">
        <p className="text-brand-red font-bold">DESIGNED BY KIMMY TRAN DESIGNS LLC</p>
        <div className="flex space-x-8">
          <a href="#" className="hover:text-black transition-colors">TERMS & CONDITIONS</a>
          <a href="#" className="hover:text-black transition-colors">PRIVACY POLICY</a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-red selection:text-white">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Gallery />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}

import { motion, AnimatePresence } from "motion/react";
import { Link, useLocation } from "react-router-dom";
import { CONTENT } from "../constants";
import { Menu, X, Instagram } from "lucide-react";
import { useState, useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";

const menuVars = {
  initial: { scaleY: 0 },
  animate: { 
    scaleY: 1, 
    transition: { duration: 0.5, ease: [0.12, 0, 0.39, 0], staggerChildren: 0.1, delayChildren: 0.2 } 
  },
  exit: { 
    scaleY: 0, 
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.2 } 
  }
};

const linkVars = {
  initial: { y: "30vh", opacity: 0 },
  animate: { y: 0, opacity: 1, transition: { duration: 0.7, ease: [0, 0.55, 0.45, 1] } },
  exit: { y: "30vh", opacity: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { lang, setLang } = useLanguage();
  const content = CONTENT[lang];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => { document.body.style.overflow = "auto"; };
  }, [isOpen]);

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${
        scrolled ? "bg-base-black/90 backdrop-blur-md py-4 border-b border-white/5" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link to="/" className="relative z-10 block" onClick={() => setIsOpen(false)}>
          <img 
            src="https://i.imgur.com/CYM8u8q.png" 
            alt="RHINOVATION PR" 
            className="h-16 md:h-24 w-auto object-contain transition-all duration-500"
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-10 items-center">
          {content.nav.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-xs font-medium tracking-[0.2em] uppercase transition-all duration-500 hover:text-accent ${
                location.pathname === item.path ? "text-accent" : "text-base-white/70"
              }`}
            >
              {item.name}
            </Link>
          ))}
          
          <div className="flex items-center gap-2 ml-4">
            <button 
              onClick={() => setLang('es')} 
              className={`text-[10px] font-bold tracking-[0.2em] transition-colors ${lang === 'es' ? 'text-accent' : 'text-base-white/40 hover:text-base-white'}`}
            >
              ES
            </button>
            <span className="text-white/20 text-[10px]">|</span>
            <button 
              onClick={() => setLang('en')} 
              className={`text-[10px] font-bold tracking-[0.2em] transition-colors ${lang === 'en' ? 'text-accent' : 'text-base-white/40 hover:text-base-white'}`}
            >
              EN
            </button>
          </div>

          <a 
            href="https://www.instagram.com/rhinovationpr/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-base-white/70 hover:text-accent transition-all duration-500 ml-2 group"
          >
            <Instagram size={20} className="group-hover:drop-shadow-[0_0_8px_rgba(185,194,199,0.8)] transition-all duration-300" />
          </a>

          <Link 
            to="/contacto" 
            className="px-8 py-3 bg-base-white text-base-black text-xs font-bold tracking-[0.2em] uppercase hover:bg-accent hover:text-base-white transition-all duration-500 ml-2"
          >
            {content.navCta}
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-6 relative z-50">
          <a 
            href="https://www.instagram.com/rhinovationpr/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-base-white/70 hover:text-accent transition-all duration-500"
          >
            <Instagram size={20} className="drop-shadow-[0_0_8px_rgba(185,194,199,0.5)]" />
          </a>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => { setLang('es'); setIsOpen(false); }} 
              className={`text-[10px] font-bold tracking-[0.2em] transition-colors ${lang === 'es' ? 'text-accent' : 'text-base-white/40'}`}
            >
              ES
            </button>
            <span className="text-white/20 text-[10px]">|</span>
            <button 
              onClick={() => { setLang('en'); setIsOpen(false); }} 
              className={`text-[10px] font-bold tracking-[0.2em] transition-colors ${lang === 'en' ? 'text-accent' : 'text-base-white/40'}`}
            >
              EN
            </button>
          </div>
          <button className="text-base-white" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} strokeWidth={1.5} /> : <Menu size={28} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            variants={menuVars}
            initial="initial"
            animate="animate"
            exit="exit"
            className="fixed top-0 left-0 w-full h-screen bg-base-black/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 md:hidden origin-top z-40"
          >
            {content.nav.map((item) => (
              <div key={item.path} className="overflow-hidden">
                <motion.div variants={linkVars}>
                  <Link
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className="text-4xl sm:text-5xl font-display font-light tracking-tight text-base-white hover:text-accent transition-colors block"
                  >
                    {item.name}
                  </Link>
                </motion.div>
              </div>
            ))}
            <div className="overflow-hidden mt-8">
              <motion.div variants={linkVars}>
                <Link 
                  to="/contacto" 
                  onClick={() => setIsOpen(false)}
                  className="inline-block px-10 py-4 bg-base-white text-base-black text-sm font-bold tracking-[0.2em] uppercase hover:bg-accent hover:text-base-white transition-all duration-500"
                >
                  {content.navCta}
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

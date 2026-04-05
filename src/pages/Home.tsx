import { motion, useScroll, useTransform } from "motion/react";
import { CONTENT, IMAGES, PROJECTS_DATA } from "../constants";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const ease = [0.16, 1, 0.3, 1];

export default function Home() {
  const { lang } = useLanguage();
  const content = CONTENT[lang];
  const { scrollY } = useScroll();
  
  // Parallax effects for hero
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 600], [0.4, 0]);

  return (
    <main className="bg-base-black text-base-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute inset-0 z-0"
          style={{ y }}
        >
          <motion.img 
            src={IMAGES.hero} 
            alt="Architectural Texture" 
            className="w-full h-full object-cover"
            style={{ opacity }}
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-base-black/80 via-base-black/40 to-base-black" />
        </motion.div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 w-full mt-20">
          <div className="max-w-4xl">
            <motion.div className="overflow-hidden mb-6">
              <motion.h1 
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.2, ease }}
                className="text-[12vw] sm:text-6xl md:text-8xl lg:text-[7rem] font-display leading-[0.9] tracking-tighter whitespace-pre-line"
              >
                {content.hero.title}
              </motion.h1>
            </motion.div>
            <motion.div className="overflow-hidden mb-12">
              <motion.p 
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.2, ease, delay: 0.1 }}
                className="text-lg sm:text-xl md:text-2xl text-base-white/60 font-light tracking-wide max-w-2xl"
              >
                {content.hero.subtitle}
              </motion.p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 sm:gap-6"
            >
              <Link 
                to="/contacto" 
                className="px-10 py-5 bg-base-white text-base-black font-bold tracking-[0.2em] uppercase text-xs text-center hover:bg-accent hover:text-base-white transition-all duration-500 hover:scale-105 active:scale-95"
              >
                {content.hero.ctaPrimary}
              </Link>
              <Link 
                to="/proyectos" 
                className="px-10 py-5 border border-white/20 text-base-white font-bold tracking-[0.2em] uppercase text-xs text-center hover:bg-base-white hover:text-base-black transition-all duration-500 hover:scale-105 active:scale-95"
              >
                {content.hero.ctaSecondary}
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Servicios Preview */}
      <section className="py-32 md:py-40 px-6 md:px-12 bg-base-black">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 gap-8">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.4em] text-accent mb-6 block">{content.servicesPreview.tag}</span>
              <h2 className="text-4xl sm:text-5xl md:text-7xl font-display leading-[1.1] tracking-tighter">{content.servicesPreview.title}</h2>
            </div>
            <Link to="/servicios" className="group flex items-center gap-4 text-xs font-bold uppercase tracking-[0.2em] pb-2 border-b border-white/20 hover:border-accent transition-colors">
              {content.servicesPreview.link} <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform duration-500" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
            {content.services.slice(0, 3).map((service, idx) => (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease, delay: idx * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="mb-8 overflow-hidden aspect-[3/4] bg-white/5">
                  <img 
                    src={service.images[0]} 
                    alt={service.title} 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000 ease-out"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-2xl md:text-3xl font-display mb-4 tracking-tight">{service.title}</h3>
                <p className="text-base text-base-white/50 font-light leading-relaxed mb-8">{service.description}</p>
                <div className="thin-line group-hover:bg-accent transition-colors duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Proyectos Destacados */}
      <section className="py-32 md:py-40 px-6 md:px-12 bg-base-offwhite">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-16 md:mb-24 flex flex-col items-center text-center">
            <span className="text-xs font-bold uppercase tracking-[0.4em] text-accent mb-6 block">{content.projectsPreview.tag}</span>
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-display tracking-tighter">{content.projectsPreview.title}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-20">
            {PROJECTS_DATA.slice(-4).map((project, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2, ease, delay: (idx % 2) * 0.2 }}
                className={`relative group cursor-pointer ${idx % 2 === 1 ? "md:mt-32" : ""}`}
              >
                <div className="aspect-[4/5] overflow-hidden bg-white/5">
                  <img 
                    src={project.image} 
                    alt={project[lang].title} 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000 ease-out"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-base-black/90 via-base-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-end p-6 md:p-10">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700 ease-out">
                    <p className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-accent mb-2 md:mb-3">{project[lang].category}</p>
                    <h4 className="text-2xl sm:text-3xl md:text-4xl font-display text-base-white">{project[lang].title}</h4>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Filosofía */}
      <section className="py-32 md:py-40 px-6 md:px-12 bg-base-black overflow-hidden">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease }}
          >
            <span className="text-xs font-bold uppercase tracking-[0.4em] text-accent mb-8 block">{content.aboutPreview.tag}</span>
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-display mb-8 md:mb-10 leading-[1.1] tracking-tighter">{content.aboutPreview.title}</h2>
            <p className="text-lg sm:text-xl md:text-2xl text-base-white/60 font-light leading-relaxed mb-12 md:mb-16 max-w-xl">
              {content.aboutPreview.text}
            </p>
            <div className="flex flex-col gap-6 md:gap-8">
              {content.aboutPreview.values.map((value, i) => (
                <div key={value} className="flex items-center gap-6 md:gap-8">
                  <span className="text-sm font-display text-white/20">0{i + 1}</span>
                  <p className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-base-white">{value}</p>
                  <div className="flex-grow h-[1px] bg-white/10" />
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease }}
            className="relative"
          >
            <div className="aspect-[3/4] overflow-hidden bg-white/5">
              <img 
                src={IMAGES.remodeling[1]} 
                alt="Detail" 
                className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 md:py-40 px-6 md:px-12 bg-base-offwhite text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-5xl sm:text-6xl md:text-8xl font-display mb-10 md:mb-12 tracking-tighter leading-[1.1]">{content.cta.title}</h2>
          <Link 
            to="/contacto" 
            className="inline-block px-10 md:px-14 py-5 md:py-6 bg-base-white text-base-black font-bold tracking-[0.2em] uppercase text-xs hover:bg-accent hover:text-base-white transition-all duration-500 hover:scale-105 active:scale-95"
          >
            {content.cta.button}
          </Link>
        </motion.div>
      </section>
    </main>
  );
}

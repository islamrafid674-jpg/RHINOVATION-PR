import { motion } from "motion/react";
import { CONTENT, IMAGES } from "../constants";
import { useLanguage } from "../context/LanguageContext";

const ease = [0.16, 1, 0.3, 1];

export default function About() {
  const { lang } = useLanguage();
  const content = CONTENT[lang].aboutPage;
  const aboutPreview = CONTENT[lang].aboutPreview;

  return (
    <main className="pt-40 pb-20 bg-base-black text-base-white min-h-screen">
      <section className="px-6 md:px-12 mb-40">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, ease }}
            >
              <span className="text-xs font-bold uppercase tracking-[0.4em] text-accent mb-8 block">{content.tag}</span>
              <h1 className="text-6xl md:text-8xl font-display mb-12 tracking-tighter leading-[1.1]">{content.title}</h1>
              <p className="text-2xl md:text-3xl text-base-white/70 font-light leading-relaxed mb-16">
                {aboutPreview.text}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
                {aboutPreview.values.map((value, i) => (
                  <div key={value}>
                    <span className="text-accent text-sm font-display mb-4 block">0{i + 1}</span>
                    <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-base-white mb-3">{value}</h4>
                    <div className="w-full h-[1px] bg-white/10" />
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease }}
              className="relative"
            >
              <div className="aspect-[4/5] overflow-hidden bg-white/5">
                <img 
                  src={IMAGES.hero} 
                  alt="Architecture" 
                  className="w-full h-full object-cover opacity-80"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-40 px-6 md:px-12 bg-base-offwhite">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-display mb-12 tracking-tighter">{content.missionTag}</h2>
          <p className="text-2xl md:text-4xl text-base-white/60 font-light leading-relaxed italic">
            {content.mission}
          </p>
        </div>
      </section>
    </main>
  );
}

import { motion } from "motion/react";
import { Send } from "lucide-react";
import { CONTENT } from "../constants";
import { useLanguage } from "../context/LanguageContext";

const ease = [0.16, 1, 0.3, 1];

export default function Contact() {
  const { lang } = useLanguage();
  const content = CONTENT[lang].contactPage;

  return (
    <main className="pt-40 pb-20 bg-base-black text-base-white min-h-screen">
      <section className="px-6 md:px-12 mb-32">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease }}
            className="max-w-3xl"
          >
            <span className="text-xs font-bold uppercase tracking-[0.4em] text-accent mb-8 block">{content.tag}</span>
            <h1 className="text-6xl md:text-8xl font-display mb-10 tracking-tighter leading-[1.1]">{content.title}</h1>
            <p className="text-xl md:text-2xl text-base-white/60 font-light leading-relaxed">
              {content.desc}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease, delay: 0.2 }}
          >
            <form className="space-y-12">
              <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-accent">{content.form.name}</label>
                <input 
                  type="text" 
                  placeholder={content.form.namePlaceholder}
                  className="w-full bg-transparent border-b border-white/20 py-4 text-lg focus:outline-none focus:border-base-white transition-colors font-light placeholder:text-white/20"
                />
              </div>
              
              <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-accent">{content.form.phone}</label>
                <input 
                  type="tel" 
                  placeholder={content.form.phonePlaceholder}
                  className="w-full bg-transparent border-b border-white/20 py-4 text-lg focus:outline-none focus:border-base-white transition-colors font-light placeholder:text-white/20"
                />
              </div>

              <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-accent">{content.form.type}</label>
                <select className="w-full bg-transparent border-b border-white/20 py-4 text-lg focus:outline-none focus:border-base-white transition-colors font-light appearance-none text-base-white/80">
                  {content.form.options.map((opt, i) => (
                    <option key={i} className="bg-base-black">{opt}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-accent">{content.form.details}</label>
                <textarea 
                  rows={4}
                  placeholder={content.form.detailsPlaceholder}
                  className="w-full bg-transparent border-b border-white/20 py-4 text-lg focus:outline-none focus:border-base-white transition-colors font-light resize-none placeholder:text-white/20"
                />
              </div>

              <button 
                type="submit"
                className="group flex items-center gap-6 px-12 py-6 bg-base-white text-base-black text-xs font-bold uppercase tracking-[0.2em] hover:bg-accent hover:text-base-white transition-all duration-500"
              >
                {content.form.submit} <Send size={16} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-500" />
              </button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease, delay: 0.4 }}
            className="space-y-16 lg:pl-20"
          >
            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent mb-6">{content.info.location}</h3>
              <p className="text-4xl font-display tracking-tight">Puerto Rico</p>
              <p className="text-base-white/50 mt-4 font-light text-lg">{content.info.locationDesc}</p>
            </div>

            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent mb-6">{content.info.email}</h3>
              <p className="text-3xl md:text-4xl font-display tracking-tight">info@rhinovationpr.com</p>
            </div>

            <div className="pt-16 border-t border-white/10">
              <p className="text-lg font-light leading-relaxed text-base-white/50 mb-10">
                {content.info.emergency}
              </p>
              <button className="px-10 py-5 border border-white/20 text-xs font-bold uppercase tracking-[0.2em] hover:bg-base-white hover:text-base-black transition-all duration-500">
                {content.info.call}
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

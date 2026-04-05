import { motion } from "motion/react";
import { PROJECTS_DATA, CONTENT } from "../constants";
import { useLanguage } from "../context/LanguageContext";

const ease = [0.16, 1, 0.3, 1];

export default function Projects() {
  const { lang } = useLanguage();
  const content = CONTENT[lang].projectsPage;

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
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-32">
            {PROJECTS_DATA.map((project, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2, ease, delay: (idx % 2) * 0.2 }}
                className={`group cursor-pointer ${idx % 2 !== 0 ? "md:mt-32" : ""}`}
              >
                <div className="overflow-hidden mb-8 aspect-[4/5] bg-white/5">
                  <img 
                    src={project.image} 
                    alt={project[lang].title} 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000 ease-out"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent mb-3">{project[lang].category}</p>
                    <h3 className="text-3xl font-display group-hover:text-accent transition-colors duration-500">{project[lang].title}</h3>
                  </div>
                  <div className="w-12 h-[1px] bg-white/30 mt-5 group-hover:w-20 group-hover:bg-accent transition-all duration-500" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-40 px-6 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.4em] text-accent mb-6">{content.more}</p>
        <div className="w-24 h-[1px] bg-white/20 mx-auto" />
      </section>
    </main>
  );
}

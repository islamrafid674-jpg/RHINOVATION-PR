import { motion } from "motion/react";
import { CONTENT } from "../constants";
import { useLanguage } from "../context/LanguageContext";

const ease = [0.16, 1, 0.3, 1];

export default function Services() {
  const { lang } = useLanguage();
  const content = CONTENT[lang];
  const pageContent = content.servicesPage;

  return (
    <main className="pt-40 pb-20 bg-base-black text-base-white min-h-screen">
      <section className="px-6 md:px-12 mb-40">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease }}
            className="max-w-3xl"
          >
            <span className="text-xs font-bold uppercase tracking-[0.4em] text-accent mb-8 block">{pageContent.tag}</span>
            <h1 className="text-6xl md:text-8xl font-display mb-10 tracking-tighter leading-[1.1]">{pageContent.title}</h1>
            <p className="text-xl md:text-2xl text-base-white/60 font-light leading-relaxed">
              {pageContent.desc}
            </p>
          </motion.div>
        </div>
      </section>

      {content.services.map((service, idx) => (
        <section 
          key={service.id} 
          className={`py-40 px-6 md:px-12 ${idx % 2 === 0 ? "bg-base-offwhite" : "bg-base-black"}`}
        >
          <div className="max-w-[1400px] mx-auto">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-24 items-center ${idx % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}>
              <motion.div
                initial={{ opacity: 0, x: idx % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2, ease }}
                className={idx % 2 !== 0 ? "lg:order-2" : ""}
              >
                <h2 className="text-4xl md:text-6xl font-display mb-8 tracking-tighter">{service.title}</h2>
                <p className="text-lg md:text-xl text-base-white/60 font-light leading-relaxed mb-12">
                  {service.description}
                </p>
                <ul className="space-y-6 mb-12">
                  {pageContent.bullets.map((item, i) => (
                    <li key={i} className="flex items-center gap-6">
                      <div className="w-8 h-[1px] bg-accent" />
                      <span className="text-sm font-bold tracking-[0.2em] uppercase text-base-white/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <div className="grid grid-cols-2 gap-6">
                {service.images.map((img, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.2, ease, delay: i * 0.2 }}
                    className={`overflow-hidden bg-white/5 ${i === 1 ? "mt-16" : ""}`}
                  >
                    <img 
                      src={img} 
                      alt={`${service.title} ${i}`} 
                      className="w-full aspect-[3/4] object-cover opacity-80 hover:opacity-100 hover:scale-105 transition-all duration-1000 ease-out"
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                ))}
                {service.id === "handyman" && (
                  <div className="col-span-2 py-32 border border-white/10 flex items-center justify-center bg-white/5">
                    <p className="text-xs font-bold uppercase tracking-[0.4em] text-accent">{pageContent.handyman}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      ))}
    </main>
  );
}

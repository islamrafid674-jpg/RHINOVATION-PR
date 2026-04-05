import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { CONTENT } from "../constants";
import { Instagram } from "lucide-react";

export default function Footer() {
  const { lang } = useLanguage();
  const content = CONTENT[lang].footer;
  const nav = CONTENT[lang].nav;

  return (
    <footer className="bg-base-black text-base-white py-24 px-6 md:px-12 border-t border-white/10">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
        <div className="md:col-span-2">
          <img src="https://i.imgur.com/CYM8u8q.png" alt="RHINOVATION PR" className="h-16 md:h-20 mb-8 object-contain" />
          <p className="text-base-white/50 text-sm max-w-sm leading-relaxed font-light mb-8">
            {content.desc}
          </p>
          <a 
            href="https://www.instagram.com/rhinovationpr/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/20 text-base-white/70 hover:text-accent hover:border-accent transition-all duration-500 group"
          >
            <Instagram size={18} className="group-hover:drop-shadow-[0_0_8px_rgba(185,194,199,0.8)] transition-all duration-300" />
          </a>
        </div>
        
        <div className="flex flex-col gap-6">
          <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent mb-2">{content.nav}</h4>
          {nav.slice(0, 4).map(item => (
            <Link key={item.path} to={item.path} className="text-sm text-base-white/70 hover:text-base-white transition-colors">
              {item.name}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-6">
          <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent mb-2">{content.contact}</h4>
          <p className="text-sm text-base-white/70">Puerto Rico</p>
          <p className="text-sm text-base-white/70">info@rhinovationpr.com</p>
          <p className="text-sm text-base-white/70">+1 (787) 000-0000</p>
        </div>
      </div>
      
      <div className="max-w-[1400px] mx-auto mt-32 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[10px] uppercase tracking-[0.2em] text-base-white/30">
          © {new Date().getFullYear()} RHINOVATION PR. {content.rights}
        </p>
        <p className="text-[10px] uppercase tracking-[0.2em] text-base-white/30">
          {content.tag}
        </p>
      </div>
    </footer>
  );
}

'use client';

import { motion } from 'framer-motion';
import { 
  MapPin, 
  Phone, 
  Clock,
  ArrowRight
} from 'lucide-react';

export default function Iletisim() {
  return (
    <div className="pt-32 light-mesh">
      {/* Contact Header */}
      <section className="px-10 py-32 bg-[#EBE9E0]/30 border-b border-accent/10">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-6xl md:text-[140px] font-serif font-bold tracking-tighter uppercase leading-[0.8] text-black"
          >
            Temas <br />
            <span className="text-accent italic font-normal lowercase">ve diyalog.</span>
          </motion.h1>
        </div>
      </section>

      {/* Grid Content */}
      <section className="px-10 py-40 max-w-7xl mx-auto grid md:grid-cols-2 gap-32">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-[11px] font-black tracking-[0.5em] uppercase text-accent mb-10 block underline decoration-accent/20 underline-offset-8">İLETİŞİM</span>
          <h2 className="text-5xl font-serif font-bold mb-20 leading-tight uppercase tracking-tighter text-black">Profesyonel Bir Başlangıç <br /> İçin Bizimle Konuşun.</h2>
          
          <div className="space-y-16">
            <div className="flex gap-10 group">
              <div className="w-16 h-14 bg-black rounded-full flex items-center justify-center shrink-0 shadow-xl group-hover:bg-accent transition-colors">
                <MapPin className="text-white" size={20} strokeWidth={2} />
              </div>
              <div>
                <div className="text-[10px] font-black uppercase tracking-[0.3em] text-accent mb-2">Konum</div>
                <div className="text-2xl font-serif font-bold text-black">İzmir, Bayraklı</div>
                <div className="text-black/60 mt-1 font-medium text-lg italic">Hukukçular Sitesi, K:4 D:405</div>
              </div>
            </div>

            <div className="flex gap-10 group">
              <div className="w-16 h-14 bg-black rounded-full flex items-center justify-center shrink-0 shadow-xl group-hover:bg-accent transition-colors">
                <Phone className="text-white" size={20} strokeWidth={2} />
              </div>
              <div>
                <div className="text-[10px] font-black uppercase tracking-[0.3em] text-accent mb-2">Telefon</div>
                <a href="tel:+905308273094" className="text-3xl font-serif font-bold text-black hover:text-accent transition-colors underline decoration-accent/30 underline-offset-[12px]">
                  0 530 827 30 94
                </a>
              </div>
            </div>

            <div className="flex gap-10 group">
              <div className="w-16 h-14 bg-black rounded-full flex items-center justify-center shrink-0 shadow-xl group-hover:bg-accent transition-colors">
                <Clock className="text-white" size={20} strokeWidth={2} />
              </div>
              <div>
                <div className="text-[10px] font-black uppercase tracking-[0.3em] text-accent mb-2">Mesai</div>
                <div className="text-2xl font-serif font-bold text-black">09:00 — 18:00</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Form area with Ivory aesthetic */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-white p-12 md:p-20 rounded-[100px] rounded-bl-none shadow-2xl border-4 border-[#F9F8F3]"
        >
          <h3 className="text-3xl font-serif font-bold mb-16 tracking-tight uppercase italic underline decoration-accent/20 underline-offset-[16px] text-black">Danışmanlık Talebi</h3>
          <form className="space-y-12">
            <div className="group relative">
              <label className="text-[10px] font-black tracking-widest uppercase text-accent block mb-4 group-focus-within:text-black transition-colors">Tam Adınız</label>
              <input type="text" className="w-full bg-transparent border-b-2 border-accent/10 py-4 focus:outline-none focus:border-black transition-all placeholder:text-black/10 font-medium text-xl text-black" />
            </div>
            <div className="group relative">
              <label className="text-[10px] font-black tracking-widest uppercase text-accent block mb-4 group-focus-within:text-black transition-colors">E-posta</label>
              <input type="email" className="w-full bg-transparent border-b-2 border-accent/10 py-4 focus:outline-none focus:border-black transition-all placeholder:text-black/10 font-medium text-xl text-black" />
            </div>
            <div className="group relative">
              <label className="text-[10px] font-black tracking-widest uppercase text-accent block mb-4 group-focus-within:text-black transition-colors">Mesajınız</label>
              <textarea rows={4} className="w-full bg-transparent border-b-2 border-accent/10 py-4 focus:outline-none focus:border-black transition-all placeholder:text-black/10 font-medium text-xl text-black resize-none" />
            </div>
            <button className="w-full py-8 bg-black text-white font-black text-[11px] uppercase tracking-[0.4em] transition-all duration-500 hover:bg-accent flex items-center justify-center gap-6 group shadow-xl">
              MESAJI GÖNDER <ArrowRight size={18} className="group-hover:translate-x-4 transition-transform" />
            </button>
          </form>
        </motion.div>
      </section>
    </div>
  );
}

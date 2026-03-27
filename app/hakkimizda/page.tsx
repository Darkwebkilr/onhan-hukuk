'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Hakkimizda() {
  return (
    <div className="pt-32 light-mesh">
      {/* Editorial Header */}
      <section className="px-10 py-32 bg-[#EBE9E0]/30 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-[120px] font-serif font-bold tracking-tighter uppercase leading-[0.8] text-black"
          >
            Sarsılmaz <br />
            <span className="text-accent italic font-normal lowercase">bir emanet.</span>
          </motion.h1>
          <div className="mt-16 w-32 h-[3px] bg-accent/30" />
        </div>
        {/* Subtle Background Texture */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/5 -z-0 rounded-bl-[200px]" />
      </section>

      {/* Content Grid */}
      <section className="px-10 py-40 max-w-7xl mx-auto grid md:grid-cols-2 gap-32 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-[11px] font-black tracking-[0.5em] uppercase text-accent mb-8 block underline decoration-accent/20 underline-offset-8">OFİSİMİZ</span>
          <h2 className="text-5xl md:text-7xl font-serif font-bold mb-12 leading-tight uppercase tracking-tighter text-black">İzmir'in Kalbinde <br /> On Beş Yıl.</h2>
          <div className="space-y-8 text-2xl text-black font-medium leading-relaxed">
            <p>
              Onhan Hukuk & Danışmanlık, 2011 yılında İzmir Bayraklı'da kurulan, butik ve şeffaf hizmet anlayışını 
              temel alan bir hukuk bürosudur. 15 yıllık saha tecrübemizi, modern hukukun gerektirdiği 
              yenilikçi stratejilerle harmanlıyoruz.
            </p>
            <p className="border-l-4 border-accent pl-8 italic bg-white/30 p-8 rounded-r-3xl shadow-sm">
              "Her dosya bir hikaye, her müvekkil bir emanettir. Biz bu emaneti onurla ve sarsılmaz 
              bir disiplinle taşıyoruz."
            </p>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative h-[700px] overflow-hidden rounded-[80px] rounded-tr-none shadow-2xl border-4 border-white"
        >
          <Image src="/hero-opt.webp" alt="Office Culture" fill className="object-cover contrast-[1.1] grayscale-[0.1]" />
        </motion.div>
      </section>

      {/* Stats Area */}
      <section className="py-32 px-10 bg-white border-y border-accent/10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-20">
          {[
            { label: 'Yıllık Birikim', value: '15' },
            { label: 'Uzman Kadro', value: '08' },
            { label: 'Aktif Dosya', value: '1200' },
            { label: 'Memnuniyet', value: '%98' },
          ].map((stat, i) => (
            <div key={i} className="text-center group">
              <div className="text-7xl font-serif font-bold text-accent mb-4 italic tracking-tighter group-hover:scale-110 transition-transform duration-500">{stat.value}</div>
              <div className="text-[12px] font-black uppercase tracking-[0.3em] text-black/40">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

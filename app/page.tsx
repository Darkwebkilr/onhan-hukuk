'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Scale, Shield, Landmark, Gavel, Briefcase, FileText, Receipt } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const allServices = [
    { id: 'aile-hukuku', icon: Scale, label: 'Aile Hukuku', img: '/aile-opt.webp' },
    { id: 'ticaret-hukuku', icon: Briefcase, label: 'Ticaret Hukuku', img: '/ticaret-opt.webp' },
    { id: 'ceza-hukuku', icon: Gavel, label: 'Ceza Hukuku', img: '/hukuk1-opt.webp' },
    { id: 'icra-ve-iflas-hukuku', icon: FileText, label: 'İcra Hukuku', img: '/icra-opt.webp' },
    { id: 'idare-hukuku', icon: Landmark, label: 'İdare Hukuku', img: '/hukuk1-opt.webp' },
    { id: 'vergi-hukuku', icon: Receipt, label: 'Vergi Hukuku', img: '/vergi-opt.webp' },
  ];

  return (
    <div className="relative min-h-screen light-mesh">
      {/* Hero: Editorial Elegance */}
      <section className="relative min-h-screen flex items-center px-8 md:px-20 overflow-hidden pt-32 bg-[#F9F8F3]">
        <div className="max-w-7xl mx-auto w-full grid md:grid-cols-12 gap-16 items-center">
          <div className="md:col-span-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="text-[11px] font-black tracking-[0.4em] uppercase text-accent mb-6 block underline decoration-accent/30 underline-offset-8">
                İZMİR, BAYRAKLI — KURULUŞ 2011
              </span>
              <h1 className="text-6xl md:text-[100px] leading-[0.9] font-serif font-bold tracking-tighter mb-10 text-black uppercase">
                Güvenin <br />
                <span className="text-accent italic font-normal">Sessiz Gücü.</span>
              </h1>
              <p className="max-w-md text-xl text-black font-medium leading-relaxed mb-12">
                Onhan Hukuk & Danışmanlık, modern hukukun karmaşık yapısında size en güvenli yolu çizer. 
                Sade, şeffaf ve sonuç odaklı bir yaklaşım.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-10">
                <Link 
                  href="/hizmetler"
                  className="group flex items-center gap-6 px-14 py-6 bg-black text-white font-black text-[11px] uppercase tracking-[0.2em] transition-all duration-500 hover:bg-accent"
                >
                  PRATİK ALANLAR
                  <ArrowRight size={16} className="group-hover:translate-x-3 transition-transform duration-500" />
                </Link>
                <Link href="/iletisim" className="text-[11px] font-black uppercase tracking-[0.3em] text-black hover:text-accent transition-all pb-1 border-b-2 border-black/10">
                  TEMAS KURUN
                </Link>
              </div>
            </motion.div>
          </div>
          <div className="md:col-span-6 relative h-full">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
              className="relative h-[550px] w-full bg-white overflow-hidden shadow-2xl rounded-[100px] rounded-tr-none border-4 border-white"
            >
              <Image 
                src="/hero-opt.webp" 
                alt="Editorial Architecture" 
                fill 
                className="object-cover opacity-90 contrast-[1.1] grayscale-[0.1]" 
                priority
              />
              <div className="absolute inset-0 bg-accent/5 mix-blend-multiply" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Minimalism Section: Split White Space */}
      <section className="py-40 px-8 bg-white border-y border-accent/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-32 items-center">
           <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="md:w-1/2 relative h-[600px] w-full rounded-tr-[150px] rounded-bl-[150px] overflow-hidden group shadow-2xl border-4 border-[#F9F8F3]"
           >
              <Image src="/hukuk1-opt.webp" alt="Silk Law" fill className="object-cover group-hover:scale-110 transition-transform duration-[4s]" />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-all duration-700" />
           </motion.div>
           <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="md:w-1/2"
           >
              <h2 className="text-5xl md:text-7xl font-serif font-bold mb-12 leading-tight uppercase tracking-tighter text-black">
                Adalet, <br /> <span className="text-accent italic font-normal lowercase">şeffaflıktır.</span>
              </h2>
              <p className="text-2xl text-black font-medium leading-relaxed mb-10 italic">
                 "Karşılaştığınız her hukuki zorlukta, süreci sizin için basitleştiren ve 
                 haklarınızı en zarif stratejilerle savunan bir yol arkadaşıyız."
              </p>
              <div className="w-24 h-[3px] bg-accent/30 mb-10" />
              <Link href="/hakkimizda" className="text-[12px] font-black uppercase tracking-[0.4em] text-accent hover:translate-x-4 transition-transform inline-block">
                HİKAYEMİZ —
              </Link>
           </motion.div>
        </div>
      </section>

      {/* Grid: All 6 Services */}
      <section className="py-40 px-8 bg-[#F9F8F3]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-24 flex flex-col md:flex-row justify-between items-end gap-10 border-b border-accent/10 pb-16">
            <h2 className="text-5xl md:text-8xl font-serif font-bold tracking-tighter uppercase leading-none text-black">Uzmanlık <span className="text-accent italic font-normal">Sahalarımız.</span></h2>
            <p className="max-w-xs text-xs font-black uppercase tracking-[0.2em] text-black/60 leading-loose">
              Aile, Ticaret, Ceza, İcra, İdare ve Vergi hukukunda derinleşen sarsılmaz bir butik tecrübe.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-12 mt-20">
            {allServices.map((s, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -15 }}
                className="group p-1 bg-white soft-shadow overflow-hidden rounded-[40px] border border-accent/5 hover:border-accent/20 transition-all shadow-xl"
              >
                <Link href={`/hizmetler/${s.id}`}>
                  <div className="relative h-64 w-full overflow-hidden rounded-[36px]">
                    <Image src={s.img} alt={s.label} fill className="object-cover grayscale-[0.3] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" />
                    <div className="absolute inset-0 bg-black/10" />
                  </div>
                  <div className="p-10">
                    <s.icon className="text-accent mb-6" size={28} strokeWidth={1.5} />
                    <h4 className="text-2xl font-serif font-bold mb-4 uppercase tracking-tighter text-black">{s.label}</h4>
                    <p className="text-sm text-black font-medium leading-relaxed">Modern hukukun gerektirdiği tüm hassasiyetle yanınızdayız. Detaylı bilgi için tıklayın.</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA: Light Minimalist */}
      <section className="py-60 text-center px-8 relative overflow-hidden bg-[#EBE9E0]/50 border-t border-accent/10">
        <div className="max-w-4xl mx-auto relative z-10">
          <h2 className="text-6xl md:text-9xl font-serif font-bold tracking-tighter text-black uppercase mb-16 leading-[0.8]">
            Adalete <br /> <span className="italic font-normal text-accent">Yer Açın.</span>
          </h2>
          <Link href="/iletisim" className="group text-2xl md:text-5xl font-serif font-bold italic text-black hover:text-accent transition-all duration-500 inline-flex items-center gap-8">
             Bir Başlangıç Yapın <ArrowRight size={40} className="group-hover:translate-x-8 transition-transform" />
          </Link>
        </div>
        
        {/* Subtle Background Blobs */}
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/2 right-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      </section>
    </div>
  );
}

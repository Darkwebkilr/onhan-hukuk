'use client';

import { motion } from 'framer-motion';
import { 
  Scale, 
  Briefcase, 
  Gavel, 
  FileText, 
  Landmark, 
  Receipt,
  ArrowRight
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const services = [
  {
    slug: 'aile-hukuku',
    title: "Aile Hukuku",
    description: "Boşanma, velayet, nafaka ve mal paylaşımı süreçlerinde profesyonel destek.",
    icon: Scale,
    image: "/aile-opt.webp"
  },
  {
    slug: 'ticaret-hukuku',
    title: "Ticaret Hukuku",
    description: "Şirket kuruluşu, ticari sözleşmeler ve kurumsal danışmanlık hizmetleri.",
    icon: Briefcase,
    image: "/ticaret-opt.webp"
  },
  {
    slug: 'ceza-hukuku',
    title: "Ceza Hukuku",
    description: "Savunma hakkının en etkin ve profesyonel temsili.",
    icon: Gavel,
    image: "/hukuk1-opt.webp"
  },
  {
    slug: 'icra-ve-iflas-hukuku',
    title: "İcra ve İflas Hukuku",
    description: "Alacak tahsili ve borç yapılandırma danışmanlığı.",
    icon: FileText,
    image: "/icra-opt.webp"
  },
  {
    slug: 'idare-hukuku',
    title: "İdare Hukuku",
    description: "İdari işlemler ve idari yaptırımlara karşı iptal davaları.",
    icon: Landmark,
    image: "/hukuk1-opt.webp"
  },
  {
    slug: 'vergi-hukuku',
    title: "Vergi Hukuku",
    description: "Vergi uyuşmazlıkları ve vergi cezaları ile ilgili hukuki süreçler.",
    icon: Receipt,
    image: "/vergi-opt.webp"
  }
];

export default function Hizmetler() {
  return (
    <div className="pt-32 light-mesh">
      {/* Services Header */}
      <section className="px-10 py-32 bg-[#EBE9E0]/50 border-b border-accent/10">
        <div className="max-w-7xl mx-auto text-center md:text-left">
          <motion.h1 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-6xl md:text-[120px] font-serif font-light tracking-tighter uppercase leading-[0.8] text-black"
          >
            HUKUKİ <br />
            <span className="text-accent italic lowercase">alanlarımız.</span>
          </motion.h1>
          <p className="mt-16 max-w-2xl text-2xl text-black font-light leading-relaxed">
            Hukukun her alanında derinleşmiş bir butik tecrübe. Uzman kadromuzla yanınızdayız.
          </p>
        </div>
      </section>

      {/* Services Gallery */}
      <section className="px-10 py-40 max-w-7xl mx-auto grid md:grid-cols-2 gap-20">
        {services.map((service, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group"
          >
            <Link href={`/hizmetler/${service.slug}`}>
              <div className="relative h-[550px] w-full overflow-hidden rounded-[80px] rounded-bl-none shadow-2xl mb-12">
                <Image 
                  src={service.image} 
                  alt={service.title} 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-[4s] grayscale-[0.3] contrast-[1.1]" 
                />
                {/* Fixed Overlay for better readability */}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-accent/10 transition-all duration-700" />
              </div>
              <div className="px-4">
                <service.icon className="text-accent mb-8" size={32} strokeWidth={1.5} />
                <h3 className="text-4xl font-serif font-medium uppercase tracking-tighter text-black mb-6 italic">
                  {service.title}
                </h3>
                <p className="text-xl text-black/80 font-light leading-relaxed max-w-sm mb-10">
                  {service.description}
                </p>
                <div className="flex items-center gap-6 text-[11px] font-black uppercase tracking-widest text-accent border-b border-accent/20 w-fit pb-3 group-hover:gap-10 transition-all">
                  DETAYLI İNCELE <ArrowRight size={18} />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </section>
    </div>
  );
}

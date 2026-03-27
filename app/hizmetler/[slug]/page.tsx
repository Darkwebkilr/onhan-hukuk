'use client';

import { motion } from 'framer-motion';
import { 
  Scale, 
  Briefcase, 
  Gavel, 
  FileText, 
  Landmark, 
  Receipt,
  ChevronLeft
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import React from 'react';

const servicesData = {
  'aile-hukuku': {
    title: "Aile Hukuku",
    description: "Boşanma, velayet, nafaka ve mal paylaşımı süreçlerinde profesyonel destek. Hassas aile meselelerinde stratejik ve insani bir yaklaşım sergiliyoruz.",
    icon: Scale,
    image: "/aile-opt.webp",
    details: [
      "Anlaşmalı ve çekişmeli boşanma davaları",
      "Velayet ve kişisel ilişki tesisi",
      "Nafaka ve tazminat talepleri",
      "Mal rejimi tasfiyesi",
      "Ailenin korunması ve kadına şiddet vakaları"
    ]
  },
  'ticaret-hukuku': {
    title: "Ticaret Hukuku",
    description: "Şirket kuruluşu, ticari sözleşmeler ve kurumsal danışmanlık hizmetleri. Global standartlarda kurumsal hukuk danışmanlığı ile işinizi güvenceye alıyoruz.",
    icon: Briefcase,
    image: "/ticaret-opt.webp",
    details: [
      "Şirketler hukuku ve kurumsal yönetim",
      "Ticari sözleşmelerin hazırlanması ve denetimi",
      "Birleşme ve devralmalar",
      "Kıymetli evrak hukuku (Çek, Senet)",
      "Haksız rekabet davaları"
    ]
  },
  'ceza-hukuku': {
    title: "Ceza Hukuku",
    description: "Savunma hakkının en etkin ve profesyonel temsili. Soruşturma ve kovuşturma aşamalarında tavizsiz bir hukuki koruma sağlıyoruz.",
    icon: Gavel,
    image: "/hukuk1-opt.webp",
    details: [
      "Ağır ceza ve asliye ceza davaları",
      "Soruşturma aşamasında hukuki yardım",
      "İfade ve sorgu süreçleri",
      "İstinaf ve Yargıtay başvuru süreçleri",
      "Ekonomik ve bilişim suçları"
    ]
  },
  'icra-ve-iflas-hukuku': {
    title: "İcra ve İflas Hukuku",
    description: "Alacak tahsili ve borç yapılandırma danışmanlığı. Kesin ve hızlı sonuç odaklı alacak takibi süreçlerini yönetiyoruz.",
    icon: FileText,
    image: "/icra-opt.webp",
    details: [
      "İlamsız ve ilamlı icra takipleri",
      "Çek ve senede dayalı alacak takibi",
      "İhtiyati haciz kararları",
      "İflas ve konkordato süreçleri",
      "İcra hukuk ve ceza mahkemelerindeki davalar"
    ]
  },
  'idare-hukuku': {
    title: "İdare Hukuku",
    description: "İdari işlemler ve idari yaptırımlara karşı iptal davaları. Devlet kurumları ile olan uyuşmazlıklarda tam hukuki koruma sağlıyoruz.",
    icon: Landmark,
    image: "/hukuk1-opt.webp",
    details: [
      "İdari işlemlerin iptali davaları",
      "Tam yargı (tazminat) davaları",
      "İmar hukukundan kaynaklı davalar",
      "Disiplin cezalarına karşı itirazlar",
      "Kamulaştırma davaları"
    ]
  },
  'vergi-hukuku': {
    title: "Vergi Hukuku",
    description: "Vergi uyuşmazlıkları ve danışmanlık hizmetleri. Finansal süreçlerinizde hukuki güvenlik ve denetim sağlıyoruz.",
    icon: Receipt,
    image: "/vergi-opt.webp",
    details: [
      "Vergi cezalarının iptali davaları",
      "Vergi ziyaı ve usulsüzlük cezaları",
      "Vergi inceleme süreçlerinde danışmanlık",
      "Gümrük vergisi uyuşmazlıkları",
      "Vergi yapılandırma süreçleri"
    ]
  }
};

export default function ServiceDetail() {
  const params = useParams();
  const slug = params?.slug as string;
  const service = servicesData[slug as keyof typeof servicesData];

  if (!service) {
    return (
      <div className="pt-40 text-center min-h-screen light-mesh">
        <h2 className="text-3xl font-serif text-black font-bold">Hizmet bulunamadı.</h2>
        <Link href="/hizmetler" className="text-accent mt-6 font-black uppercase tracking-widest text-xs inline-block border-b-2 border-accent pb-2">Hizmetlere Dön</Link>
      </div>
    );
  }

  const Icon = service.icon;

  return (
    <div className="pt-32 light-mesh min-h-screen">
      <div className="max-w-7xl mx-auto px-10 py-20">
        <Link href="/hizmetler" className="flex items-center gap-4 text-accent font-black text-[12px] uppercase tracking-widest mb-20 hover:-translate-x-3 transition-transform w-fit border-b border-accent/20 pb-2">
          <ChevronLeft size={18} /> Tüm Hizmetler
        </Link>

        <div className="grid md:grid-cols-12 gap-24 items-start">
          <div className="md:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Icon className="text-accent mb-12" size={56} strokeWidth={1.5} />
              <h1 className="text-6xl md:text-9xl font-serif font-medium tracking-tighter uppercase mb-16 text-black leading-tight">
                {service.title}
              </h1>
              <p className="text-2xl text-black font-medium leading-relaxed mb-20 italic border-l-4 border-accent pl-12 bg-white/30 p-8 rounded-r-3xl">
                {service.description}
              </p>
              
              <div className="space-y-16">
                <h3 className="text-xl font-black uppercase tracking-[0.4em] text-accent border-b border-accent/10 pb-4 w-fit">Detaylı Uzmanlık</h3>
                <div className="grid gap-8">
                  {service.details.map((detail, idx) => (
                    <div key={idx} className="flex items-center gap-8 group bg-white/20 p-6 rounded-2xl hover:bg-white/50 transition-colors">
                      <div className="w-3 h-3 bg-accent rounded-full group-hover:scale-150 transition-transform shadow-lg shadow-accent/20" />
                      <span className="text-2xl text-black font-medium tracking-tight">{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          <div className="md:col-span-5 sticky top-40">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative h-[650px] w-full rounded-[120px] rounded-tr-none overflow-hidden shadow-2xl border-4 border-white"
            >
              <Image 
                src={service.image} 
                alt={service.title} 
                fill 
                className="object-cover contrast-[1.05]" 
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-black/5" />
            </motion.div>
            
            <div className="mt-20 bg-[#EBE9E0] p-16 shadow-2xl rounded-[60px] border border-white/50">
              <h4 className="text-2xl font-serif italic mb-8 text-black font-bold uppercase tracking-tight">Hukuki Destek Hattı</h4>
              <p className="text-lg text-black font-medium mb-10 leading-relaxed">
                {service.title} ile ilgili uyuşmazlıklarınızda 15 yıllık tecrübemizle sarsılmaz bir hukuki koruma sağlıyoruz.
              </p>
              <Link href="/iletisim" className="block text-center py-7 bg-black text-white font-black text-[12px] uppercase tracking-widest transition-all hover:bg-accent shadow-2xl shadow-black/20 transform hover:-translate-y-1">
                BİZİMLE KONUŞUN
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

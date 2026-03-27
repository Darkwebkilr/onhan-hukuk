import Link from 'next/link';

export default function Footer() {
  const practiceAreas = [
    { name: "Aile Hukuku", href: "/hizmetler/aile-hukuku" },
    { name: "Ticaret Hukuku", href: "/hizmetler/ticaret-hukuku" },
    { name: "Ceza Hukuku", href: "/hizmetler/ceza-hukuku" },
    { name: "İcra ve İflas Hukuku", href: "/hizmetler/icra-ve-iflas-hukuku" },
    { name: "İdare Hukuku", href: "/hizmetler/idare-hukuku" },
    { name: "Vergi Hukuku", href: "/hizmetler/vergi-hukuku" },
  ];

  return (
    <footer className="py-24 px-10 bg-[#EBE9E0] border-t border-accent/20 relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[250px] font-serif font-black text-black/[0.02] pointer-events-none select-none uppercase tracking-tighter">
        ONHAN
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-12 gap-16 md:gap-24">
          
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link href="/">
              <div className="text-4xl font-serif tracking-widest text-black mb-10 group cursor-pointer">
                ONHAN<span className="text-accent italic font-medium ml-1 group-hover:ml-4 transition-all">HUKUK</span>
              </div>
            </Link>
            <p className="max-w-md text-black font-medium leading-relaxed text-lg italic border-l-2 border-accent/30 pl-8 mb-12">
              "15 yıllık sarsılmaz tecrübeyle adaletin izinde, İzmir'den dünyaya uzanan profesyonel bir duruş."
            </p>
            <div className="flex gap-6">
              <a href="tel:+905308273094" className="px-8 py-4 bg-black text-white font-black text-[11px] uppercase tracking-widest hover:bg-accent transition-all shadow-xl shadow-black/10">
                0 530 827 30 94
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3">
            <h4 className="text-[11px] font-black uppercase tracking-[0.4em] text-accent mb-10 border-b border-accent/10 pb-4 w-fit">Kurumsal</h4>
            <div className="flex flex-col gap-6">
              {[
                { name: 'Ana Sayfa', href: '/' },
                { name: 'Hakkımızda', href: '/hakkimizda' },
                { name: 'Hizmetlerimiz', href: '/hizmetler' },
                { name: 'İletişim', href: '/iletisim' },
              ].map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href} 
                  className="text-sm font-bold uppercase tracking-widest text-black/70 hover:text-accent hover:translate-x-2 transition-all flex items-center gap-3"
                >
                  <span className="w-1.5 h-1.5 bg-accent/30 rounded-full" />
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Practice Areas Column */}
          <div className="md:col-span-4">
            <h4 className="text-[11px] font-black uppercase tracking-[0.4em] text-accent mb-10 border-b border-accent/10 pb-4 w-fit">Uzmanlık Alanları</h4>
            <div className="grid grid-cols-1 gap-5">
              {practiceAreas.map((area) => (
                <Link 
                  key={area.name} 
                  href={area.href} 
                  className="text-sm font-bold uppercase tracking-widest text-black/70 hover:text-accent hover:translate-x-2 transition-all flex items-center gap-3"
                >
                  <span className="w-1.5 h-1.5 bg-accent/30 rounded-full" />
                  {area.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-24 pt-12 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-[10px] font-black uppercase tracking-[0.3em] text-black/40">
            © 2026 Onhan Hukuk & Danışmanlık. İzmir, Bayraklı.
          </div>
          <div className="flex flex-wrap justify-center gap-10">
            {[
              { name: 'Gizlilik Politikası', href: '#' },
              { name: 'KVKK Metni', href: '#' },
              { name: 'Çerez Politikası', href: '#' },
            ].map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-[10px] font-black uppercase tracking-[0.3em] text-black/40 hover:text-accent transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

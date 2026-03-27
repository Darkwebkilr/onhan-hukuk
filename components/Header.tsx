'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Ana Sayfa', href: '/' },
    { name: 'Hakkımızda', href: '/hakkimizda' },
    { name: 'Hizmetler', href: '/hizmetler' },
    { name: 'İletişim', href: '/iletisim' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-[100] transition-all duration-700 ${
      isScrolled ? 'bg-background/95 backdrop-blur-md border-b border-accent/20 py-4 shadow-sm' : 'bg-transparent py-10'
    }`}>
      <div className="max-w-7xl mx-auto px-10 flex items-center justify-between">
        <Link href="/">
          <motion.div 
            className="text-2xl font-serif tracking-[0.1em] text-black font-bold"
          >
            ONHAN<span className="text-accent italic font-medium ml-1">HUKUK</span>
          </motion.div>
        </Link>

        {/* Editorial Navigation */}
        <div className="hidden md:flex items-center gap-14">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className={`text-[11px] font-black uppercase tracking-[0.3em] transition-all duration-300 relative group ${
                pathname === link.href ? 'text-accent' : 'text-black'
              }`}
            >
              {link.name}
              <span className={`absolute -bottom-1 left-0 h-[2px] bg-accent transition-all duration-300 ${
                pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />
            </Link>
          ))}
          <a 
            href="tel:+905308273094"
            className="px-8 py-3 bg-black text-white font-black text-[10px] uppercase tracking-[0.2em] transition-all duration-500 hover:bg-accent hover:shadow-lg"
          >
            BİZE ULAŞIN
          </a>
        </div>

        {/* Toggle */}
        <button className="md:hidden text-black" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} strokeWidth={2.5} /> : <Menu size={24} strokeWidth={2.5} />}
        </button>
      </div>

      {/* Mobile */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-0 left-0 w-full bg-background border-b border-accent/20 flex flex-col p-12 shadow-2xl z-[110]"
          >
            <div className="flex justify-between items-center mb-16">
              <div className="text-xl font-serif tracking-widest text-black font-bold uppercase">ONHAN</div>
              <button onClick={() => setIsMenuOpen(false)}>
                <X size={24} className="text-black" />
              </button>
            </div>
            <div className="flex flex-col gap-10">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-4xl font-serif font-bold ${
                    pathname === link.href ? 'text-accent' : 'text-black'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

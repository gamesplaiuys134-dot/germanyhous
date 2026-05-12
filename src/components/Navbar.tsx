
'use client';

import {useState, useEffect} from 'react';
import {useLanguage} from '@/context/LanguageContext';
import {LanguageSwitcher} from './LanguageSwitcher';
import {Menu, X, Phone} from 'lucide-react';
import {cn} from '@/lib/utils';
import Link from 'next/link';
import {usePathname} from 'next/navigation';

export function Navbar() {
  const {t, dir} = useLanguage();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    {href: '/', label: t('nav_home')},
    {href: '/formations', label: t('nav_formations')},
    {href: '/about', label: t('nav_about')},
    {href: '/contact', label: t('nav_contact')},
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-[100] transition-all duration-500 flex justify-center",
      isScrolled ? "py-2" : "py-6"
    )}>
      <div className={cn(
        "w-full max-w-7xl mx-4 flex items-center justify-between px-6 py-3 rounded-2xl transition-all duration-500",
        isScrolled 
          ? "bg-primary/95 backdrop-blur-md shadow-2xl border border-white/10" 
          : "bg-white/5 backdrop-blur-sm border border-white/10"
      )}>
        <Link href="/" className="flex items-center gap-3 group cursor-pointer">
          <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center font-black text-primary text-xl group-hover:rotate-12 transition-transform shadow-lg shadow-secondary/20">GHA</div>
          <span className="hidden lg:inline font-headline font-bold text-white text-xl tracking-tight">Germany House Akademy</span>
        </Link>

        {/* Desktop Links */}
        <div className={cn("hidden md:flex items-center gap-8", dir === 'rtl' ? 'flex-row-reverse' : 'flex-row')}>
          {navLinks.map(link => (
            <Link 
              key={link.href} 
              href={link.href} 
              className={cn(
                "text-sm font-bold transition-colors uppercase tracking-widest",
                pathname === link.href ? "text-secondary" : "text-white/80 hover:text-secondary"
              )}
            >
              {link.label}
            </Link>
          ))}
          <div className="h-6 w-px bg-white/10 mx-2" />
          <LanguageSwitcher />
          <a href="tel:0536503004" className="bg-secondary text-primary p-2 rounded-lg hover:scale-105 transition-transform">
            <Phone size={20} />
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <LanguageSwitcher />
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white p-2 hover:bg-white/10 rounded-lg transition-colors border border-white/10"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={cn(
        "fixed inset-0 bg-primary z-[110] flex flex-col items-center justify-center gap-8 transition-all duration-500 md:hidden",
        mobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full pointer-events-none"
      )}>
        <button 
          onClick={() => setMobileMenuOpen(false)}
          className="absolute top-8 right-8 text-white p-3 hover:bg-white/10 rounded-full border border-white/10"
        >
          <X size={32} />
        </button>
        {navLinks.map(link => (
          <Link 
            key={link.href} 
            href={link.href} 
            onClick={() => setMobileMenuOpen(false)}
            className={cn(
              "text-3xl font-headline font-bold transition-colors",
              pathname === link.href ? "text-secondary" : "text-white hover:text-secondary"
            )}
          >
            {link.label}
          </Link>
        ))}
        <div className="mt-12 flex flex-col items-center gap-4">
          <a href="tel:0536503004" className="flex items-center gap-4 text-white text-xl font-bold">
            <Phone className="text-secondary" /> 05.36.50.30.04
          </a>
        </div>
      </div>
    </nav>
  );
}

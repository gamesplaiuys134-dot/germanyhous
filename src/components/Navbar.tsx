
'use client';

import {useState, useEffect} from 'react';
import {useLanguage} from '@/context/LanguageContext';
import {LanguageSwitcher} from './LanguageSwitcher';
import {Menu, X} from 'lucide-react';
import {cn} from '@/lib/utils';

export function Navbar() {
  const {t} = useLanguage();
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
    {href: '#accueil', label: t('nav_home')},
    {href: '#formations', label: t('nav_formations')},
    {href: '#about', label: t('nav_about')},
    {href: '#contact', label: t('nav_contact')},
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 flex justify-center",
      isScrolled ? "py-2" : "py-6"
    )}>
      <div className={cn(
        "w-full max-w-7xl mx-4 flex items-center justify-between px-6 py-3 rounded-2xl transition-all duration-500",
        isScrolled 
          ? "bg-primary/90 backdrop-blur-md shadow-lg border border-white/10" 
          : "bg-transparent"
      )}>
        <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
          <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center font-bold text-primary group-hover:rotate-12 transition-transform">GHA</div>
          <span className="hidden sm:inline font-headline font-bold text-white text-lg tracking-tight">Germany House Akademy</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <a 
              key={link.href} 
              href={link.href} 
              className="text-sm font-medium text-white/80 hover:text-secondary transition-colors"
            >
              {link.label}
            </a>
          ))}
          <LanguageSwitcher />
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <LanguageSwitcher />
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={cn(
        "fixed inset-0 bg-primary/95 backdrop-blur-xl z-[60] flex flex-col items-center justify-center gap-8 transition-all duration-500 md:hidden",
        mobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full pointer-events-none"
      )}>
        <button 
          onClick={() => setMobileMenuOpen(false)}
          className="absolute top-8 right-8 text-white p-2 hover:bg-white/10 rounded-full"
        >
          <X size={32} />
        </button>
        {navLinks.map(link => (
          <a 
            key={link.href} 
            href={link.href} 
            onClick={() => setMobileMenuOpen(false)}
            className="text-2xl font-headline font-bold text-white hover:text-secondary transition-colors"
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}

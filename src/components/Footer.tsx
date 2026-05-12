
'use client';

import {useLanguage} from '@/context/LanguageContext';
import Link from 'next/link';

export function Footer() {
  const {t} = useLanguage();

  return (
    <footer className="bg-primary text-white pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center font-black text-primary text-xl">GHA</div>
              <h3 className="text-2xl font-headline font-bold">Germany House Akademy</h3>
            </div>
            <p className="text-white/50 max-w-sm leading-relaxed">
              {t('footer_tagline')} {t('about_text').substring(0, 80)}...
            </p>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-secondary font-bold uppercase tracking-widest text-sm">Navigation</h4>
            <ul className="space-y-4">
              <li><Link href="/" className="text-white/60 hover:text-white transition-colors">{t('nav_home')}</Link></li>
              <li><Link href="/formations" className="text-white/60 hover:text-white transition-colors">{t('nav_formations')}</Link></li>
              <li><Link href="/about" className="text-white/60 hover:text-white transition-colors">{t('nav_about')}</Link></li>
              <li><Link href="/contact" className="text-white/60 hover:text-white transition-colors">{t('nav_contact')}</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-secondary font-bold uppercase tracking-widest text-sm">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Mentions Légales</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Politique de Confidentialité</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-white/30">
          <p>{t('footer_rights')}</p>
          <div className="flex items-center gap-2">
            <span>Oujda, Maroc</span>
            <span className="text-base">🇲🇦</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

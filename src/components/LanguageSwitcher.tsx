
'use client';

import {useLanguage} from '@/context/LanguageContext';
import {cn} from '@/lib/utils';

export function LanguageSwitcher() {
  const {language, setLanguage} = useLanguage();

  const langs = [
    {code: 'ar', label: 'AR'},
    {code: 'fr', label: 'FR'},
    {code: 'en', label: 'EN'},
  ];

  return (
    <div className="flex items-center gap-1 bg-white/10 backdrop-blur-sm rounded-full p-1 border border-white/20">
      {langs.map((l) => (
        <button
          key={l.code}
          onClick={() => setLanguage(l.code as any)}
          className={cn(
            "px-3 py-1 rounded-full text-xs font-bold transition-all duration-300",
            language === l.code 
              ? "bg-secondary text-primary shadow-sm" 
              : "text-white hover:text-secondary"
          )}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}

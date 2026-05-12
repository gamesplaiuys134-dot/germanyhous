
'use client';

import {useEffect, useState, useRef} from 'react';
import {useLanguage} from '@/context/LanguageContext';
import {Button} from '@/components/ui/button';
import {ChevronDown} from 'lucide-react';

function Counter({end, label}: {end: number; label: string}) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let start = 0;
          const duration = 2000;
          const startTime = performance.now();

          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            setCount(Math.floor(progress * end));
            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };
          requestAnimationFrame(animate);
          observer.disconnect();
        }
      },
      {threshold: 0.1}
    );

    if (elementRef.current) observer.observe(elementRef.current);
    return () => observer.disconnect();
  }, [end]);

  return (
    <div ref={elementRef} className="text-center">
      <div className="text-4xl md:text-5xl font-bold text-secondary mb-1">
        {count}+
      </div>
      <div className="text-white/60 text-sm font-medium uppercase tracking-widest">{label}</div>
    </div>
  );
}

export function Hero() {
  const {t} = useLanguage();
  const [activeSubtitle, setActiveSubtitle] = useState(0);
  const subtitles = [
    t('hero_subtitle'),
    translations['ar'].hero_subtitle,
    translations['en'].hero_subtitle
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSubtitle((prev) => (prev + 1) % subtitles.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [subtitles.length]);

  return (
    <section id="accueil" className="relative min-h-screen bg-primary flex flex-col items-center justify-center overflow-hidden diagonal-pattern">
      {/* Decorative diagonal lines */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-secondary/5 to-transparent skew-x-12 transform origin-top" />
      <div className="absolute bottom-0 left-0 w-1/3 h-full bg-gradient-to-r from-accent/5 to-transparent -skew-x-12 transform origin-bottom" />

      <div className="relative z-10 container mx-auto px-6 text-center space-y-8 animate-fade-in-up">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full text-secondary text-sm font-bold tracking-wide shadow-xl">
          {t('hero_badge')}
        </div>
        
        <h1 className="text-5xl md:text-8xl font-headline font-bold text-white tracking-tight leading-tight">
          Germany House <span className="text-secondary block md:inline">Akademy</span>
        </h1>

        <div className="h-10 flex items-center justify-center">
          {subtitles.map((sub, i) => (
            <p
              key={i}
              className={`absolute transition-all duration-1000 text-xl md:text-2xl text-white/70 italic ${
                activeSubtitle === i ? 'opacity-100 transform-none' : 'opacity-0 translate-y-4'
              }`}
            >
              {sub}
            </p>
          ))}
        </div>

        <div className="pt-8">
          <Button 
            size="lg" 
            className="bg-accent hover:bg-accent/90 text-white px-10 py-7 rounded-full text-lg font-bold shadow-2xl shadow-accent/20 transition-all hover:scale-105 active:scale-95"
            onClick={() => document.getElementById('formations')?.scrollIntoView({behavior: 'smooth'})}
          >
            {t('hero_cta')}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-20">
          <Counter end={8} label={t('nav_formations')} />
          <Counter end={500} label={t('stats_graduates')} />
          <Counter end={10} label={t('stats_experience')} />
        </div>
      </div>

      <div className="absolute bottom-10 animate-bounce text-white/30 cursor-pointer" onClick={() => document.getElementById('formations')?.scrollIntoView({behavior: 'smooth'})}>
        <ChevronDown size={32} />
      </div>
    </section>
  );
}

import {translations} from '@/app/translations';

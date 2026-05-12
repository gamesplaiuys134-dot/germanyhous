
'use client';

import {useEffect, useState, useRef} from 'react';
import {useLanguage} from '@/context/LanguageContext';
import {Button} from '@/components/ui/button';
import {ChevronDown} from 'lucide-react';
import {translations} from '@/app/translations';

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
    <div ref={elementRef} className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10">
      <div className="text-4xl md:text-5xl font-bold text-secondary mb-1">
        {count}+
      </div>
      <div className="text-white/60 text-xs font-bold uppercase tracking-widest">{label}</div>
    </div>
  );
}

export function Hero() {
  const {t, dir} = useLanguage();
  const [activeSubtitle, setActiveSubtitle] = useState(0);
  const subtitles = [
    t('hero_subtitle'),
    translations['ar'].hero_subtitle,
    translations['fr'].hero_subtitle
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSubtitle((prev) => (prev + 1) % subtitles.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [subtitles.length]);

  return (
    <section id="accueil" className="relative min-h-screen bg-primary flex flex-col items-center justify-center overflow-hidden diagonal-pattern">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary to-primary pointer-events-none" />
      
      <div className="relative z-10 container mx-auto px-6 text-center space-y-12 animate-fade-in-up">
        <div className="inline-flex items-center gap-2 bg-secondary/20 backdrop-blur-md border border-secondary/30 px-6 py-2 rounded-full text-secondary text-sm font-black tracking-wide shadow-2xl">
          {t('hero_badge')}
        </div>
        
        <div className="space-y-6">
          <h1 className="text-6xl md:text-9xl font-headline font-bold text-white tracking-tighter leading-[0.9]">
            Germany House <span className="text-secondary block">Akademy</span>
          </h1>

          <div className="h-12 flex items-center justify-center overflow-hidden">
            {subtitles.map((sub, i) => (
              <p
                key={i}
                className={`absolute transition-all duration-1000 text-xl md:text-3xl text-white/70 italic font-medium ${
                  activeSubtitle === i ? 'opacity-100 transform-none translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                {sub}
              </p>
            ))}
          </div>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button 
            size="lg" 
            className="bg-accent hover:bg-accent/90 text-white px-12 py-8 rounded-full text-xl font-black shadow-[0_0_40px_rgba(229,48,46,0.4)] transition-all hover:scale-105 active:scale-95"
            onClick={() => document.getElementById('formations')?.scrollIntoView({behavior: 'smooth'})}
          >
            {t('hero_cta')}
          </Button>
          <Button 
            variant="outline"
            size="lg" 
            className="border-white/20 text-white hover:bg-white/10 px-12 py-8 rounded-full text-xl font-bold backdrop-blur-sm"
            onClick={() => document.getElementById('about')?.scrollIntoView({behavior: 'smooth'})}
          >
            {t('nav_about')}
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 max-w-4xl mx-auto pt-16">
          <Counter end={8} label={t('nav_formations')} />
          <Counter end={500} label={t('stats_graduates')} />
          <div className="hidden md:block">
            <Counter end={10} label={t('stats_experience')} />
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 animate-bounce text-white/30 cursor-pointer hidden md:block" onClick={() => document.getElementById('formations')?.scrollIntoView({behavior: 'smooth'})}>
        <ChevronDown size={40} />
      </div>
    </section>
  );
}

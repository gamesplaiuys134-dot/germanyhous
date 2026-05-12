
'use client';

import {useEffect, useState, useRef} from 'react';
import {useLanguage} from '@/context/LanguageContext';
import {Button} from '@/components/ui/button';
import {translations} from '@/app/translations';
import Link from 'next/link';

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
  const {t} = useLanguage();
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
    <section id="accueil" className="relative min-h-screen bg-primary flex flex-col items-center pt-48 pb-20 md:pt-64 overflow-hidden diagonal-pattern">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary to-primary pointer-events-none" />
      
      <div className="relative z-10 container mx-auto px-6 text-center space-y-12 animate-fade-in-up">
        <div className="space-y-8">
          <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-headline font-bold text-white tracking-tighter leading-[1] md:leading-[0.9]">
            Germany House <span className="text-secondary block">Akademy</span>
          </h1>

          <div className="h-16 flex items-center justify-center overflow-hidden">
            {subtitles.map((sub, i) => (
              <p
                key={i}
                className={`absolute transition-all duration-1000 text-lg sm:text-xl md:text-3xl text-white/70 italic font-medium px-4 ${
                  activeSubtitle === i ? 'opacity-100 transform-none translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                {sub}
              </p>
            ))}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button 
            asChild
            size="lg" 
            className="bg-accent hover:bg-accent/90 text-white px-10 py-7 md:px-12 md:py-8 rounded-full text-lg md:text-xl font-black shadow-[0_0_40px_rgba(229,48,46,0.4)] transition-all hover:scale-105 active:scale-95 cursor-pointer border-none"
          >
            <Link href="/formations">
              {t('hero_cta')}
            </Link>
          </Button>
          <Button 
            asChild
            variant="outline"
            size="lg" 
            className="border-accent text-accent hover:bg-accent/10 px-10 py-7 md:px-12 md:py-8 rounded-full text-lg md:text-xl font-bold backdrop-blur-sm cursor-pointer transition-all"
          >
            <Link href="/about">
              {t('nav_about')}
            </Link>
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
    </section>
  );
}

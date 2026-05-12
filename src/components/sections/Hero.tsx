
'use client';

import {useEffect, useState, useRef} from 'react';
import {useLanguage} from '@/context/LanguageContext';
import {Button} from '@/components/ui/button';
import {translations} from '@/app/translations';
import Link from 'next/link';
import Image from 'next/image';
import {PlaceHolderImages} from '@/lib/placeholder-images';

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
    <div ref={elementRef} className="text-center p-3 md:p-6 bg-white/5 backdrop-blur-sm rounded-2xl md:rounded-3xl border border-white/10 transition-all hover:bg-white/10">
      <div className="text-2xl md:text-4xl font-bold text-secondary mb-1">
        {count}+
      </div>
      <div className="text-white/60 text-[8px] md:text-xs font-bold uppercase tracking-widest leading-tight">{label}</div>
    </div>
  );
}

export function Hero() {
  const {t, dir} = useLanguage();
  const [activeSubtitle, setActiveSubtitle] = useState(0);
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-main-visual');
  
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
    <section id="accueil" className="relative min-h-screen bg-primary flex flex-col items-center pt-32 pb-12 md:pt-40 lg:pt-48 overflow-hidden diagonal-pattern">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary to-primary pointer-events-none" />
      
      <div className="relative z-10 container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Side: Content */}
          <div className={`space-y-8 animate-in fade-in slide-in-from-left-20 duration-1000 ${dir === 'rtl' ? 'lg:text-right' : 'lg:text-left'} text-center`}>
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-headline font-bold text-white tracking-tighter leading-tight drop-shadow-2xl">
                Germany House <span className="text-secondary block">Akademy</span>
              </h1>

              <div className={`h-16 flex items-center ${dir === 'rtl' ? 'lg:justify-start justify-center' : 'lg:justify-start justify-center'} overflow-hidden relative`}>
                {subtitles.map((sub, i) => (
                  <p
                    key={i}
                    className={`absolute w-full transition-all duration-1000 text-sm sm:text-lg md:text-xl text-white/70 italic font-medium px-4 md:px-0 ${
                      activeSubtitle === i ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
                  >
                    {sub}
                  </p>
                ))}
              </div>
            </div>

            <div className={`flex flex-col sm:flex-row items-center ${dir === 'rtl' ? 'lg:justify-start justify-center' : 'lg:justify-start justify-center'} gap-4 pt-4`}>
              <Button 
                asChild
                size="lg" 
                className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-white px-8 py-6 rounded-full text-base md:text-lg font-black shadow-[0_0_40px_rgba(229,48,46,0.4)] transition-all hover:scale-105 active:scale-95 cursor-pointer border-none"
              >
                <Link href="/formations">
                  {t('hero_cta')}
                </Link>
              </Button>
              <Button 
                asChild
                variant="outline"
                size="lg" 
                className="w-full sm:w-auto border-accent text-accent hover:bg-accent/10 px-8 py-6 rounded-full text-base md:text-lg font-bold backdrop-blur-sm cursor-pointer transition-all hover:scale-105"
              >
                <Link href="/about">
                  {t('nav_about')}
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-3 md:gap-4 pt-4 md:pt-8 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-500">
              <Counter end={8} label={t('nav_formations')} />
              <Counter end={500} label={t('stats_graduates')} />
              <Counter end={10} label={t('stats_experience')} />
            </div>
          </div>

          {/* Right Side / Mobile Bottom: Image */}
          <div className="relative animate-in fade-in zoom-in-95 slide-in-from-bottom-20 md:slide-in-from-right-20 duration-1000 delay-300">
            <div className="relative z-10 rounded-[2.5rem] md:rounded-[3rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-4 border-white/10 group max-w-lg mx-auto lg:max-w-none">
              {heroImage?.imageUrl && (
                <Image 
                  src={heroImage.imageUrl} 
                  alt="Germany House Akademy Visual" 
                  width={800} 
                  height={800}
                  priority
                  className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent pointer-events-none opacity-60" />
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-32 h-32 md:w-48 md:h-48 bg-secondary/30 rounded-full blur-3xl -z-10 animate-pulse" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 md:w-48 md:h-48 bg-accent/30 rounded-full blur-3xl -z-10 animate-pulse delay-700" />
            <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border border-white/5 rounded-[4rem] -rotate-6 -z-10" />
          </div>

        </div>
      </div>
    </section>
  );
}


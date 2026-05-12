'use client';

import {useLanguage} from '@/context/LanguageContext';
import {CheckCircle2} from 'lucide-react';
import Image from 'next/image';
import {PlaceHolderImages} from '@/lib/placeholder-images';

export function About() {
  const {t} = useLanguage();
  const aboutImage = PlaceHolderImages.find(img => img.id === 'about-visual');

  const values = [
    {icon: <CheckCircle2 className="text-secondary" />, label: t('value_certified')},
    {icon: <CheckCircle2 className="text-accent" />, label: t('value_international')},
    {icon: <CheckCircle2 className="text-secondary" />, label: t('value_expert')},
  ];

  return (
    <section id="about" className="py-32 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="flex-1 space-y-8 reveal-on-scroll">
            <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary leading-tight">
              {t('about_title')}
            </h2>
            <p className="text-lg text-primary/70 leading-relaxed">
              {t('about_text')}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {values.map((v, i) => (
                <div key={i} className="flex items-center gap-3 p-4 bg-white rounded-2xl shadow-sm border border-muted/50">
                  {v.icon}
                  <span className="font-bold text-primary">{v.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 relative reveal-on-scroll">
            <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700">
              {aboutImage?.imageUrl ? (
                <Image 
                  src={aboutImage.imageUrl} 
                  alt={aboutImage.description || 'About Us'} 
                  width={800} 
                  height={600} 
                  data-ai-hint={aboutImage.imageHint}
                  className="w-full h-auto"
                />
              ) : (
                <div className="w-full aspect-[4/3] bg-muted flex items-center justify-center rounded-[2rem]">
                  <span className="text-primary/20 font-bold">GHA</span>
                </div>
              )}
            </div>
            {/* Decorative background blocks */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-secondary/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border-2 border-secondary/20 rounded-[2rem] -rotate-3 -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
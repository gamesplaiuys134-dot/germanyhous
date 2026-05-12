
'use client';

import {useState, useEffect, useRef} from 'react';
import {useLanguage} from '@/context/LanguageContext';
import {Button} from '@/components/ui/button';
import {RegistrationModal} from '@/components/RegistrationModal';

const formationData = [
  {id: 1, icon: '👴', nameKey: 'course_elderly'},
  {id: 2, icon: '⚡', nameKey: 'course_auto'},
  {id: 3, icon: '🇩🇪', nameKey: 'course_german'},
  {id: 4, icon: '🏥', nameKey: 'course_medical'},
  {id: 5, icon: '🏋️', nameKey: 'course_sports'},
  {id: 6, icon: '👶', nameKey: 'course_preschool'},
  {id: 7, icon: '🔧', nameKey: 'course_mechanics'},
  {id: 8, icon: '🔍', nameKey: 'course_diagnostics'},
];

export function Formations() {
  const {t} = useLanguage();
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      {threshold: 0.1}
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal-on-scroll');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="formations" className="py-32 bg-white" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-20 reveal-on-scroll">
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary mb-4 relative inline-block">
            {t('formations_title')}
            <div className="absolute -bottom-2 left-0 w-2/3 h-1 bg-accent rounded-full" />
          </h2>
          <p className="text-primary/60 mt-6 max-w-2xl mx-auto">{t('formations_subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {formationData.map((course, index) => (
            <div 
              key={course.id}
              className="group bg-white border border-muted p-8 rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-t-4 border-t-transparent hover:border-t-secondary reveal-on-scroll"
              style={{transitionDelay: `${index * 100}ms`}}
            >
              <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform">{course.icon}</div>
              <h3 className="text-xl font-bold text-primary mb-4">{t(course.nameKey as any)}</h3>
              <p className="text-primary/50 text-sm mb-8 line-clamp-2">Programme certifié de haute qualité conçu pour votre insertion professionnelle immédiate.</p>
              <Button 
                className="w-full bg-accent hover:bg-accent/90 text-white rounded-xl py-6 font-bold"
                onClick={() => setSelectedCourse(t(course.nameKey as any))}
              >
                {t('btn_register')}
              </Button>
            </div>
          ))}
        </div>
      </div>

      <RegistrationModal 
        isOpen={!!selectedCourse} 
        onClose={() => setSelectedCourse(null)} 
        courseName={selectedCourse || ''} 
      />
    </section>
  );
}

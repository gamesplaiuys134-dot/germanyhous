
'use client';

import {useState, useEffect, useRef} from 'react';
import {useLanguage} from '@/context/LanguageContext';
import {Button} from '@/components/ui/button';
import {RegistrationModal} from '@/components/RegistrationModal';
import {HeartPulse, Zap, Globe, Stethoscope, Dumbbell, Users, Wrench, Search} from 'lucide-react';

const formationData = [
  {id: 1, icon: HeartPulse, nameKey: 'course_elderly', color: 'text-red-500'},
  {id: 2, icon: Zap, nameKey: 'course_auto', color: 'text-yellow-500'},
  {id: 3, icon: Globe, nameKey: 'course_german', color: 'text-blue-500'},
  {id: 4, icon: Stethoscope, nameKey: 'course_medical', color: 'text-emerald-500'},
  {id: 5, icon: Dumbbell, nameKey: 'course_sports', color: 'text-orange-500'},
  {id: 6, icon: Users, nameKey: 'course_preschool', color: 'text-purple-500'},
  {id: 7, icon: Wrench, nameKey: 'course_mechanics', color: 'text-gray-600'},
  {id: 8, icon: Search, nameKey: 'course_diagnostics', color: 'text-indigo-500'},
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
    <section id="formations" className="py-20 bg-white" ref={sectionRef}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 reveal-on-scroll">
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary mb-4 relative inline-block">
            {t('formations_title')}
            <div className="absolute -bottom-2 left-0 w-2/3 h-1 bg-accent rounded-full" />
          </h2>
          <p className="text-primary/60 mt-6 max-w-2xl mx-auto">{t('formations_subtitle')}</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {formationData.map((course, index) => (
            <div 
              key={course.id}
              className="group bg-white border border-muted p-4 md:p-8 rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-t-4 border-t-transparent hover:border-t-secondary reveal-on-scroll"
              style={{transitionDelay: `${index * 100}ms`}}
            >
              <div className={`mb-6 transform group-hover:scale-110 transition-transform ${course.color}`}>
                <course.icon size={48} strokeWidth={1.5} />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-primary mb-4 h-12 flex items-center">{t(course.nameKey as any)}</h3>
              <p className="hidden md:block text-primary/50 text-sm mb-8 line-clamp-2">Programme certifié de haute qualité conçu pour votre insertion professionnelle immédiate.</p>
              <Button 
                className="w-full bg-accent hover:bg-accent/90 text-white rounded-xl py-4 md:py-6 font-bold text-sm md:text-base"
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

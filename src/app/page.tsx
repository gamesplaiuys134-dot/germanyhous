
'use client';

import {Navbar} from '@/components/Navbar';
import {Hero} from '@/components/sections/Hero';
import {Formations} from '@/components/sections/Formations';
import {About} from '@/components/sections/About';
import {Contact} from '@/components/sections/Contact';
import {Footer} from '@/components/Footer';
import {MarketingLab} from '@/components/MarketingLab';
import {FloatingWhatsApp} from '@/components/FloatingWhatsApp';
import {useEffect} from 'react';

export default function Home() {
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

    const elements = document.querySelectorAll('.reveal-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Formations />
      <About />
      <Contact />
      <MarketingLab />
      <FloatingWhatsApp />
      <Footer />
    </main>
  );
}

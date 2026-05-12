
'use client';

import {Navbar} from '@/components/Navbar';
import {About} from '@/components/sections/About';
import {Footer} from '@/components/Footer';
import {FloatingWhatsApp} from '@/components/FloatingWhatsApp';
import {useEffect} from 'react';

export default function AboutPage() {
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
    <main className="min-h-screen bg-white pt-20">
      <Navbar />
      <div className="py-20">
        <About />
      </div>
      <FloatingWhatsApp />
      <Footer />
    </main>
  );
}

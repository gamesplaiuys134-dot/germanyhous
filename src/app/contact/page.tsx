
'use client';

import {Navbar} from '@/components/Navbar';
import {Contact} from '@/components/sections/Contact';
import {Footer} from '@/components/Footer';
import {FloatingWhatsApp} from '@/components/FloatingWhatsApp';
import {useEffect} from 'react';
import {Toaster} from '@/components/ui/toaster';

export default function ContactPage() {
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
      <Contact />
      <FloatingWhatsApp />
      <Footer />
      <Toaster />
    </main>
  );
}

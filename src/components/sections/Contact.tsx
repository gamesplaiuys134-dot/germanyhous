
'use client';

import {useLanguage} from '@/context/LanguageContext';
import {MapPin, Phone, MessageCircle, Facebook, Instagram} from 'lucide-react';

export function Contact() {
  const {t} = useLanguage();

  return (
    <section id="contact" className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20 reveal-on-scroll">
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary">
            {t('contact_title')}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-10 reveal-on-scroll">
            <div className="space-y-6">
              <div className="flex gap-4 p-6 bg-muted/30 rounded-3xl hover:bg-secondary/10 transition-colors">
                <MapPin className="text-accent shrink-0" />
                <p className="font-medium text-primary/80 leading-relaxed">{t('contact_address')}</p>
              </div>
              <div className="flex flex-col gap-4">
                <a href="tel:05.36.50.30.04" className="flex items-center gap-4 p-6 bg-muted/30 rounded-3xl hover:bg-secondary/10 transition-colors">
                  <Phone className="text-secondary" />
                  <span className="font-bold text-primary">05.36.50.30.04</span>
                </a>
                <a href="tel:06.66.02.04.96" className="flex items-center gap-4 p-6 bg-muted/30 rounded-3xl hover:bg-secondary/10 transition-colors">
                  <Phone className="text-secondary" />
                  <span className="font-bold text-primary">06.66.02.04.96</span>
                </a>
                <a href="https://wa.me/212615150810" className="flex items-center gap-4 p-6 bg-accent/10 rounded-3xl hover:bg-accent/20 transition-colors">
                  <MessageCircle className="text-accent" />
                  <span className="font-bold text-primary">WhatsApp: 06.15.15.08.10</span>
                </a>
              </div>
            </div>

            <div className="flex items-center gap-6 pt-6">
              <span className="text-primary/50 text-sm font-bold uppercase tracking-widest">Suivez-nous:</span>
              <a href="#" className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center hover:bg-secondary hover:text-primary transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center hover:bg-secondary hover:text-primary transition-all">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div className="reveal-on-scroll">
            <div className="rounded-[2rem] overflow-hidden shadow-2xl border-8 border-muted/20">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3307.35123456789!2d-1.9167!3d34.6867!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDQxJzEyLjAiTiAxwrA1NScwMC4xIlc!5e0!3m2!1sen!2sma!4v1234567890123" 
                style={{border:0, width:'100%', height:'450px'}} 
                allowFullScreen={true} 
                loading="lazy"
                title="Google Maps Location"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

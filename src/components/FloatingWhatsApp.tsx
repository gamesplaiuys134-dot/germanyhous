
'use client';

import {MessageCircle} from 'lucide-react';

export function FloatingWhatsApp() {
  const handleWhatsAppClick = () => {
    const message = "Bonjour Germany House Akademy, je souhaite avoir plus d'informations sur vos formations.";
    window.open(`https://wa.me/212615150810?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <button
      onClick={handleWhatsAppClick}
      className="fixed bottom-8 right-8 z-[100] bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform animate-bounce hover:animate-none group"
      aria-label="Contact WhatsApp"
    >
      <MessageCircle size={32} />
      <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-primary px-3 py-1 rounded-lg text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity shadow-lg whitespace-nowrap">
        Contact WhatsApp
      </span>
    </button>
  );
}

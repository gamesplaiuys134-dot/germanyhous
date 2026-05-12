
'use client';

import {useState} from 'react';
import {useLanguage} from '@/context/LanguageContext';
import {MapPin, Phone, MessageCircle, Facebook, Instagram, Send, Mail} from 'lucide-react';
import {Input} from '@/components/ui/input';
import {Textarea} from '@/components/ui/textarea';
import {Button} from '@/components/ui/button';
import {useToast} from '@/hooks/use-toast';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const MOROCCAN_CITIES = [
  "Oujda", "Casablanca", "Rabat", "Fès", "Tanger", "Marrakech", "Agadir", "Meknès", "Kénitra", 
  "Tétouan", "Safi", "Mohammédia", "Khouribga", "El Jadida", "Béni Mellal", "Nador", "Taza", 
  "Settat", "Berrechid", "Khemisset", "Guelmim", "Inezgane", "Aït Melloul", "Taroudant", 
  "Larache", "Ksar El Kebir", "Tiznit", "Azrou", "Midelt", "Errachidia", "Ouarzazate", 
  "Laayoune", "Dakhla", "Berkane", "Taourirt", "Sidi Slimane", "Sidi Kacem", "Khenifra", 
  "Tifelt", "Essaouira", "El Kelaâ des Sraghna", "Youssoufia", "Sefrou", "Ben Guerir", 
  "Tan-Tan", "Ouazzane", "Guercif", "Fnideq", "Azemmour", "Smara", "Bejaâd", "Kasba Tadla", 
  "Chefchaouen", "Martil", "Al Hoceima", "Tinghir", "Ifrane"
].sort();

export function Contact() {
  const {t, language} = useLanguage();
  const {toast} = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.city) {
      toast({
        title: language === 'ar' ? 'المرجو ملء الحقول الأساسية' : 'Veuillez remplir les champs obligatoires',
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    
    // Format message for WhatsApp
    const whatsappMessage = `*Message de Contact - Germany House Akademy*\n\n` +
      `*Nom:* ${formData.name}\n` +
      `*Téléphone:* ${formData.phone}\n` +
      `*Ville:* ${formData.city}\n` +
      `*Email:* ${formData.email}\n` +
      `*Message:* ${formData.message}`;

    const url = `https://wa.me/212615150810?text=${encodeURIComponent(whatsappMessage)}`;
    
    // Simulate a small delay for better UX
    setTimeout(() => {
      window.open(url, '_blank');
      setLoading(false);
      toast({
        title: t('contact_success'),
        variant: "default",
      });
      setFormData({ name: '', phone: '', city: '', email: '', message: '' });
    }, 1000);
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 reveal-on-scroll">
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary">
            {t('contact_title')}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-10 reveal-on-scroll">
            <div className="bg-muted/30 p-8 rounded-[2rem] space-y-8">
              <h3 className="text-2xl font-bold text-primary">{t('contact_form_title')}</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Input 
                      placeholder={t('form_name')} 
                      required 
                      className="rounded-xl border-muted"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Input 
                      type="tel" 
                      placeholder={t('form_phone')} 
                      required 
                      className="rounded-xl border-muted"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Select 
                      value={formData.city} 
                      onValueChange={(val) => setFormData({...formData, city: val})}
                    >
                      <SelectTrigger className="rounded-xl border-muted bg-white">
                        <SelectValue placeholder={t('form_city')} />
                      </SelectTrigger>
                      <SelectContent className="max-h-[300px]">
                        {MOROCCAN_CITIES.map((city) => (
                          <SelectItem key={city} value={city}>{city}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Input 
                      type="email" 
                      placeholder={t('contact_form_email')} 
                      className="rounded-xl border-muted"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>

                <Textarea 
                  placeholder={t('contact_form_message')} 
                  required 
                  className="rounded-xl border-muted min-h-[150px]"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                />
                
                <Button 
                  type="submit"
                  disabled={loading} 
                  className="w-full bg-primary hover:bg-primary/90 text-white py-6 rounded-xl font-bold transition-all hover:scale-[1.01]"
                >
                  {loading ? <span className="animate-pulse">...</span> : <><Send size={18} className="mr-2" /> {t('form_submit')}</>}
                </Button>
              </form>
            </div>

            <div className="space-y-4">
              <div className="flex gap-4 p-6 bg-muted/30 rounded-3xl hover:bg-secondary/10 transition-colors">
                <MapPin className="text-accent shrink-0" />
                <p className="font-medium text-primary/80 leading-relaxed">{t('contact_address')}</p>
              </div>
              
              <a href="mailto:germanyhouse.akademy@gmail.com" className="flex items-center gap-4 p-6 bg-muted/30 rounded-3xl hover:bg-secondary/10 transition-colors">
                <Mail className="text-accent shrink-0" />
                <span className="font-bold text-primary break-all">germanyhouse.akademy@gmail.com</span>
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a href="tel:0536503004" className="flex items-center gap-4 p-6 bg-muted/30 rounded-3xl hover:bg-secondary/10 transition-colors">
                  <Phone className="text-secondary" />
                  <span className="font-bold text-primary">05.36.50.30.04</span>
                </a>
                <a href="tel:0666020496" className="flex items-center gap-4 p-6 bg-muted/30 rounded-3xl hover:bg-secondary/10 transition-colors">
                  <Phone className="text-secondary" />
                  <span className="font-bold text-primary">06.66.02.04.96</span>
                </a>
              </div>
              <a href="https://wa.me/212615150810" className="flex items-center gap-4 p-6 bg-accent/10 rounded-3xl hover:bg-accent/20 transition-colors">
                <MessageCircle className="text-accent" />
                <span className="font-bold text-primary">WhatsApp: 06.15.15.08.10</span>
              </a>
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

          <div className="reveal-on-scroll sticky top-24">
            <div className="rounded-[2rem] overflow-hidden shadow-2xl border-8 border-muted/20">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3307.35123456789!2d-1.9167!3d34.6867!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDQxJzEyLjAiTiAxwrA1NScwMC4xIlc!5e0!3m2!1sen!2sma!4v1234567890123" 
                style={{border:0, width:'100%', height:'500px'}} 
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

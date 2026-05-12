
'use client';

import {useState} from 'react';
import {useLanguage} from '@/context/LanguageContext';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {Button} from '@/components/ui/button';

export function RegistrationModal({
  isOpen,
  onClose,
  courseName,
}: {
  isOpen: boolean;
  onClose: () => void;
  courseName: string;
}) {
  const {t} = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    city: '',
    phone: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const {name, city, phone} = formData;
    if (!name || !city || !phone) return;

    const message = `Nouvelle inscription - Germany House Akademy\nNom: ${name}\nVille: ${city}\nFormation: ${courseName}\nTéléphone: ${phone}`;
    const url = `https://wa.me/212615150810?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-white rounded-3xl p-8 border-none shadow-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-headline font-bold text-primary flex items-center gap-3">
            <span className="w-2 h-8 bg-accent rounded-full" />
            {t('btn_register')}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-primary/70 font-semibold">{t('form_name')}</Label>
            <Input
              id="name"
              placeholder={t('form_name_placeholder')}
              className="rounded-xl border-muted bg-muted/30 focus:ring-secondary"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="city" className="text-primary/70 font-semibold">{t('form_city')}</Label>
            <Input
              id="city"
              placeholder={t('form_city_placeholder')}
              className="rounded-xl border-muted bg-muted/30 focus:ring-secondary"
              value={formData.city}
              onChange={(e) => setFormData({...formData, city: e.target.value})}
              required
            />
          </div>
          <div className="space-y-2">
            <Label className="text-primary/70 font-semibold">{t('form_course')}</Label>
            <Input
              value={courseName}
              disabled
              className="rounded-xl bg-muted/50 border-transparent text-primary/60"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone" className="text-primary/70 font-semibold">{t('form_phone')}</Label>
            <Input
              id="phone"
              type="tel"
              placeholder={t('form_phone_placeholder')}
              className="rounded-xl border-muted bg-muted/30 focus:ring-secondary"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              required
            />
          </div>
          <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-white font-bold py-6 rounded-xl shadow-lg transition-transform hover:scale-[1.02]">
            {t('form_submit')}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

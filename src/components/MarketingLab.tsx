
'use client';

import {useState} from 'react';
import {generateCourseMarketingCopy} from '@/ai/flows/generate-course-marketing-copy-flow';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {Textarea} from '@/components/ui/textarea';
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from '@/components/ui/select';
import {Sparkles, Loader2, Copy, Check} from 'lucide-react';
import {useLanguage} from '@/context/LanguageContext';
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card';

export function MarketingLab() {
  const {t, language} = useLanguage();
  const [courseName, setCourseName] = useState('');
  const [description, setDescription] = useState('');
  const [tone, setTone] = useState<'professional' | 'inspirational' | 'friendly' | 'persuasive' | 'formal'>('professional');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!courseName || !description) return;
    setLoading(true);
    try {
      const {marketingCopy} = await generateCourseMarketingCopy({
        courseName,
        courseDescription: description,
        tone,
        language: language as 'ar' | 'fr' | 'en',
        length: 'medium'
      });
      setResult(marketingCopy);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-20 bg-primary/5">
      <div className="container mx-auto px-6">
        <Card className="max-w-4xl mx-auto shadow-2xl border-none overflow-hidden rounded-3xl">
          <CardHeader className="bg-primary text-white p-8">
            <CardTitle className="text-2xl font-headline flex items-center gap-2">
              <Sparkles className="text-secondary" />
              GHA Marketing AI Lab
            </CardTitle>
            <p className="text-white/60 text-sm">Générez des descriptions captivantes pour vos nouvelles formations.</p>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-primary/60">Nom de la Formation</label>
                <Input 
                  value={courseName} 
                  onChange={(e) => setCourseName(e.target.value)}
                  placeholder="ex: Assistant Médical"
                  className="rounded-xl border-muted"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-primary/60">Ton souhaité</label>
                <Select value={tone} onValueChange={(v: any) => setTone(v)}>
                  <SelectTrigger className="rounded-xl border-muted">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="professional">Professionnel</SelectItem>
                    <SelectItem value="inspirational">Inspirant</SelectItem>
                    <SelectItem value="friendly">Amical</SelectItem>
                    <SelectItem value="persuasive">Persuasif</SelectItem>
                    <SelectItem value="formal">Formel</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-primary/60">Description de base</label>
              <Textarea 
                value={description} 
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Décrivez brièvement le contenu du cours..."
                className="rounded-xl border-muted min-h-[100px]"
              />
            </div>
            
            <Button 
              onClick={handleGenerate} 
              disabled={loading || !courseName || !description}
              className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-6 rounded-xl transition-all"
            >
              {loading ? <Loader2 className="animate-spin mr-2" /> : <Sparkles className="mr-2 h-4 w-4" />}
              Générer le texte marketing
            </Button>

            {result && (
              <div className="mt-8 p-6 bg-muted/50 rounded-2xl border border-muted relative animate-in fade-in slide-in-from-bottom-2">
                <h4 className="font-bold text-primary mb-2">Copie générée:</h4>
                <div className="text-primary/80 leading-relaxed whitespace-pre-wrap">{result}</div>
                <Button 
                  size="sm" 
                  variant="ghost" 
                  className="absolute top-4 right-4" 
                  onClick={copyToClipboard}
                >
                  {copied ? <Check className="text-green-500" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

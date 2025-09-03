import { SuccessStoryGenerator } from '@/components/success-story-generator';
import { Lightbulb } from 'lucide-react';

export default function SuccessStoriesPage() {
  return (
    <div className="font-body">
      <header className="bg-card py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-headline tracking-tight text-primary sm:text-6xl">Histoires de Succès</h1>
            <p className="mt-6 text-lg leading-8 text-foreground/80">
              Chaque parcours est unique, chaque victoire est une inspiration. Découvrez les témoignages de femmes qui ont trouvé soutien et force au sein de notre communauté.
            </p>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="mx-auto max-w-4xl">
           <div className="bg-primary/10 border-l-4 border-primary text-primary-foreground p-4 rounded-r-lg mb-8">
            <div className="flex">
              <div className="py-1"><Lightbulb className="h-6 w-6 text-primary mr-4" /></div>
              <div>
                <p className="font-bold text-foreground">Générateur d'Histoires de Succès</p>
                <p className="text-sm text-foreground/80">
                  Utilisez notre outil IA pour transformer plusieurs témoignages bruts en une histoire de succès cohérente et émouvante, prête à être partagée.
                </p>
              </div>
            </div>
          </div>
          <SuccessStoryGenerator />
        </div>
      </div>
    </div>
  );
}

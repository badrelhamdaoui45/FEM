
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const galleryImages = [
  { src: '/A1.jpeg', alt: 'Groupe de parole', hint: 'support group' },
  { src: '/A2.jpeg', alt: 'Atelier d\'écriture', hint: 'writing workshop' },
  { src: '/A3.jpeg', alt: 'Exposition d\'art', hint: 'art exhibition' },
  { src: '/A4.jpeg', alt: 'Conférence sur l\'entrepreneuriat', hint: 'business conference' },
  { src: '/A5.jpeg', alt: 'Atelier de yoga et méditation', hint: 'yoga meditation' },
  { src: '/activity1.jpeg', alt: 'Communauté de femmes', hint: 'women community' },
  { src: '/PRO1.jpeg', alt: 'Portrait de Alice Dubois', hint: 'woman portrait' },
  { src: '/PRO2.jpeg', alt: 'Portrait de Béatrice Martin', hint: 'person smiling' },
  { src: '/PRO3.jpeg', alt: 'Portrait de Chloé Bernard', hint: 'professional woman' },
  { src: '/pro-headshoot.jpeg', alt: 'Portrait de Nathalie Robiquet', hint: 'woman professional' },
];

export default function GalleryPage() {
  return (
    <div className="font-body">
      <header className="bg-card py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-headline tracking-tight text-primary sm:text-6xl">
              Notre Galerie
            </h1>
            <p className="mt-6 text-lg leading-8 text-foreground/80">
              Découvrez en images les moments forts de notre association, nos
              événements et les visages de notre communauté.
            </p>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {galleryImages.map((image, index) => (
            <Card key={index} className="overflow-hidden transition-shadow hover:shadow-lg">
              <CardContent className="p-0">
                <div className="relative aspect-square w-full">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    layout="fill"
                    objectFit="cover"
                    data-ai-hint={image.hint}
                    className="transition-transform duration-300 hover:scale-105"
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

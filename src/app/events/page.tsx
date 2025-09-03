"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CalendarDays, Clock, MapPin } from 'lucide-react';
import Image from 'next/image';

const events = [
  {
    title: "Atelier d'écriture créative",
    category: "Atelier",
    date: "2024-08-15",
    time: "18:00 - 20:00",
    location: "Maison des associations, Montivilliers",
    description: "Libérez votre imagination et partagez vos écrits dans une ambiance conviviale.",
    image: "https://picsum.photos/400/250?random=1",
    aiHint: "writing workshop"
  },
  {
    title: "Groupe de parole : La charge mentale",
    category: "Groupe de parole",
    date: "2024-08-22",
    time: "19:00 - 20:30",
    location: "Siège de FEM, 3 rue Verte",
    description: "Un espace pour échanger et trouver des solutions ensemble sur le thème de la charge mentale.",
    image: "https://picsum.photos/400/250?random=2",
    aiHint: "support group"
  },
  {
    title: "Exposition de peinture 'Femmes Artistes'",
    category: "Culture",
    date: "2024-09-05",
    time: "Toute la journée",
    location: "Le Sél, Le Havre",
    description: "Vernissage d'une exposition mettant en lumière le talent des femmes artistes de la région.",
    image: "https://picsum.photos/400/250?random=3",
    aiHint: "art exhibition"
  },
  {
    title: "Conférence sur l'entrepreneuriat au féminin",
    category: "Conférence",
    date: "2024-09-12",
    time: "18:30 - 20:00",
    location: "CCI Seine Estuaire, Le Havre",
    description: "Des entrepreneuses locales partagent leurs parcours et leurs conseils pour se lancer.",
    image: "https://picsum.photos/400/250?random=4",
    aiHint: "business conference"
  },
  {
    title: "Atelier Yoga & Méditation",
    category: "Atelier",
    date: "2024-09-20",
    time: "10:00 - 11:30",
    location: "Parc de Rouelles",
    description: "Une séance en plein air pour se reconnecter à soi et à la nature.",
    image: "https://picsum.photos/400/250?random=5",
    aiHint: "yoga meditation"
  },
];

const categories = ["Tous", "Atelier", "Groupe de parole", "Culture", "Conférence"];

export default function EventsPage() {
  const [activeFilter, setActiveFilter] = useState("Tous");

  const filteredEvents = activeFilter === "Tous"
    ? events
    : events.filter(event => event.category === activeFilter);
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  return (
    <div className="font-body">
      <header className="bg-card py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-headline tracking-tight text-primary sm:text-6xl">Nos Événements</h1>
            <p className="mt-6 text-lg leading-8 text-foreground/80">
              Participez à nos rencontres, ateliers et événements culturels. Des moments pour apprendre, partager et se connecter.
            </p>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="flex justify-center flex-wrap gap-2 mb-12">
          {categories.map(category => (
            <Button
              key={category}
              variant={activeFilter === category ? 'default' : 'outline'}
              onClick={() => setActiveFilter(category)}
              className="rounded-full"
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map(event => (
            <Card key={event.title} className="flex flex-col overflow-hidden transition-shadow hover:shadow-lg">
              <div className="relative h-56 w-full">
                <Image src={event.image} alt={event.title} layout="fill" objectFit="cover" data-ai-hint={event.aiHint} />
              </div>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="font-headline text-xl leading-snug">{event.title}</CardTitle>
                  <Badge variant="secondary" className="flex-shrink-0 ml-2">{event.category}</Badge>
                </div>
                <p className="text-sm text-foreground/70 pt-2">{event.description}</p>
              </CardHeader>
              <CardContent className="flex-grow space-y-3 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <CalendarDays className="h-4 w-4" />
                  <span>{formatDate(event.date)}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-start gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4 mt-0.5" />
                  <span>{event.location}</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant="outline">En savoir plus</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        {filteredEvents.length === 0 && (
          <div className="text-center py-16 text-foreground/60">
            <p>Aucun événement ne correspond à cette catégorie pour le moment.</p>
          </div>
        )}
      </div>
    </div>
  );
}

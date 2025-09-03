"use client";

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Scale, Stethoscope, Users, Search, Phone } from 'lucide-react';
import Link from 'next/link';

const resources = [
  {
    name: "Centre d'Information sur les Droits des Femmes et des Familles (CIDFF)",
    category: "Juridique",
    description: "Informations juridiques, soutien psychologique, et aide à l'insertion professionnelle.",
    phone: "02 35 63 99 99",
    website: "http://www.infofemmes.com/",
    icon: Scale
  },
  {
    name: "Planning Familial 76",
    category: "Médical",
    description: "Lieu d'écoute et d'information sur la sexualité, la contraception et l'IVG.",
    phone: "02 35 71 25 04",
    website: "https://www.planning-familial.org/",
    icon: Stethoscope
  },
  {
    name: "France Victimes Le Havre",
    category: "Social",
    description: "Aide aux victimes d'infractions pénales (violences, agressions...).",
    phone: "02 35 21 66 66",
    website: "https://www.france-victimes.fr/",
    icon: Users
  },
  {
    name: "Mouvement du Nid - Délégation 76",
    category: "Social",
    description: "Accompagnement des personnes en situation ou en danger de prostitution.",
    phone: "09 83 23 88 05",
    website: "https://www.mouvementdunid.org/",
    icon: Users
  },
  {
    name: "Barreau du Havre - Consultations Gratuites",
    category: "Juridique",
    description: "Consultations juridiques gratuites offertes par des avocats pour un premier conseil.",
    phone: "02 35 42 26 84",
    website: "https://www.barreau-lehavre.avocat.fr/",
    icon: Scale
  },
  {
    name: "La Maison des Adolescents de l'Estuaire",
    category: "Médical",
    description: "Accueil, écoute et orientation pour les adolescents (11-21 ans) et leurs familles.",
    phone: "02 32 73 39 80",
    website: "https://www.ch-havre.fr/pole/pole-femme-mere-enfant/",
    icon: Stethoscope
  },
];

const categories = ["Tous", "Juridique", "Médical", "Social"];

export default function ResourcesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState("Tous");

  const filteredResources = useMemo(() => {
    return resources.filter(resource => {
      const matchesCategory = activeFilter === "Tous" || resource.category === activeFilter;
      const matchesSearch = resource.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            resource.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, activeFilter]);

  return (
    <div className="font-body">
      <header className="bg-card py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-headline tracking-tight text-primary sm:text-6xl">Annuaire des Ressources</h1>
            <p className="mt-6 text-lg leading-8 text-foreground/80">
              Trouvez le soutien dont vous avez besoin. Un répertoire de services et d'associations pour vous accompagner.
            </p>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Rechercher une ressource..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex justify-center flex-wrap gap-2">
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
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredResources.map(resource => (
            <Card key={resource.name} className="flex flex-col">
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <resource.icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div className="flex-grow">
                    <CardTitle className="font-headline text-lg">{resource.name}</CardTitle>
                    <Badge variant="secondary" className="mt-1">{resource.category}</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-foreground/70">{resource.description}</p>
              </CardContent>
              <CardFooter className="flex flex-col items-start gap-4">
                 {resource.phone && (
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <a href={`tel:${resource.phone}`} className="text-accent hover:underline">{resource.phone}</a>
                  </div>
                )}
                {resource.website && (
                  <Button asChild className="w-full" variant="outline">
                    <Link href={resource.website} target="_blank" rel="noopener noreferrer">
                      Visiter le site
                    </Link>
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
        {filteredResources.length === 0 && (
          <div className="text-center py-16 text-foreground/60">
            <p>Aucune ressource ne correspond à votre recherche.</p>
          </div>
        )}
      </div>
    </div>
  );
}

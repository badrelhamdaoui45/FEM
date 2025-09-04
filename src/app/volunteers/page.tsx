
'use client';

import { useState } from 'react';
import { VolunteerForm } from '@/components/volunteer-form';
import { volunteers, type Volunteer } from '@/lib/volunteers';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { BadgeCheck, Search } from 'lucide-react';

export default function VolunteersPage() {
  const [searchId, setSearchId] = useState('');
  const [foundVolunteer, setFoundVolunteer] = useState<Volunteer | null | undefined>(undefined);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const volunteer = volunteers.find((v) => v.id === searchId);
    setFoundVolunteer(volunteer || null);
  };

  return (
    <div className="font-body">
      <header className="bg-card py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-headline tracking-tight text-primary sm:text-6xl">
              Devenez Bénévole
            </h1>
            <p className="mt-6 text-lg leading-8 text-foreground/80">
              Rejoignez notre équipe passionnée et aidez-nous à faire la
              différence.
            </p>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl font-headline text-primary mb-6">
              Rejoindre notre équipe
            </h2>
            <VolunteerForm />
          </div>
          <div>
            <h2 className="text-3xl font-headline text-primary mb-6">
              Vérifier un bénévole
            </h2>
            <p className="mb-4 text-foreground/70">
              Entrez le numéro d'identification d'un bénévole pour vérifier son
              statut au sein de notre association.
            </p>
            <form onSubmit={handleSearch} className="flex gap-2 mb-8">
              <div className="relative flex-grow">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Numéro d'identification..."
                  className="pl-10"
                  value={searchId}
                  onChange={(e) => setSearchId(e.target.value)}
                />
              </div>
              <Button type="submit">Rechercher</Button>
            </form>

            {foundVolunteer === undefined ? null : foundVolunteer === null ? (
              <p className="text-center text-muted-foreground">
                Aucun bénévole trouvé avec cet identifiant.
              </p>
            ) : (
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-6">
                    <Avatar className="w-24 h-24">
                      <AvatarImage
                        src={foundVolunteer.avatar}
                        alt={`Portrait de ${foundVolunteer.name}`}
                        data-ai-hint={foundVolunteer.hint}
                      />
                      <AvatarFallback>
                        {foundVolunteer.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="space-y-1">
                      <h3 className="text-2xl font-headline text-foreground">
                        {foundVolunteer.name}
                      </h3>
                      <p className="text-accent font-semibold">
                        {foundVolunteer.role}
                      </p>
                      <div className="flex items-center gap-2 pt-2">
                        <BadgeCheck className="h-5 w-5 text-green-500" />
                        <span className="text-sm font-medium text-green-600">
                          Bénévole vérifié
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Group, Heart, Target } from 'lucide-react';
import Image from 'next/image';

export default function AboutPage() {
  const teamMembers = [
    { name: 'Alice Dubois', role: 'Fondatrice & Présidente', avatar: 'https://picsum.photos/100/100?random=1', hint: 'woman portrait' },
    { name: 'Béatrice Martin', role: 'Coordinatrice des Événements', avatar: 'https://picsum.photos/100/100?random=2', hint: 'person smiling' },
    { name: 'Chloé Bernard', role: 'Responsable des Partenariats', avatar: 'https://picsum.photos/100/100?random=3', hint: 'professional woman' },
  ];

  return (
    <div className="font-body">
      <header className="bg-card py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-headline tracking-tight text-primary sm:text-6xl">À Propos de FEM Support</h1>
            <p className="mt-6 text-lg leading-8 text-foreground/80">
              Découvrez notre histoire, notre mission et les valeurs qui nous animent chaque jour pour soutenir les femmes.
            </p>
          </div>
        </div>
      </header>
      
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-24 items-center">
            <div className="relative h-[400px] w-full overflow-hidden rounded-xl shadow-lg">
              <Image 
                src="https://picsum.photos/600/800"
                alt="Groupe de femmes discutant joyeusement"
                layout="fill"
                objectFit="cover"
                data-ai-hint="women talking"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-headline text-primary">Notre Histoire</h2>
              <p className="text-lg text-foreground/80">
                L'association FEM a été officiellement déclarée le <span className="font-semibold text-accent">23 mars 2020</span> à Montivilliers. Née de la volonté d'un petit groupe de femmes de créer un réseau d'entraide local, FEM a rapidement grandi pour devenir un pilier de soutien pour de nombreuses femmes de la région.
              </p>
              <p className="text-foreground/70">
                Partant du constat que de nombreuses femmes, mères ou non, se sentaient isolées face aux défis du quotidien, nous avons voulu bâtir un espace où chacune pourrait trouver une écoute, des ressources, et surtout, une communauté bienveillante.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-card py-16 md:py-24">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-3xl font-headline text-primary">Notre Vision & Nos Valeurs</h2>
          </div>
          <div className="mx-auto mt-12 max-w-2xl lg:max-w-4xl">
            <div className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
              <div className="relative pl-16">
                <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
                  <Target className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold leading-7 font-headline text-foreground">Notre Mission</h3>
                <p className="mt-2 leading-7 text-foreground/70">Soutenir la femme, qu'elle soit mère ou non, par différentes actions : groupes de parole, sensibilisation, et événements culturels pour renforcer le lien social.</p>
              </div>
              <div className="relative pl-16">
                <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
                  <Heart className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold leading-7 font-headline text-foreground">Bienveillance & Écoute</h3>
                <p className="mt-2 leading-7 text-foreground/70">Nous cultivons un environnement d'accueil où chaque femme est écoutée sans jugement, avec empathie et respect.</p>
              </div>
              <div className="relative pl-16">
                <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
                  <Group className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold leading-7 font-headline text-foreground">Communauté & Partage</h3>
                <p className="mt-2 leading-7 text-foreground/70">Nous croyons en la force du collectif. Nos actions visent à créer des liens durables et à favoriser le partage d'expériences.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-headline tracking-tight text-primary sm:text-4xl">Notre Équipe</h2>
            <p className="mt-6 text-lg leading-8 text-foreground/80">
              Des femmes engagées, au service d'autres femmes.
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member) => (
              <Card key={member.name} className="text-center">
                <CardContent className="pt-6">
                  <Avatar className="w-24 h-24 mx-auto mb-4">
                    <AvatarImage src={member.avatar} alt={`Portrait de ${member.name}`} data-ai-hint={member.hint} />
                    <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <h3 className="text-xl font-headline text-foreground">{member.name}</h3>
                  <p className="text-accent font-semibold">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

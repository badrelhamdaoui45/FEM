import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { HeartHandshake, CalendarHeart, BookHeart, Users, Mail } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative w-full py-20 md:py-32 lg:py-40 bg-card">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-headline tracking-tight text-primary sm:text-5xl md:text-6xl">
              Bienvenue chez FEM Support
            </h1>
            <p className="mt-6 text-lg leading-8 text-foreground/80 font-body">
              Soutenir chaque femme, qu'elle soit mère ou non, à travers des actions bienveillantes, des groupes de parole, et des événements culturels.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button asChild size="lg">
                <Link href="/contact">Rejoignez-nous</Link>
              </Button>
              <Button asChild variant="link" size="lg" className="text-accent">
                <Link href="/about">En savoir plus &rarr;</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="mission" className="w-full py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-24 items-center">
            <div className="space-y-4">
              <h2 className="text-3xl font-headline text-primary">Notre Mission</h2>
              <p className="font-body text-lg text-foreground/80">
                FEM est une association dédiée à l'accompagnement et au soutien des femmes dans toutes les étapes de leur vie. Nous croyons en la force de la communauté et de l'entraide pour surmonter les défis et célébrer les victoires.
              </p>
              <p className="font-body text-foreground/70">
                Nos actions vont des groupes de parole pour libérer la parole, à l'organisation d'événements culturels pour tisser des liens, en passant par la sensibilisation sur des sujets qui comptent. Notre but est de créer un espace sûr et inspirant pour toutes.
              </p>
            </div>
            <div className="relative h-80 w-full overflow-hidden rounded-xl shadow-xl">
              <Image
                src="https://picsum.photos/600/400"
                alt="Femmes souriantes participant à un atelier"
                layout="fill"
                objectFit="cover"
                data-ai-hint="women community"
                className="transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="w-full py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-headline text-primary">Nos Actions et Services</h2>
            <p className="mt-4 font-body text-lg text-foreground/80">
              Découvrez comment nous pouvons vous accompagner.
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: HeartHandshake, title: 'Groupes de Parole', desc: 'Des espaces d\'écoute et de partage en toute confiance.', href: '/events' },
              { icon: CalendarHeart, title: 'Événements Culturels', desc: 'Expositions, ateliers et soirées pour se retrouver et s\'inspirer.', href: '/events' },
              { icon: BookHeart, title: 'Ressources & Aide', desc: 'Un annuaire de services pour vous orienter et vous soutenir.', href: '/resources' },
              { icon: Users, title: 'Sensibilisation', desc: 'Des interventions pour informer et faire évoluer les mentalités.', href: '/about' },
            ].map((service) => (
              <Card key={service.title} className="text-center transition-transform duration-300 hover:-translate-y-2">
                <CardHeader className="items-center">
                  <div className="bg-primary/10 p-4 rounded-full">
                    <service.icon className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="font-headline mt-4">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-body text-foreground/70">{service.desc}</p>
                  <Button variant="link" asChild className="mt-4 text-accent"><Link href={service.href}>Découvrir</Link></Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonial" className="w-full py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-accent/10 rounded-xl p-8 md:p-12 text-center">
            <blockquote className="max-w-3xl mx-auto">
              <p className="text-xl font-body italic text-accent-foreground">
                "Grâce à FEM, j'ai trouvé une communauté qui m'a comprise et soutenue dans un moment difficile. Les groupes de parole ont été une bouée de sauvetage. Je ne me suis jamais sentie seule."
              </p>
              <footer className="mt-6 flex items-center justify-center gap-4">
                <Avatar>
                  <AvatarImage src="https://picsum.photos/100" alt="Avatar de Marie" data-ai-hint="woman portrait" />
                  <AvatarFallback>M</AvatarFallback>
                </Avatar>
                <cite className="font-semibold text-foreground/80 not-italic">Marie, 34 ans</cite>
              </footer>
            </blockquote>
          </div>
        </div>
      </section>
    </div>
  );
}

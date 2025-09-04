import { Mail, MapPin, Phone } from 'lucide-react';
import Link from 'next/link';
import { Logo } from './logo';

export function Footer() {
  return (
    <footer className="bg-card">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block mb-4">
              <Logo className="h-8 w-auto text-primary" />
            </Link>
            <p className="font-body text-foreground/70 max-w-sm">
              Soutenir la femme, qu'elle soit mère ou non, par différentes actions.
            </p>
          </div>
          <div className="lg:col-span-2">
            <h3 className="font-headline text-lg font-semibold text-primary">Navigation</h3>
            <ul className="mt-4 space-y-2 font-body">
              <li><Link href="/about" className="text-foreground/70 hover:text-primary">À Propos</Link></li>
              <li><Link href="/events" className="text-foreground/70 hover:text-primary">Événements</Link></li>
              <li><Link href="/resources" className="text-foreground/70 hover:text-primary">Ressources</Link></li>
              <li><Link href="/gallery" className="text-foreground/70 hover:text-primary">Galerie</Link></li>
              <li><Link href="/contact" className="text-foreground/70 hover:text-primary">Contact</Link></li>
            </ul>
          </div>
          <div className="lg:col-span-3">
            <h3 className="font-headline text-lg font-semibold text-primary">Contactez-nous</h3>
            <div className="mt-4 space-y-3 font-body">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-1 text-accent flex-shrink-0" />
                <p className="text-foreground/70">
                  Siège social :<br/> 3, rue Verte, 76290 Montivilliers
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-accent flex-shrink-0" />
                <a href="mailto:contact@femmesenfantsmamans.org" className="text-foreground/70 hover:text-primary">
                  contact@femmesenfantsmamans.org
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-accent flex-shrink-0" />
                <p className="text-foreground/70">
                  (Numéro de téléphone fictif)
                </p>
              </div>
            </div>
          </div>
           <div className="lg:col-span-3">
            <h3 className="font-headline text-lg font-semibold text-primary">Suivez-nous</h3>
             {/* Social media links can be added here */}
             <p className="mt-4 font-body text-foreground/70">Bientôt sur les réseaux sociaux.</p>
          </div>
        </div>
        <div className="mt-12 border-t border-border/40 pt-8 text-center text-sm font-body text-foreground/50">
          <p>&copy; {new Date().getFullYear()} FEM Support. Tous droits réservés.</p>
           <p className="mt-1">Site web conçu avec &hearts; par un développeur IA.</p>
        </div>
      </div>
    </footer>
  );
}

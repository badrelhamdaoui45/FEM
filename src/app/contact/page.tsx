import { ContactForm } from '@/components/contact-form';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="font-body">
      <header className="bg-card py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-headline tracking-tight text-primary sm:text-6xl">Contactez-nous</h1>
            <p className="mt-6 text-lg leading-8 text-foreground/80">
              Une question ? Envie de devenir bénévole ou de faire un don ? N'hésitez pas à nous écrire.
            </p>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1 space-y-8">
            <div>
              <h2 className="text-2xl font-headline text-primary mb-4">Nos Coordonnées</h2>
              <div className="space-y-4 text-foreground/80">
                <div className="flex items-start gap-4">
                  <MapPin className="h-5 w-5 mt-1 text-accent flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold">Siège social</h3>
                    <p>3, rue Verte, 76290 Montivilliers</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="h-5 w-5 mt-1 text-accent flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold">Email</h3>
                    <a href="mailto:contact@femmesenfantsmamans.org" className="hover:text-primary">
                      contact@femmesenfantsmamans.org
                    </a>
                  </div>
                </div>
                 <div className="flex items-start gap-4">
                  <Phone className="h-5 w-5 mt-1 text-accent flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold">Téléphone</h3>
                    <p>(Numéro de téléphone fictif)</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Could add a map here in the future */}
          </div>
          <div className="lg:col-span-2">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}

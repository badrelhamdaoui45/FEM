
import { DonationForm } from '@/components/donation-form';
import { Heart } from 'lucide-react';
import Image from 'next/image';

export default function DonatePage() {
  return (
    <div className="font-body">
      <header className="bg-card py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-headline tracking-tight text-primary sm:text-6xl">
              Faites un Don
            </h1>
            <p className="mt-6 text-lg leading-8 text-foreground/80">
              Votre soutien est essentiel pour nous permettre de continuer nos
              actions auprès des femmes. Chaque don compte.
            </p>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-headline text-primary mb-6">
              Pourquoi votre don est important ?
            </h2>
            <div className="space-y-4 text-foreground/80">
              <p>
                Grâce à votre générosité, nous pouvons financer des actions
                concrètes qui ont un impact direct sur la vie des femmes de
                notre communauté.
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>
                  Animer des <span className="font-semibold">groupes de parole</span> pour rompre l'isolement.
                </li>
                <li>
                  Organiser des <span className="font-semibold">ateliers et des événements</span> culturels pour renforcer le lien social.
                </li>
                <li>
                  Offrir un <span className="font-semibold">soutien matériel et logistique</span> pour les situations d'urgence.
                </li>
                <li>
                  Mener des <span className="font-semibold">campagnes de sensibilisation</span> sur des sujets cruciaux.
                </li>
              </ul>
              <p className="pt-4">
                Ensemble, nous pouvons construire une communauté plus forte et
                plus solidaire. Merci pour votre soutien précieux !
              </p>
            </div>
             <div className="relative h-64 w-full overflow-hidden rounded-xl shadow-lg mt-8">
              <Image 
                src="/A1.jpeg"
                alt="Main dans la main en signe de soutien"
                layout="fill"
                objectFit="cover"
                data-ai-hint="hands support"
              />
            </div>
          </div>
          <div className="bg-background rounded-lg">
            <DonationForm />
          </div>
        </div>
      </div>
    </div>
  );
}

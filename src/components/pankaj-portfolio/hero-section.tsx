import Image from 'next/image';
import { MapPin, BrainCircuit } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { ImagePlaceholder } from '@/lib/placeholder-images';

type HeroSectionProps = {
  name: string;
  title: string;
  subtitle: string;
  location: string;
  keyQualifications: string;
  profileImage?: ImagePlaceholder;
};

export default function HeroSection({
  name,
  title,
  subtitle,
  location,
  keyQualifications,
  profileImage,
}: HeroSectionProps) {
  return (
    <section className="w-full bg-secondary py-20 md:py-32 lg:py-40">
      <div className="container grid items-center gap-10 px-4 md:grid-cols-2 md:px-6 lg:gap-16">
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <div className="space-y-2">
            <h1 className="font-headline text-4xl font-bold tracking-tighter text-primary sm:text-5xl md:text-6xl">
              {name}
            </h1>
            <h2 className="text-xl font-medium text-accent md:text-2xl">{title}</h2>
            <p className="max-w-md text-muted-foreground">{subtitle}</p>
            <div className="flex items-center justify-center gap-2 text-muted-foreground md:justify-start">
              <MapPin className="h-4 w-4" />
              <span>{location}</span>
            </div>
          </div>
        </div>
        <div className="grid gap-10 md:grid-cols-1">
          {profileImage && (
            <div className="relative mx-auto h-96 w-96 overflow-hidden rounded-xl border-4 border-card shadow-lg md:h-[32rem] md:w-full">
              <Image
                src={profileImage.imageUrl}
                alt={profileImage.description}
                fill
                className="object-contain"
                data-ai-hint={profileImage.imageHint}
                priority
              />
            </div>
          )}
          <Card className="w-full max-w-md self-start shadow-2xl transition-transform duration-300 hover:scale-105">
            <CardHeader>
              <div className="flex items-center gap-3">
                <BrainCircuit className="h-8 w-8 text-primary" />
                <CardTitle className="font-headline text-2xl text-primary">
                  Key Qualifications
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-line text-muted-foreground">
                {keyQualifications}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
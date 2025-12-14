import { Award } from 'lucide-react';
import { certifications } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Section } from './section';
import { SectionHeading } from './section-heading';

export default function CertificationsSection() {
  return (
    <Section id="certifications">
      <SectionHeading 
        title="Certifications"
        description="A collection of my professional certifications."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, index) => (
          <Card key={index} className="flex flex-col items-center justify-center p-6 text-center transition-transform duration-300 hover:scale-105 hover:shadow-lg">
            <Award className="mb-4 h-12 w-12 text-accent" />
            <CardHeader className="p-0">
              <CardTitle className="text-lg font-bold">{cert.name}</CardTitle>
              <CardDescription>{cert.issuer}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </Section>
  );
}

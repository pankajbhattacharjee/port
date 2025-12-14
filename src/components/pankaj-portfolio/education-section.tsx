import { GraduationCap } from 'lucide-react';
import { education } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Section } from './section';
import { SectionHeading } from './section-heading';

export default function EducationSection() {
  return (
    <Section id="education">
      <SectionHeading 
        title="Education"
        description="My academic background and qualifications."
      />
      <div className="relative mx-auto max-w-3xl pl-8 before:absolute before:left-3 before:top-3 before:h-full before:w-px before:bg-border">
        {education.map((edu, index) => (
          <div key={index} className="relative mb-8">
            <div className="absolute left-[-0.8125rem] top-3 flex h-4 w-4 items-center justify-center rounded-full bg-background">
                <div className="h-3 w-3 rounded-full bg-primary" />
            </div>
            <Card className="transition-transform duration-300 hover:scale-[1.02]">
              <CardHeader>
                <div className="flex items-start justify-between">
                    <div>
                        <CardTitle className="font-headline text-xl">{edu.institution}</CardTitle>
                        <CardDescription>{edu.degree}</CardDescription>
                    </div>
                    {edu.period && (
                        <div className="whitespace-nowrap rounded-full bg-muted px-3 py-1 text-sm text-muted-foreground">
                            {edu.period}
                        </div>
                    )}
                </div>
              </CardHeader>
            </Card>
          </div>
        ))}
      </div>
    </Section>
  );
}

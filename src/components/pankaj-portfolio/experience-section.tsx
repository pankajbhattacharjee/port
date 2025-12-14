import { experience } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Section } from './section';
import { SectionHeading } from './section-heading';

export default function ExperienceSection() {
  return (
    <Section id="experience" className="bg-card">
      <SectionHeading 
        title="Experience"
        description="A timeline of my professional work and internships."
      />
      <div className="relative mx-auto max-w-3xl pl-8 before:absolute before:left-3 before:top-3 before:h-full before:w-px before:bg-border">
        {experience.map((item, index) => (
          <div key={index} className="relative mb-8">
            <div className="absolute left-[-0.8125rem] top-3 flex h-4 w-4 items-center justify-center rounded-full bg-background">
                <div className="h-3 w-3 rounded-full bg-primary" />
            </div>
            <Card className="transition-transform duration-300 hover:scale-[1.02]">
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <CardTitle className="font-headline text-xl">{item.role}</CardTitle>
                    <CardDescription>{item.company}</CardDescription>
                  </div>
                  <div className="whitespace-nowrap rounded-full bg-muted px-3 py-1 text-sm text-muted-foreground">
                    {item.period}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </Section>
  );
}

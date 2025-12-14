import { skills } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Section } from './section';
import { SectionHeading } from './section-heading';

export default function SkillsSection() {
  return (
    <Section id="skills">
      <SectionHeading 
        title="Skills"
        description="A showcase of my technical abilities and expertise."
      />
      <div className="grid gap-8 md:grid-cols-2">
        <Card className="shadow-lg transition-transform duration-300 hover:scale-105">
          <CardHeader>
            <CardTitle className="font-headline text-xl text-primary">Top Skills</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {skills.top.map((skill, index) => (
              <Badge key={index} variant="default" className="bg-primary px-4 py-2 text-base">
                {skill}
              </Badge>
            ))}
          </CardContent>
        </Card>
        <Card className="shadow-lg transition-transform duration-300 hover:scale-105">
          <CardHeader>
            <CardTitle className="font-headline text-xl text-primary">Other Skills</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {skills.other.map((skill, index) => (
              <Badge key={index} variant="secondary" className="px-3 py-1">
                {skill}
              </Badge>
            ))}
          </CardContent>
        </Card>
      </div>
    </Section>
  );
}

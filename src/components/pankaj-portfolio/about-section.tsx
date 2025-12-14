import { Section } from './section';
import { SectionHeading } from './section-heading';

type AboutSectionProps = {
  summary: string;
};

export default function AboutSection({ summary }: AboutSectionProps) {
  return (
    <Section id="about" className="bg-card">
      <SectionHeading 
        title="About Me"
      />
      <div className="mx-auto max-w-3xl">
        <p className="whitespace-pre-line text-center text-muted-foreground md:text-xl/relaxed">
          {summary}
        </p>
      </div>
    </Section>
  );
}

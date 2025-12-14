import { summarizeKeyQualifications } from '@/ai/flows/summarize-key-qualifications';
import { personalData } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Header from '@/components/pankaj-portfolio/header';
import HeroSection from '@/components/pankaj-portfolio/hero-section';
import AboutSection from '@/components/pankaj-portfolio/about-section';
import ExperienceSection from '@/components/pankaj-portfolio/experience-section';
import SkillsSection from '@/components/pankaj-portfolio/skills-section';
import CertificationsSection from '@/components/pankaj-portfolio/certifications-section';
import EducationSection from '@/components/pankaj-portfolio/education-section';
import ContactSection from '@/components/pankaj-portfolio/contact-section';

export default async function Home() {
  const keyQualifications = await summarizeKeyQualifications(personalData.summary);
  const profileImage = PlaceHolderImages.find(img => img.id === 'pankaj-profile');

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1">
        <HeroSection 
          name={personalData.name}
          title={personalData.title}
          subtitle={personalData.subtitle}
          location={personalData.location}
          keyQualifications={keyQualifications}
          profileImage={profileImage}
        />
        <AboutSection summary={personalData.summary} />
        <ExperienceSection />
        <SkillsSection />
        <CertificationsSection />
        <EducationSection />
      </main>
      <ContactSection />
    </div>
  );
}

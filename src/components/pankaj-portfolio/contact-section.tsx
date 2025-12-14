import Link from 'next/link';
import { personalData } from '@/lib/data';

export default function ContactSection() {
  return (
    <footer id="contact" className="w-full bg-secondary py-6">
      <div className="container flex flex-col items-center justify-between gap-4 px-4 md:flex-row md:px-6">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} {personalData.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          {personalData.contact.links.map((link, index) => (
            <Link
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.name}
              className="text-muted-foreground transition-colors hover:text-accent"
            >
              <link.icon className="h-6 w-6" />
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}

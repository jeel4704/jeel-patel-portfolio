import { useState } from 'react';
import { ContactSection } from './components/ContactSection';
import {
  EducationSection,
  ExperienceSection,
} from './components/ExperienceEducationSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { PROFILE } from './data/resumeData';

export function App() {
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      window.location.href = PROFILE.emailHref;
    }
  };

  return (
    <div id="top" className="min-h-screen bg-zinc-50 text-zinc-900">
      <Navbar />
      <main>
        <Hero onCopyEmail={handleCopyEmail} emailCopied={emailCopied} />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <EducationSection />
        <ContactSection onCopyEmail={handleCopyEmail} emailCopied={emailCopied} />
      </main>
      <Footer />
    </div>
  );
}

export default App;

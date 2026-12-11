import { useEffect, useState } from 'react';
import { FileText, X } from 'lucide-react';
import { MotionConfig } from 'motion/react';
import { About } from './components/About';
import { CertificateModal } from './components/CertificateModal';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactModal } from './components/ContactModal';
import { ContactSection } from './components/ContactSection';
import { Education } from './components/Education';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { SkillsSection } from './components/SkillsSection';
import type { ProjectItem } from './data/portfolio';

export default function App() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [previewCertificate, setPreviewCertificate] = useState<{
    title: string;
    subtitle: string;
    imageDataUrl: string;
  } | null>(null);
  const [contactModalState, setContactModalState] = useState<{
    open: boolean;
    subject: string;
  }>({ open: false, subject: '' });
  const [toast, setToast] = useState<{ title: string; subtitle: string } | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleOpenDemoRequest = (projectTitle: string) => {
    setContactModalState({
      open: true,
      subject: `Live Demo Request: ${projectTitle}`,
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-wine-black text-on-surface">
        <Header />

        <main className="flex-1">
          <Hero onOpenResume={() => setResumeModalOpen(true)} />
          <About />
          <Education />
          <SkillsSection />
          <ProjectsSection
            onSelectProject={(project) => setSelectedProject(project)}
            onRequestDemo={handleOpenDemoRequest}
          />
          <CertificationsSection onPreviewImage={(cert) => setPreviewCertificate(cert)} />
          <ContactSection
            onOpenContactModal={(subject = '') => setContactModalState({ open: true, subject })}
          />
        </main>

        <Footer />

        <ResumeModal
          open={resumeModalOpen}
          onClose={() => setResumeModalOpen(false)}
          onDownloaded={() =>
            setToast({
              title: 'Resume Ready',
              subtitle: 'Srishti_Navin_Resume.html',
            })
          }
        />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onRequestDemo={handleOpenDemoRequest}
        />

        <CertificateModal
          certificate={previewCertificate}
          onClose={() => setPreviewCertificate(null)}
        />

        <ContactModal
          open={contactModalState.open}
          initialSubject={contactModalState.subject}
          onClose={() => setContactModalState({ open: false, subject: '' })}
          onSuccessToast={(subtitle) =>
            setToast({
              title: 'Contact',
              subtitle,
            })
          }
        />

        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-6 right-6 z-50 max-w-sm bg-burgundy border border-champagne/50 rounded-md p-gutter-md flex items-center gap-gutter-md shadow-xl print:hidden"
          >
            <FileText className="w-[22px] h-[22px] text-champagne shrink-0" aria-hidden="true" />
            <div className="flex flex-col">
              <span className="font-body text-label-lg text-warm-ivory">{toast.title}</span>
              <span className="font-body text-body-md text-on-surface-variant">{toast.subtitle}</span>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Close notification"
              className="text-champagne hover:text-warm-ivory ml-auto cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne rounded-sm"
            >
              <X className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}

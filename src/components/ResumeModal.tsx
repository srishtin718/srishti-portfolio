import { useEffect } from 'react';
import { Download, FileText, Printer, X } from 'lucide-react';
import { CONTACT_INFO, PROJECTS, SKILLS } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  onDownloaded: () => void;
}

export function ResumeModal({ open, onClose, onDownloaded }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleDownloadResume = () => {
    const htmlResume = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Srishti Navin — Resume</title>
  <style>
    body { font-family: Georgia, serif; color: #1a1115; max-width: 760px; margin: 40px auto; padding: 0 24px; line-height: 1.55; }
    h1 { margin: 0 0 4px; font-size: 28px; color: #35131F; }
    .meta { font-family: system-ui, sans-serif; font-size: 13px; color: #5a3441; margin-bottom: 24px; }
    h2 { font-family: system-ui, sans-serif; font-size: 12px; letter-spacing: 1.5px; text-transform: uppercase; color: #A44760; border-bottom: 1px solid #e6d6dc; padding-bottom: 4px; margin-top: 24px; }
    p, li { font-family: system-ui, sans-serif; font-size: 14px; color: #2b1d22; }
    ul { padding-left: 18px; }
    li { margin-bottom: 8px; }
  </style>
</head>
<body>
  <h1>Srishti Navin</h1>
  <div class="meta">CSE (AI &amp; ML) Student · Aspiring Software Developer · ${CONTACT_INFO.location} · ${CONTACT_INFO.email} · ${CONTACT_INFO.githubUrl}</div>
  <h2>Profile</h2>
  <p>Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning at REVA University, Bengaluru, building on a Diploma in Information Technology from JSS Polytechnic for Women, Mysuru.</p>
  <h2>Education</h2>
  <ul>
    <li><strong>B.Tech CSE (AI &amp; ML)</strong> — REVA University, Bengaluru (2025 – 2029)</li>
    <li><strong>Diploma in Information Technology</strong> — JSS Polytechnic for Women, Mysuru (Completed)</li>
  </ul>
  <h2>Technical Skills</h2>
  <p><strong>Languages:</strong> ${SKILLS.filter((s) => s.category === 'languages').map((s) => s.name).join(', ')}<br/>
     <strong>Web &amp; UI:</strong> ${SKILLS.filter((s) => s.category === 'web').map((s) => s.name).join(', ')}<br/>
     <strong>Data &amp; Tools:</strong> ${SKILLS.filter((s) => s.category === 'tools').map((s) => s.name).join(', ')}</p>
  <h2>Featured Projects</h2>
  <ul>
    ${PROJECTS.map((p) => `<li><strong>${p.title}</strong> (${p.tags.join(', ')}) — ${p.summary}</li>`).join('\n    ')}
  </ul>
</body>
</html>`;

    const blob = new Blob([htmlResume], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Srishti_Navin_Resume.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    onDownloaded();
    onClose();
  };

  const handlePrint = () => {
    onDownloaded();
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-wine-black/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-burgundy border border-champagne/40 rounded-lg p-6 md:p-8 flex flex-col gap-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-champagne/20 pb-4">
          <div className="flex items-center gap-3">
            <FileText className="w-6 h-6 text-champagne shrink-0" aria-hidden="true" />
            <div>
              <h2 id="resume-modal-title" className="font-headline text-headline-md text-warm-ivory">
                Srishti Navin — Resume
              </h2>
              <p className="font-label text-label-md text-dusty-rose">
                B.Tech CSE (AI &amp; ML) · Bengaluru, India
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            className="w-10 h-10 rounded-full bg-wine-black/60 border border-champagne/25 flex items-center justify-center text-champagne hover:text-warm-ivory hover:border-champagne cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-5 text-on-surface-variant font-body text-body-md">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-label text-label-md text-champagne">
            <span>{CONTACT_INFO.email}</span>
            <span className="text-dusty-rose" aria-hidden="true">·</span>
            <a
              href={CONTACT_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-warm-ivory underline underline-offset-4"
            >
              {CONTACT_INFO.githubHandle}
            </a>
          </div>

          <div>
            <h3 className="font-label text-label-md uppercase tracking-widest text-champagne mb-2">
              Education
            </h3>
            <ul className="space-y-2">
              <li>
                <span className="text-warm-ivory font-medium">B.Tech CSE (AI &amp; ML)</span> · REVA
                University, Bengaluru <span className="text-dusty-rose tabular-nums">(2025 – 2029)</span>
              </li>
              <li>
                <span className="text-warm-ivory font-medium">Diploma in Information Technology</span>{' '}
                · JSS Polytechnic for Women, Mysuru <span className="text-dusty-rose">(Completed)</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-label text-label-md uppercase tracking-widest text-champagne mb-2">
              Core Toolkit
            </h3>
            <p className="text-warm-ivory">
              {SKILLS.map((s) => s.name).join(' · ')}
            </p>
          </div>

          <div>
            <h3 className="font-label text-label-md uppercase tracking-widest text-champagne mb-2">
              Featured Projects
            </h3>
            <ul className="space-y-2">
              {PROJECTS.map((project) => (
                <li key={project.id}>
                  <span className="text-warm-ivory font-medium">{project.title}</span> —{' '}
                  {project.summary}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-4 border-t border-champagne/20 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-wine-black/70 text-champagne border border-champagne/35 hover:border-champagne transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span className="font-body text-label-lg">Print / Save PDF</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadResume}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-rose-red text-on-primary border border-champagne/30 hover:bg-surface-container-high transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span className="font-body text-label-lg">Download Resume</span>
          </button>
        </div>
      </div>
    </div>
  );
}

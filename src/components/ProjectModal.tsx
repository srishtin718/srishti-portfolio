import { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, GitBranch, X } from 'lucide-react';
import { CONTACT_INFO, type ProjectItem } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onRequestDemo: (projectTitle: string) => void;
}

export function ProjectModal({ project, onClose, onRequestDemo }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-wine-black/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-burgundy border border-champagne/40 rounded-lg overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative border-b border-champagne/20 bg-surface-container-low">
          <ResilientImage
            src={project.imageUrl}
            alt={project.imageAlt}
            className="w-full aspect-video object-cover"
            fallbackTitle={project.title}
            fallbackSubtitle={project.kicker}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project case study"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-wine-black/85 border border-champagne/40 flex items-center justify-center text-champagne hover:text-warm-ivory cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 md:p-8 flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-label text-label-md uppercase tracking-widest text-dusty-rose">
              {project.kicker} · {project.year}
            </span>
            <span className="font-label text-label-md text-champagne">{project.role}</span>
          </div>

          <h2 id="project-modal-title" className="font-headline text-headline-md text-warm-ivory">
            {project.title}
          </h2>

          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            {project.summary}
          </p>

          <div className="bg-wine-black/55 rounded-md border border-champagne/20 p-4 flex flex-col gap-2">
            <span className="font-label text-label-sm uppercase tracking-wider text-champagne">
              Architecture Note
            </span>
            <p className="font-body text-body-md text-warm-ivory">{project.architectureNote}</p>
          </div>

          <div>
            <h3 className="font-label text-label-md uppercase tracking-widest text-dusty-rose mb-3">
              Key Capabilities
            </h3>
            <ul className="space-y-2">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 font-body text-body-md text-on-surface-variant"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-champagne shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-champagne/20 flex flex-wrap items-center justify-between gap-4">
            <span className="font-label text-label-md text-champagne">
              {project.tags.join(' · ')}
            </span>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-wine-black/70 text-champagne border border-champagne/35 hover:border-champagne transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              >
                <GitBranch className="w-4 h-4" aria-hidden="true" />
                <span className="font-body text-label-lg">GitHub</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestDemo(project.title);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-rose-red text-on-primary border border-champagne/30 hover:bg-surface-container-high transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              >
                <span className="font-body text-label-lg">Request Live Demo</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { ArrowUpRight, Layers } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onRequestDemo: (projectTitle: string) => void;
}

export function ProjectsSection({ onSelectProject, onRequestDemo }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="scroll-mt-20 py-section-sm md:py-section-lg border-b border-champagne/15"
    >
      <Reveal className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md uppercase tracking-widest text-dusty-rose">
            Selected Work
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-warm-ivory">
            Featured Projects
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="h-full bg-burgundy rounded-lg border border-champagne/25 overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-champagne/55"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Inspect ${project.title} details`}
                  className="block w-full text-left relative overflow-hidden border-b border-champagne/20 bg-surface-container-low cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                >
                  <ResilientImage
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    className="w-full aspect-video object-cover transition-transform duration-300 group-hover:scale-105"
                    fallbackTitle={project.title}
                    fallbackSubtitle={project.kicker}
                  />
                </button>
                <div className="p-gutter-xl flex flex-col gap-gutter-md">
                  <header className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md uppercase tracking-widest text-dusty-rose">
                      {project.kicker}
                    </span>
                    <h3 className="font-headline text-headline-md text-warm-ivory">
                      {project.title}
                    </h3>
                  </header>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {project.summary}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-gutter-xs font-label text-label-md text-champagne">
                    {project.tags.map((tag, idx) => (
                      <span key={tag} className="inline-flex items-center gap-2">
                        {idx > 0 && (
                          <span className="text-dusty-rose" aria-hidden="true">
                            ·
                          </span>
                        )}
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <footer className="px-gutter-xl py-gutter-lg border-t border-champagne/15 flex flex-wrap items-center justify-between gap-gutter-md">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="inline-flex items-center gap-gutter-xs text-warm-ivory font-body text-label-lg hover:text-champagne transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne rounded-sm"
                >
                  <Layers className="w-[17px] h-[17px] text-dusty-rose" aria-hidden="true" />
                  <span>Case Study</span>
                </button>

                <button
                  type="button"
                  onClick={() => onRequestDemo(project.title)}
                  className="inline-flex items-center gap-gutter-xs text-champagne font-body text-label-lg hover:text-warm-ivory transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne rounded-sm"
                >
                  <span>Request Live Demo</span>
                  <ArrowUpRight className="w-[18px] h-[18px]" aria-hidden="true" />
                </button>
              </footer>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

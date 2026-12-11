import { Award, GraduationCap } from 'lucide-react';
import { Reveal } from './Reveal';

export function Education() {
  return (
    <section
      id="education"
      className="scroll-mt-20 py-section-sm md:py-section-lg border-b border-champagne/15"
    >
      <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <Reveal>
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase tracking-widest text-dusty-rose">
              Academic Journey
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-warm-ivory">
              Education
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {/* B.Tech Card */}
            <article className="h-full bg-burgundy rounded-lg border border-champagne/25 p-gutter-xl flex flex-col justify-between gap-gutter-lg transition-all duration-200 hover:-translate-y-1 hover:border-champagne/50">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-md">
                  <span className="font-label text-label-md text-champagne tabular-nums">
                    2025 – 2029
                  </span>
                  <GraduationCap className="w-6 h-6 text-dusty-rose" aria-hidden="true" />
                </div>
                <header className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-headline-md text-warm-ivory">
                    B.Tech CSE (AI &amp; ML)
                  </h3>
                  <p className="font-title text-title-md text-dusty-rose">
                    REVA University, Bengaluru
                  </p>
                </header>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Undergraduate specialization in Artificial Intelligence and Machine Learning,
                  strengthening core computer science theory, data structures, and intelligent
                  systems design.
                </p>
              </div>
              <div className="pt-gutter-md border-t border-champagne/15 flex items-center gap-gutter-sm">
                <span className="font-label text-label-md text-champagne">
                  Bachelor of Technology
                </span>
              </div>
            </article>

            {/* Diploma Card */}
            <article className="h-full bg-burgundy rounded-lg border border-champagne/25 p-gutter-xl flex flex-col justify-between gap-gutter-lg transition-all duration-200 hover:-translate-y-1 hover:border-champagne/50">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-md">
                  <span className="font-label text-label-md text-champagne">Completed</span>
                  <Award className="w-6 h-6 text-dusty-rose" aria-hidden="true" />
                </div>
                <header className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-headline-md text-warm-ivory">
                    Diploma in Information Technology
                  </h3>
                  <p className="font-title text-title-md text-dusty-rose">
                    JSS Polytechnic for Women, Mysuru
                  </p>
                </header>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Built a hands-on engineering foundation across programming languages, relational
                  databases, web technologies, and practical software project delivery.
                </p>
              </div>
              <div className="pt-gutter-md border-t border-champagne/15 flex items-center gap-gutter-sm">
                <span className="font-label text-label-md text-champagne">Technical Diploma</span>
              </div>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

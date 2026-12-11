import { BrainCircuit, Layers } from 'lucide-react';
import { Reveal } from './Reveal';

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 py-section-sm md:py-section-lg bg-burgundy/35 border-b border-champagne/15"
    >
      <div className="max-w-[1200px] mx-auto px-gutter-lg">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Left Column: Section Identity & Editorial Statement */}
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <span className="font-label text-label-md uppercase tracking-widest text-dusty-rose">
                About Me
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-warm-ivory text-balance">
                Engineering clarity at the intersection of software &amp; intelligence.
              </h2>
              <div className="w-16 h-px bg-champagne/50 mt-gutter-xs" aria-hidden="true" />
            </div>

            {/* Right Column: Narrative & Core Pillars */}
            <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <p className="font-body text-body-lg text-warm-ivory text-pretty">
                I am Srishti Navin, a Computer Science Engineering student specializing in Artificial
                Intelligence and Machine Learning at REVA University, Bengaluru. Building on a
                strong technical diploma in Information Technology, I approach software development
                with both structured engineering discipline and creative curiosity.
              </p>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                From designing real-time campus utility platforms like LabSlot to architecting
                dependable Online Examination Systems, I enjoy translating complex requirements into
                intuitive, accessible interfaces backed by clean data models.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm">
                <div className="p-gutter-lg rounded-md bg-burgundy border border-champagne/20 flex flex-col gap-gutter-xs">
                  <BrainCircuit className="w-[22px] h-[22px] text-champagne" aria-hidden="true" />
                  <h3 className="font-title text-title-md text-warm-ivory">AI &amp; ML Focus</h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    Exploring machine learning foundations, algorithmic problem solving, and
                    intelligent automation.
                  </p>
                </div>
                <div className="p-gutter-lg rounded-md bg-burgundy border border-champagne/20 flex flex-col gap-gutter-xs">
                  <Layers className="w-[22px] h-[22px] text-champagne" aria-hidden="true" />
                  <h3 className="font-title text-title-md text-warm-ivory">Full-Stack Craft</h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    Building responsive web interfaces with React, JavaScript, SQL, and thoughtful
                    visual hierarchy.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import { ArrowDown, Download } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_ASSETS } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const handleExploreClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById('projects');
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      className="scroll-mt-20 relative overflow-hidden py-section-sm md:py-section-lg border-b border-champagne/15"
    >
      <div className="max-w-[1200px] mx-auto px-gutter-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Left Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col gap-gutter-lg"
          >
            <div className="inline-flex items-center self-start px-gutter-md py-1.5 rounded-full bg-burgundy/80 border border-champagne/25">
              <span className="font-label text-label-md uppercase tracking-widest text-dusty-rose">
                CSE | AI &amp; ML STUDENT
              </span>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <p className="font-headline text-headline-md text-champagne">
                Hello, I&apos;m Srishti Navin.
              </p>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-warm-ivory text-balance">
                Creating. Coding. Innovating.
              </h1>
            </div>

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Aspiring Software Developer | Exploring AI &amp; Machine Learning.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <a
                href="#projects"
                onClick={handleExploreClick}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-rose-red text-on-primary border border-champagne/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-surface-container-high hover:border-champagne/60 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              >
                <span className="font-body text-label-lg">Explore My Work</span>
                <ArrowDown className="w-[18px] h-[18px]" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-burgundy/60 text-champagne border border-champagne/40 transition-all duration-200 hover:-translate-y-0.5 hover:bg-burgundy hover:border-champagne whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              >
                <Download className="w-[18px] h-[18px]" aria-hidden="true" />
                <span className="font-body text-label-lg">Download Resume</span>
              </button>
            </div>
          </motion.div>

          {/* Right Editorial Portrait Composition */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[380px] p-gutter-md">
              <div
                className="absolute -inset-6 burgundy-radial-glow rounded-xl pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative rounded-lg p-2 bg-burgundy/50 border border-champagne/40">
                <div className="relative overflow-hidden rounded-md border border-champagne/25 bg-surface-container-low">
                  <ResilientImage
                    src={PORTFOLIO_ASSETS.portraitUrl}
                    alt="Portrait of Srishti Navin in a red outfit"
                    className="w-full aspect-[3/4] object-cover object-top"
                    fallbackTitle="Srishti Navin"
                    fallbackSubtitle="CSE · AI & ML"
                  />
                  <div
                    className="absolute inset-0 portrait-vignette pointer-events-none"
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-gutter-sm px-gutter-md py-gutter-sm rounded-md bg-wine-black/80 backdrop-blur-md border border-champagne/20 flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-md text-champagne">BENGALURU, INDIA</span>
                  <span className="font-label text-label-md text-dusty-rose">AI &amp; ML</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

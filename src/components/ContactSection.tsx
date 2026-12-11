import { ArrowUpRight, Mail, MessageSquare } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolio';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  onOpenContactModal: (subject?: string) => void;
}

export function ContactSection({ onOpenContactModal }: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="scroll-mt-20 py-section-sm md:py-section-lg relative overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-gutter-lg">
        <Reveal>
          <div className="bg-burgundy rounded-xl border border-champagne/30 p-gutter-xl md:p-section-sm flex flex-col gap-gutter-xl relative overflow-hidden">
            <div
              className="absolute -right-24 -top-24 w-72 h-72 burgundy-radial-glow pointer-events-none"
              aria-hidden="true"
            />

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md max-w-2xl">
                <span className="font-label text-label-md uppercase tracking-widest text-dusty-rose">
                  Connect
                </span>
                <h2 className="font-display text-display-md-mobile md:text-display-md text-warm-ivory text-balance">
                  Let&apos;s Create Something Extraordinary.
                </h2>
                <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                  Open to software development internships, AI &amp; ML research collaborations, and
                  thoughtful engineering projects.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onOpenContactModal()}
                className="inline-flex items-center justify-center gap-gutter-sm self-start md:self-end px-gutter-lg py-3 rounded-full bg-rose-red text-on-primary border border-champagne/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-surface-container-high hover:border-champagne/60 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              >
                <MessageSquare className="w-[18px] h-[18px]" aria-hidden="true" />
                <span className="font-body text-label-lg">Send Inquiry</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-wine-black/70 rounded-md border border-champagne/25 p-gutter-lg flex flex-col gap-gutter-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-surface-container-high hover:border-champagne/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              >
                <div className="flex items-center justify-between gap-gutter-md">
                  <span className="font-title text-title-md text-warm-ivory">GitHub</span>
                  <ArrowUpRight className="w-5 h-5 text-champagne" aria-hidden="true" />
                </div>
                <p className="font-body text-body-md text-on-surface-variant">
                  Repositories, codebases &amp; experiments
                </p>
                <span className="font-label text-label-md text-champagne mt-auto">
                  {CONTACT_INFO.githubHandle}
                </span>
              </a>

              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-wine-black/70 rounded-md border border-champagne/25 p-gutter-lg flex flex-col gap-gutter-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-surface-container-high hover:border-champagne/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              >
                <div className="flex items-center justify-between gap-gutter-md">
                  <span className="font-title text-title-md text-warm-ivory">LinkedIn</span>
                  <ArrowUpRight className="w-5 h-5 text-champagne" aria-hidden="true" />
                </div>
                <p className="font-body text-body-md text-on-surface-variant">
                  Academic &amp; professional profile
                </p>
                <span className="font-label text-label-md text-dusty-rose mt-auto">
                  Connect professionally
                </span>
              </a>

              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="bg-wine-black/70 rounded-md border border-champagne/25 p-gutter-lg flex flex-col gap-gutter-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-surface-container-high hover:border-champagne/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              >
                <div className="flex items-center justify-between gap-gutter-md">
                  <span className="font-title text-title-md text-warm-ivory">Email</span>
                  <Mail className="w-5 h-5 text-champagne" aria-hidden="true" />
                </div>
                <p className="font-body text-body-md text-on-surface-variant">
                  Direct message &amp; inquiries
                </p>
                <span className="font-label text-label-md text-champagne mt-auto truncate">
                  {CONTACT_INFO.email}
                </span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

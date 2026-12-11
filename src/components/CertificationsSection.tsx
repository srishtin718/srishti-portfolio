import { useEffect, useRef, useState } from 'react';
import { Award, BadgeCheck, Code2, Eye, Globe, Trash2, Upload } from 'lucide-react';
import { CERTIFICATION_SLOTS, type CertificationSlot } from '../data/portfolio';
import { Reveal } from './Reveal';

const STORAGE_KEY = 'srishti_portfolio_certificates_v1';

function CertIcon({ name }: { name: CertificationSlot['iconName'] }) {
  const cls = 'w-7 h-7 text-champagne';
  switch (name) {
    case 'award':
      return <Award className={cls} aria-hidden="true" />;
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'globe':
      return <Globe className={cls} aria-hidden="true" />;
  }
}

interface CertificationsSectionProps {
  onPreviewImage: (cert: { title: string; subtitle: string; imageDataUrl: string }) => void;
}

export function CertificationsSection({ onPreviewImage }: CertificationsSectionProps) {
  const [uploadedImages, setUploadedImages] = useState<Record<string, string>>({});
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setUploadedImages(JSON.parse(saved));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const persistImages = (next: Record<string, string>) => {
    setUploadedImages(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  };

  const handleFileChange = (certId: string, file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        persistImages({ ...uploadedImages, [certId]: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemove = (certId: string) => {
    const next = { ...uploadedImages };
    delete next[certId];
    persistImages(next);
  };

  return (
    <section
      id="certifications"
      className="scroll-mt-20 py-section-sm md:py-section-lg bg-burgundy/30 border-b border-champagne/15"
    >
      <Reveal className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md uppercase tracking-widest text-dusty-rose">
            Credentials
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-warm-ivory">
            Certifications
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {CERTIFICATION_SLOTS.map((cert) => {
            const uploaded = uploadedImages[cert.id];
            return (
              <article
                key={cert.id}
                className="h-full bg-burgundy rounded-lg border border-champagne/25 p-gutter-lg flex flex-col justify-between gap-gutter-md transition-all duration-200 hover:-translate-y-1 hover:border-champagne/50"
              >
                <div className="flex flex-col gap-gutter-md">
                  <input
                    ref={(el) => {
                      fileInputRefs.current[cert.id] = el;
                    }}
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    aria-label={`Upload certificate image for ${cert.title}`}
                    onChange={(e) => handleFileChange(cert.id, e.target.files?.[0])}
                  />

                  {uploaded ? (
                    <div className="relative w-full aspect-[16/10] rounded-md border border-champagne/40 bg-wine-black/70 overflow-hidden group">
                      <img
                        src={uploaded}
                        alt={`${cert.title} certificate`}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-wine-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            onPreviewImage({
                              title: cert.title,
                              subtitle: cert.subtitle,
                              imageDataUrl: uploaded,
                            })
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-red text-warm-ivory font-label text-label-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                        >
                          <Eye className="w-4 h-4" aria-hidden="true" />
                          <span>View</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemove(cert.id)}
                          aria-label={`Remove ${cert.title} certificate image`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-wine-black border border-champagne/40 text-champagne font-label text-label-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => fileInputRefs.current[cert.id]?.click()}
                      className="w-full aspect-[16/10] rounded-md border border-dashed border-champagne/35 bg-wine-black/70 flex flex-col items-center justify-center gap-gutter-xs p-gutter-md text-center transition-colors duration-200 hover:border-champagne/70 hover:bg-wine-black/90 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                    >
                      <CertIcon name={cert.iconName} />
                      <span className="font-label text-label-md text-champagne">
                        Certificate Image Slot
                      </span>
                      <span className="font-body text-body-md text-on-surface-variant">
                        {cert.slotPrompt}
                      </span>
                      <span className="inline-flex items-center gap-1.5 mt-1 font-label text-label-sm text-dusty-rose">
                        <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Click to attach image</span>
                      </span>
                    </button>
                  )}

                  <header className="flex flex-col gap-gutter-xs">
                    <h3 className="font-title text-title-lg text-warm-ivory">{cert.title}</h3>
                    <p className="font-label text-label-md text-dusty-rose">{cert.subtitle}</p>
                  </header>
                </div>

                <div className="pt-gutter-sm border-t border-champagne/15 flex items-center justify-between">
                  <span className="font-label text-label-md text-champagne">
                    {uploaded ? 'Credential Attached' : 'Credential Ready'}
                  </span>
                  <BadgeCheck className="w-[18px] h-[18px] text-champagne" aria-hidden="true" />
                </div>
              </article>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}

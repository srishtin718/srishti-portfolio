import { useEffect } from 'react';
import { X } from 'lucide-react';

interface CertificateModalProps {
  certificate: { title: string; subtitle: string; imageDataUrl: string } | null;
  onClose: () => void;
}

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  useEffect(() => {
    if (!certificate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [certificate, onClose]);

  if (!certificate) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-wine-black/90 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-burgundy border border-champagne/40 rounded-lg overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-champagne/20">
          <div>
            <h2 id="certificate-modal-title" className="font-title text-title-lg text-warm-ivory">
              {certificate.title}
            </h2>
            <p className="font-label text-label-md text-dusty-rose">{certificate.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate lightbox"
            className="w-10 h-10 rounded-full bg-wine-black/70 border border-champagne/30 flex items-center justify-center text-champagne hover:text-warm-ivory cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
        <div className="p-4 bg-wine-black/60 flex items-center justify-center">
          <img
            src={certificate.imageDataUrl}
            alt={certificate.title}
            className="max-h-[75vh] w-auto object-contain rounded-md"
          />
        </div>
      </div>
    </div>
  );
}

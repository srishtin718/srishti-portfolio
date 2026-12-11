import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Mail, Send, X } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolio';

interface ContactModalProps {
  open: boolean;
  initialSubject?: string;
  onClose: () => void;
  onSuccessToast: (message: string) => void;
}

export function ContactModal({
  open,
  initialSubject = '',
  onClose,
  onSuccessToast,
}: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(initialSubject);
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setSubject(initialSubject);
  }, [initialSubject]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      onSuccessToast(`Email: ${CONTACT_INFO.email}`);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || 'Portfolio Inquiry — Srishti Navin'
    );
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${mailSubject}&body=${mailBody}`;
    onSuccessToast('Mail draft prepared for Srishti Navin');
    setName('');
    setEmail('');
    setMessage('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-wine-black/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-burgundy border border-champagne/40 rounded-lg p-6 md:p-8 flex flex-col gap-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-champagne/20 pb-4">
          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 text-champagne shrink-0" aria-hidden="true" />
            <div>
              <h2 id="contact-modal-title" className="font-headline text-headline-md text-warm-ivory">
                Send Inquiry
              </h2>
              <p className="font-label text-label-md text-dusty-rose">{CONTACT_INFO.email}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="w-10 h-10 rounded-full bg-wine-black/60 border border-champagne/25 flex items-center justify-center text-champagne hover:text-warm-ivory cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="inquiry-name" className="font-label text-label-md text-champagne">
              Your Name
            </label>
            <input
              id="inquiry-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Sharma"
              className="w-full rounded-md bg-wine-black/75 border border-champagne/25 px-3.5 py-2.5 font-body text-body-md text-warm-ivory placeholder:text-outline focus:outline-none focus:border-champagne"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="inquiry-email" className="font-label text-label-md text-champagne">
              Your Email
            </label>
            <input
              id="inquiry-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@company.com"
              className="w-full rounded-md bg-wine-black/75 border border-champagne/25 px-3.5 py-2.5 font-body text-body-md text-warm-ivory placeholder:text-outline focus:outline-none focus:border-champagne"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="inquiry-subject" className="font-label text-label-md text-champagne">
              Topic
            </label>
            <input
              id="inquiry-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Internship / Collaboration / Live Demo"
              className="w-full rounded-md bg-wine-black/75 border border-champagne/25 px-3.5 py-2.5 font-body text-body-md text-warm-ivory placeholder:text-outline focus:outline-none focus:border-champagne"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="inquiry-message" className="font-label text-label-md text-champagne">
              Message
            </label>
            <textarea
              id="inquiry-message"
              required
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share details about the opportunity or project..."
              className="w-full rounded-md bg-wine-black/75 border border-champagne/25 px-3.5 py-2.5 font-body text-body-md text-warm-ivory placeholder:text-outline focus:outline-none focus:border-champagne resize-none"
            />
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-wine-black/70 border border-champagne/30 text-champagne hover:border-champagne transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span className="font-label text-label-md">Email Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span className="font-label text-label-md">Copy Email</span>
                </>
              )}
            </button>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-rose-red text-on-primary border border-champagne/30 hover:bg-surface-container-high transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span className="font-body text-label-lg">Open Mail Draft</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

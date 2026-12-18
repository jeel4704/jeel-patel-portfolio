import { useState } from 'react';
import { Check, Copy, Download, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/resumeData';

interface ContactSectionProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
}

export function ContactSection({ onCopyEmail, emailCopied }: ContactSectionProps) {
  const [phoneCopied, setPhoneCopied] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.phone);
      setPhoneCopied(true);
      window.setTimeout(() => setPhoneCopied(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <section id="contact" className="py-10 sm:py-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            Get In Touch
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            Contact
          </h2>
        </div>

        <div className="mt-6 rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 border-b border-zinc-100 pb-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <img
                src={PROFILE.photo}
                alt={PROFILE.name}
                className="h-16 w-16 rounded-2xl border border-zinc-200 object-cover object-top"
              />
              <div>
                <h3 className="font-display text-xl font-bold text-zinc-900">{PROFILE.name}</h3>
                <p className="text-sm text-zinc-500">{PROFILE.role}</p>
              </div>
            </div>

            <a
              href={PROFILE.resumeUrl}
              download="Jeel_Patel_DotNet_Full_Stack_Resume.pdf"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-zinc-900 px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-zinc-700"
            >
              <Download className="h-4 w-4" />
              Download Resume (PDF)
            </a>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {/* Email */}
            <div className="flex items-center justify-between gap-2 rounded-2xl border border-zinc-200/80 bg-zinc-50 px-4 py-3.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-zinc-400" />
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Email
                  </span>
                  <a
                    href={PROFILE.emailHref}
                    className="block truncate text-xs font-medium text-zinc-900 hover:underline sm:text-sm"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={onCopyEmail}
                className="cursor-pointer rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-[11px] font-medium text-zinc-600 hover:text-zinc-900"
                aria-label="Copy email"
              >
                {emailCopied ? (
                  <span className="inline-flex items-center gap-1 text-emerald-600">
                    <Check className="h-3 w-3" /> Copied
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1">
                    <Copy className="h-3 w-3" /> Copy
                  </span>
                )}
              </button>
            </div>

            {/* Phone */}
            <div className="flex items-center justify-between gap-2 rounded-2xl border border-zinc-200/80 bg-zinc-50 px-4 py-3.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-zinc-400" />
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Phone
                  </span>
                  <a
                    href={PROFILE.phoneHref}
                    className="block truncate text-xs font-medium text-zinc-900 hover:underline sm:text-sm"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyPhone}
                className="cursor-pointer rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-[11px] font-medium text-zinc-600 hover:text-zinc-900"
                aria-label="Copy phone"
              >
                {phoneCopied ? (
                  <span className="inline-flex items-center gap-1 text-emerald-600">
                    <Check className="h-3 w-3" /> Copied
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1">
                    <Copy className="h-3 w-3" /> Copy
                  </span>
                )}
              </button>
            </div>

            {/* Location */}
            <div className="flex items-center justify-between gap-2 rounded-2xl border border-zinc-200/80 bg-zinc-50 px-4 py-3.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-zinc-400" />
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Location
                  </span>
                  <span className="block truncate text-xs font-medium text-zinc-900 sm:text-sm">
                    {PROFILE.location}
                  </span>
                </div>
              </div>
              <span className="shrink-0 font-mono text-[11px] text-zinc-500">
                {PROFILE.timezone}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

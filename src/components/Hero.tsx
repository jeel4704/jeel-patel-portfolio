import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Clock,
  Code2,
  Copy,
  Download,
  MapPin,
} from 'lucide-react';
import { PROFILE } from '../data/resumeData';

interface HeroProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
}

const CORE_STACK = [
  'JavaScript (ES6+)',
  'TypeScript',
  'React.js',
  'Node.js',
  'ASP.NET Core',
  'SQL Server',
  'MongoDB',
];

export function Hero({ onCopyEmail, emailCopied }: HeroProps) {
  const [istTime, setIstTime] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setIstTime(formatted);
      } catch {
        setIstTime('IST');
      }
    };

    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="about" className="pt-8 pb-8 sm:pt-12 sm:pb-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Bento Tile 1: Main Intro */}
          <div className="flex flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-8">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Open to Full Stack Opportunities
              </div>

              <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl sm:leading-[1.08]">
                Hi, I&apos;m {PROFILE.name}.
                <span className="mt-1.5 block text-xl font-bold text-zinc-500 sm:text-2xl">
                  {PROFILE.role}
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
                {PROFILE.summary}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-700"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm font-semibold text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-100"
              >
                Let&apos;s Talk
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm text-zinc-600 transition-colors hover:border-zinc-300 hover:bg-zinc-50"
              >
                {emailCopied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" />
                    <span className="text-emerald-600">Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{PROFILE.email}</span>
                    <span className="sm:hidden">Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Bento Tile 2: Professional Portrait */}
          <div className="relative min-h-[300px] overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm lg:col-span-4">
            <img
              src={PROFILE.photo}
              alt={`${PROFILE.name} — ${PROFILE.role}`}
              className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-5">
              <div className="font-display text-base font-bold text-white">{PROFILE.name}</div>
              <div className="font-mono text-xs text-zinc-200">{PROFILE.location}</div>
            </div>
          </div>

          {/* Bento Tile 3: Location & Timezone */}
          <div className="flex flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm lg:col-span-4">
            <div className="flex items-center justify-between text-xs text-zinc-500">
              <span className="inline-flex items-center gap-1.5 font-mono uppercase tracking-wider">
                <MapPin className="h-3.5 w-3.5" />
                Location
              </span>
              <span className="inline-flex items-center gap-1 font-mono">
                <Clock className="h-3.5 w-3.5" />
                {istTime || 'IST'}
              </span>
            </div>
            <div className="mt-4">
              <div className="font-display text-lg font-bold text-zinc-900">
                Ahmedabad, Gujarat
              </div>
              <div className="font-mono text-xs text-zinc-500">{PROFILE.timezone}</div>
            </div>
          </div>

          {/* Bento Tile 4: Current Role */}
          <div className="flex flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm lg:col-span-4">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-500">
              <Briefcase className="h-3.5 w-3.5 text-emerald-600" />
              Currently
            </div>
            <div className="mt-4">
              <div className="font-display text-lg font-bold text-zinc-900">
                {PROFILE.role}
              </div>
              <div className="text-xs text-zinc-600">Qubics Infotech · Jun 2025 – Present</div>
            </div>
          </div>

          {/* Bento Tile 5: Core Stack */}
          <div className="flex flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm lg:col-span-4">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-500">
              <Code2 className="h-3.5 w-3.5" />
              Core Stack
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {CORE_STACK.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { PROFILE } from '../data/resumeData';

export function Footer() {
  return (
    <footer className="border-t border-zinc-200/80 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-3 px-4 text-xs text-zinc-500 sm:flex-row sm:items-center sm:px-6">
        <span>
          {PROFILE.name} · {PROFILE.role} · {PROFILE.location}
        </span>

        <div className="flex items-center gap-4">
          <a href="#top" className="hover:text-zinc-900">
            Home
          </a>
          <a href="#projects" className="hover:text-zinc-900">
            Work
          </a>
          <a href="#experience" className="hover:text-zinc-900">
            Experience
          </a>
          <a
            href={PROFILE.resumeUrl}
            download="Jeel_Patel_DotNet_Full_Stack_Resume.pdf"
            className="hover:text-zinc-900"
          >
            Resume
          </a>
        </div>
      </div>
    </footer>
  );
}

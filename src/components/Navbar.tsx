import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/resumeData';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('about');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const offsets = NAV_LINKS.map(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return { id, top: Infinity };
        return { id, top: Math.abs(el.getBoundingClientRect().top - 130) };
      });
      const closest = offsets.reduce((min, cur) => (cur.top < min.top ? cur : min), offsets[0]);
      if (closest) setActiveId(closest.id);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-3 z-40 px-4 sm:px-6">
      <div className="mx-auto flex max-w-5xl items-center justify-between rounded-2xl border border-zinc-200/90 bg-white/90 px-3.5 py-2.5 shadow-lg shadow-black/5 backdrop-blur-xl">
        <a href="#top" className="flex items-center gap-2.5">
          <img
            src={PROFILE.photo}
            alt={PROFILE.name}
            className="h-8 w-8 rounded-full border border-zinc-200 object-cover object-top"
          />
          <div className="leading-tight">
            <span className="block font-display text-sm font-bold text-zinc-900">
              {PROFILE.name}
            </span>
            <span className="block font-mono text-[10px] text-zinc-500">.NET Full Stack</span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className={`cursor-pointer rounded-xl px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-zinc-900 text-white'
                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PROFILE.resumeUrl}
            download="Jeel_Patel_DotNet_Full_Stack_Resume.pdf"
            className="hidden items-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-700 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="cursor-pointer rounded-xl border border-zinc-200 p-2 text-zinc-700 md:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-5xl rounded-2xl border border-zinc-200 bg-white/95 p-3 shadow-xl backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className="cursor-pointer rounded-xl px-3 py-2 text-left text-sm font-medium text-zinc-700 hover:bg-zinc-100"
              >
                {link.label}
              </button>
            ))}
            <a
              href={PROFILE.resumeUrl}
              download="Jeel_Patel_DotNet_Full_Stack_Resume.pdf"
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

import {
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  Layout,
  ShieldCheck,
  Users,
  Wrench,
} from 'lucide-react';
import { SKILL_GROUPS } from '../data/resumeData';

const GROUP_ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  frontend: Layout,
  backend: Cpu,
  databases: Database,
  'architecture-security': ShieldCheck,
  'testing-quality': CheckCircle2,
  'tools-ai': Wrench,
  'soft-skills': Users,
};

export function SkillsSection() {
  return (
    <section id="skills" className="py-10 sm:py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              Capabilities
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              Tech Stack &amp; Skills
            </h2>
          </div>
          <p className="text-xs text-zinc-500">
            End-to-end delivery across React.js, TypeScript, Node.js, ASP.NET Core &amp; SQL
          </p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {SKILL_GROUPS.map((group) => {
            const Icon = GROUP_ICONS[group.id] ?? Code2;
            return (
              <div
                key={group.id}
                className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm transition-colors hover:border-zinc-300"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-700">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-base font-bold text-zinc-900">{group.label}</h3>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

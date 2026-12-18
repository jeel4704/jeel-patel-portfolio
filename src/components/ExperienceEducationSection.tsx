import { Award, Briefcase, CheckCircle2, GraduationCap } from 'lucide-react';
import { EDUCATION, EXPERIENCES } from '../data/resumeData';

export function ExperienceSection() {
  return (
    <section id="experience" className="py-10 sm:py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">Journey</span>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            Work Experience
          </h2>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {EXPERIENCES.map((exp) => (
            <div
              key={exp.id}
              className="flex flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-700">
                    <Briefcase className="h-3 w-3 text-emerald-600" />
                    {exp.period}
                  </span>
                  {exp.location && (
                    <span className="font-mono text-xs text-zinc-500">{exp.location}</span>
                  )}
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-zinc-900">{exp.role}</h3>
                <div className="text-sm font-medium text-zinc-500">{exp.company}</div>

                <ul className="mt-4 space-y-2">
                  {exp.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-600 sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-zinc-100 pt-4">
                {exp.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] text-zinc-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EducationSection() {
  return (
    <section id="education" className="py-10 sm:py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            Academic Background
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            Education
          </h2>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {EDUCATION.map((edu) => (
            <div
              key={edu.id}
              className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-700">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <span className="font-mono text-xs text-zinc-500">{edu.period}</span>
              </div>

              <h3 className="mt-4 font-display text-lg font-bold text-zinc-900">{edu.degree}</h3>
              <p className="mt-1 text-sm text-zinc-600">{edu.institution}</p>

              <div className="mt-4 inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-700">
                <Award className="h-3.5 w-3.5" />
                CGPA: {edu.cgpa}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

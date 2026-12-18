import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/resumeData';

export function ProjectsSection() {
  const [filter, setFilter] = useState<'All' | 'Full-Stack' | 'Frontend'>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

  return (
    <section id="projects" className="py-10 sm:py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              Selected Work
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              Projects
            </h2>
          </div>

          <div className="flex gap-1.5">
            {(['All', 'Full-Stack', 'Frontend'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  filter === tab
                    ? 'bg-zinc-900 text-white'
                    : 'border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {visibleProjects.map((project, idx) => (
            <article
              key={project.id}
              className={`group flex flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm transition-all hover:border-zinc-300 ${
                idx === 0 && filter === 'All' ? 'md:col-span-2' : ''
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-700">
                        {project.category}
                      </span>
                      <span className="font-mono text-xs text-zinc-500">{project.scope}</span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold text-zinc-900 sm:text-2xl">
                      {project.title}{' '}
                      <span className="font-normal text-zinc-500">— {project.subtitle}</span>
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-900 hover:text-white"
                  >
                    Details
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-zinc-600">{project.summary}</p>

                <ul className="mt-4 space-y-2">
                  {project.highlights.slice(0, 3).map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-600 sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-zinc-100 pt-4">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-zinc-200 bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-700">
                  {selectedProject.category} · {selectedProject.scope}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-2.5 font-display text-2xl font-bold text-zinc-900"
                >
                  {selectedProject.title} — {selectedProject.subtitle}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="cursor-pointer rounded-xl border border-zinc-200 p-2 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
                aria-label="Close project modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-zinc-600">{selectedProject.summary}</p>

            <h4 className="mt-6 font-mono text-xs uppercase tracking-wider text-zinc-500">
              Key Contributions
            </h4>
            <ul className="mt-3 space-y-2.5">
              {selectedProject.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-1.5 border-t border-zinc-200 pt-4">
              {selectedProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs font-medium text-zinc-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

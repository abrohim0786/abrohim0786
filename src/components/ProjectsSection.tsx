import { useState } from 'react';
import { ArrowUpRight, Cpu, GitFork, Star } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/profile';
import type { GitHubRepoInfo } from '../hooks/useGitHubProfile';

interface ProjectsSectionProps {
  repos: Record<string, GitHubRepoInfo>;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ repos, onSelectProject }: ProjectsSectionProps) {
  const [imageError, setImageError] = useState(false);
  const [lead, second, ...rest] = PROJECTS;
  const leadRepo = repos[lead.repoName.toLowerCase()];
  const secondRepo = repos[second.repoName.toLowerCase()];

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-16 md:py-20 border-t border-[#222631]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#22D3EE]">Selected Work</p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F4F4F6]">
            Flagship Builds &amp; Active Labs
          </h2>
        </div>
        <p className="text-sm text-[#9CA3B0] max-w-md">
          Verified Android keyboard mods, cloud recovery builders, firmware tools, and AI media &amp; voice labs.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <button
          type="button"
          onClick={() => onSelectProject(lead)}
          className="group lg:col-span-7 flex flex-col text-left overflow-hidden rounded-2xl border border-[#222631] bg-[#0E1015] transition-colors duration-150 hover:border-[#3A4154] hover:bg-[#14171F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0A0C10]">
            {imageError || !lead.featuredImage ? (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0E1015] to-[#07080A]">
                <Cpu className="h-9 w-9 text-[#22D3EE]/70" aria-hidden="true" />
                <span className="font-mono text-xs text-[#9CA3B0]">{lead.repoName}</span>
              </div>
            ) : (
              <img
                src={lead.featuredImage}
                alt="Precision silicon and brushed aluminum circuit traces macro photography"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
            )}
          </div>

          <div className="flex flex-1 flex-col justify-between gap-6 p-6">
            <div className="space-y-2.5">
              <p className="flex flex-wrap items-center gap-2 text-xs text-[#9CA3B0]">
                <span>{lead.category}</span>
                <span aria-hidden="true">·</span>
                <span>{lead.subtitle}</span>
              </p>
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-2xl font-semibold text-[#F4F4F6]">
                  {lead.title}
                </h3>
                <ArrowUpRight
                  className="h-5 w-5 shrink-0 text-[#9CA3B0] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#22D3EE]"
                  aria-hidden="true"
                />
              </div>
              <p className="text-sm leading-relaxed text-[#9CA3B0]">
                {leadRepo?.description || lead.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#222631] text-xs text-[#9CA3B0]">
              <span className="font-mono text-[#F4F4F6]/85">{lead.repoName}</span>
              {leadRepo && (
                <div className="flex items-center gap-4 tabular-nums">
                  {leadRepo.language && <span>{leadRepo.language}</span>}
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3.5 w-3.5" aria-hidden="true" />
                    {leadRepo.stars}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
                    {leadRepo.forks}
                  </span>
                </div>
              )}
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSelectProject(second)}
          className="group lg:col-span-5 flex flex-col justify-between text-left rounded-2xl border border-[#222631] bg-[#0E1015] p-6 transition-colors duration-150 hover:border-[#3A4154] hover:bg-[#14171F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
        >
          <div className="space-y-3">
            <p className="flex flex-wrap items-center gap-2 text-xs text-[#9CA3B0]">
              <span>{second.category}</span>
              <span aria-hidden="true">·</span>
              <span>{second.subtitle}</span>
            </p>
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-2xl font-semibold text-[#F4F4F6]">
                {second.title}
              </h3>
              <ArrowUpRight
                className="h-5 w-5 shrink-0 text-[#9CA3B0] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#22D3EE]"
                aria-hidden="true"
              />
            </div>
            <p className="text-sm leading-relaxed text-[#9CA3B0]">
              {secondRepo?.description || second.description}
            </p>
            <p className="pt-2 font-mono text-xs text-[#9CA3B0]">
              {second.relatedTools.join(' · ')}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#222631] text-xs text-[#9CA3B0]">
            <span className="font-mono text-[#F4F4F6]/85">{second.repoName}</span>
            {secondRepo && (
              <div className="flex items-center gap-4 tabular-nums">
                {secondRepo.language && <span>{secondRepo.language}</span>}
                <span className="inline-flex items-center gap-1">
                  <Star className="h-3.5 w-3.5" aria-hidden="true" />
                  {secondRepo.stars}
                </span>
                <span className="inline-flex items-center gap-1">
                  <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
                  {secondRepo.forks}
                </span>
              </div>
            )}
          </div>
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rest.map((project) => {
          const liveRepo = repos[project.repoName.toLowerCase()];
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="group flex flex-col justify-between text-left rounded-2xl border border-[#222631] bg-[#0E1015] p-6 transition-colors duration-150 hover:border-[#3A4154] hover:bg-[#14171F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
            >
              <div className="space-y-2.5">
                <p className="flex flex-wrap items-center gap-2 text-xs text-[#9CA3B0]">
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.subtitle}</span>
                </p>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold text-[#F4F4F6] break-words">
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#9CA3B0] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#22D3EE]"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-sm leading-relaxed text-[#9CA3B0]">
                  {liveRepo?.description || project.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#222631] text-xs text-[#9CA3B0]">
                <span className="font-mono text-[#F4F4F6]/85 truncate max-w-[65%]">
                  {project.repoName}
                </span>
                {liveRepo && (
                  <div className="flex items-center gap-3 tabular-nums shrink-0">
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3.5 w-3.5" aria-hidden="true" />
                      {liveRepo.stars}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
                      {liveRepo.forks}
                    </span>
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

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

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-16 md:py-20 border-t border-[#222631]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#22D3EE]">Flagship Spotlight</p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F4F4F6]">
            PixelBoard &amp; bkey-keyboard
          </h2>
        </div>
        <p className="text-sm text-[#9CA3B0] max-w-md">
          Two production Android keyboard mods engineered with Neo RGB LED engines and automated GitHub Actions APK CI.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {PROJECTS.map((project, index) => {
          const liveRepo = repos[project.repoName.toLowerCase()];
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="group flex flex-col justify-between text-left overflow-hidden rounded-2xl border border-[#222631] bg-[#0E1015] transition-colors duration-150 hover:border-[#3A4154] hover:bg-[#14171F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
            >
              {index === 0 && project.featuredImage && (
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0A0C10]">
                  {imageError ? (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0E1015] to-[#07080A]">
                      <Cpu className="h-9 w-9 text-[#22D3EE]/70" aria-hidden="true" />
                      <span className="font-mono text-xs text-[#9CA3B0]">{project.repoName}</span>
                    </div>
                  ) : (
                    <img
                      src={project.featuredImage}
                      alt="Precision silicon and brushed aluminum circuit traces macro photography"
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  )}
                </div>
              )}

              <div className="flex flex-1 flex-col justify-between gap-6 p-6">
                <div className="space-y-3">
                  <p className="flex flex-wrap items-center gap-2 text-xs text-[#9CA3B0]">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.subtitle}</span>
                  </p>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-2xl font-semibold text-[#F4F4F6]">
                      {project.title}
                    </h3>
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-[#9CA3B0] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#22D3EE]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-sm leading-relaxed text-[#9CA3B0]">
                    {project.description}
                  </p>

                  <ul className="divide-y divide-[#222631] border-t border-b border-[#222631] pt-1">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="py-2.5 text-sm text-[#F4F4F6]/90">
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#222631] text-xs text-[#9CA3B0]">
                  <span className="font-mono text-[#22D3EE]">{project.repoName}</span>
                  {liveRepo && (
                    <div className="flex items-center gap-4 tabular-nums">
                      {liveRepo.language && <span>{liveRepo.language}</span>}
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
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

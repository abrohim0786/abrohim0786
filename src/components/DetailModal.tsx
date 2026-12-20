import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, GitFork, Star, X } from 'lucide-react';
import { PROFILE, type DeviceItem, type ProjectItem } from '../data/profile';
import type { GitHubRepoInfo } from '../hooks/useGitHubProfile';

export type ModalState =
  | { type: 'none' }
  | { type: 'device'; device: DeviceItem }
  | { type: 'project'; project: ProjectItem }
  | { type: 'readme' };

interface DetailModalProps {
  modal: ModalState;
  repos: Record<string, GitHubRepoInfo>;
  onClose: () => void;
}

export function DetailModal({ modal, repos, onClose }: DetailModalProps) {
  const [copiedText, setCopiedText] = useState(false);

  useEffect(() => {
    setCopiedText(false);
    if (modal.type === 'none') return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [modal, onClose]);

  if (modal.type === 'none') return null;

  async function handleCopy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(true);
      window.setTimeout(() => setCopiedText(false), 1800);
    } catch {
      setCopiedText(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-[#222631] bg-[#0E1015] text-[#F4F4F6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#222631] bg-[#0E1015]/95 px-6 py-4 backdrop-blur-sm">
          <p className="text-xs font-medium text-[#22D3EE]">
            {modal.type === 'device' && 'Maintained Device'}
            {modal.type === 'project' && 'Featured Project'}
            {modal.type === 'readme' && 'Original Repository README.md'}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#9CA3B0] transition-colors hover:bg-[#14171F] hover:text-[#F4F4F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {modal.type === 'device' && (
          <div className="p-6 space-y-6">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#F4F4F6]">
                {modal.device.name}
              </h3>
              <p className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-[#9CA3B0]">
                <span className="font-mono text-[#22D3EE]">{modal.device.codename}</span>
                <span aria-hidden="true">·</span>
                <span>{modal.device.platform}</span>
                <span aria-hidden="true">·</span>
                <span>{modal.device.architecture}</span>
              </p>
            </div>

            <p className="text-sm leading-relaxed text-[#9CA3B0]">{modal.device.note}</p>

            <div className="space-y-3">
              <p className="text-xs font-medium text-[#F4F4F6]">Development Scope</p>
              <ul className="divide-y divide-[#222631] border-t border-b border-[#222631]">
                {modal.device.focusAreas.map((area) => (
                  <li key={area} className="py-3 text-sm text-[#9CA3B0]">
                    {area}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-[#F4F4F6]">Bootloader Codename Check</p>
                <button
                  type="button"
                  onClick={() => handleCopy(modal.device.verifyCommand)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#222631] px-2.5 py-1 text-xs text-[#9CA3B0] hover:text-[#F4F4F6] hover:border-[#3A4154] transition-colors"
                >
                  {copiedText ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto rounded-lg border border-[#222631] bg-[#07080A] p-4 font-mono text-xs leading-relaxed text-[#F4F4F6]/90">
                <code>{modal.device.verifyCommand}</code>
              </pre>
            </div>
          </div>
        )}

        {modal.type === 'project' && (() => {
          const liveRepo = repos[modal.project.repoName.toLowerCase()];
          return (
            <div className="p-6 space-y-6">
              <div className="space-y-2">
                <p className="text-xs text-[#9CA3B0]">
                  {modal.project.category} · {modal.project.subtitle}
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#F4F4F6]">
                  {modal.project.title}
                </h3>
                <p className="font-mono text-xs text-[#22D3EE]">
                  {PROFILE.username}/{modal.project.repoName}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-[#9CA3B0]">
                {liveRepo?.description || modal.project.description}
              </p>

              {liveRepo && (
                <div className="flex flex-wrap items-center gap-6 border-t border-b border-[#222631] py-4 text-xs text-[#9CA3B0] tabular-nums">
                  {liveRepo.language && (
                    <span>
                      Language: <strong className="text-[#F4F4F6] font-medium">{liveRepo.language}</strong>
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5">
                    <Star className="h-3.5 w-3.5" aria-hidden="true" />
                    <strong className="text-[#F4F4F6] font-medium">{liveRepo.stars}</strong> stars
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
                    <strong className="text-[#F4F4F6] font-medium">{liveRepo.forks}</strong> forks
                  </span>
                  {liveRepo.updatedAt && (
                    <span>
                      Updated{' '}
                      <strong className="text-[#F4F4F6] font-medium">
                        {new Date(liveRepo.updatedAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </strong>
                    </span>
                  )}
                </div>
              )}

              <div className="space-y-2">
                <p className="text-xs font-medium text-[#F4F4F6]">Related Stack</p>
                <p className="font-mono text-xs leading-relaxed text-[#9CA3B0]">
                  {modal.project.relatedTools.join('  ·  ')}
                </p>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-md border border-[#222631] px-4 py-2 text-xs font-medium text-[#9CA3B0] hover:text-[#F4F4F6] hover:border-[#3A4154] transition-colors"
                >
                  Close
                </button>
                <a
                  href={liveRepo?.htmlUrl || modal.project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#22D3EE] px-4 py-2 text-xs font-semibold text-[#07080A] hover:bg-[#67E8F9] transition-colors"
                >
                  <span>Open on GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          );
        })()}

        {modal.type === 'readme' && (
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs text-[#9CA3B0]">
                Imported directly from <span className="font-mono text-[#F4F4F6]">abrohim0786/abrohim0786/README.md</span>
              </p>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.rawReadme)}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#222631] px-3 py-1.5 text-xs font-medium text-[#F4F4F6] hover:border-[#3A4154] hover:bg-[#14171F] transition-colors"
              >
                {copiedText ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#9CA3B0]" aria-hidden="true" />
                    <span>Copy Markdown</span>
                  </>
                )}
              </button>
            </div>
            <pre className="overflow-x-auto rounded-lg border border-[#222631] bg-[#07080A] p-4 font-mono text-xs leading-relaxed text-[#F4F4F6]/85 whitespace-pre-wrap break-words">
              <code>{PROFILE.rawReadme}</code>
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}

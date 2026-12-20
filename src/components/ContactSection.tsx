import { ArrowUpRight, FileText, Send } from 'lucide-react';
import { PROFILE } from '../data/profile';
import type { GitHubUserSummary } from '../hooks/useGitHubProfile';

interface ContactSectionProps {
  githubUser: GitHubUserSummary | null;
  onOpenReadme: () => void;
}

export function ContactSection({ githubUser, onOpenReadme }: ContactSectionProps) {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-16 md:py-24 border-t border-[#222631]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-medium text-[#22D3EE]">Connect</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F4F6]">
              Reach out on Telegram or GitHub.
            </h2>
            <p className="max-w-lg text-sm sm:text-base leading-relaxed text-[#9CA3B0]">
              Connect for PixelBoard and bkey-keyboard feedback, Android IME ideas, or zero-PC
              GitHub Actions CI/CD workflows. Languages spoken: {PROFILE.spokenLanguages}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={PROFILE.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#22D3EE] px-4 py-2.5 text-sm font-semibold text-[#07080A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#67E8F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07080A]"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Telegram {PROFILE.telegramHandle}</span>
            </a>

            <button
              type="button"
              onClick={onOpenReadme}
              className="inline-flex items-center gap-2 rounded-md border border-[#222631] bg-[#0E1015] px-4 py-2.5 text-sm font-medium text-[#F4F4F6] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#3A4154] hover:bg-[#14171F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
            >
              <FileText className="h-4 w-4 text-[#9CA3B0]" aria-hidden="true" />
              <span>View Source README</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 divide-y divide-[#222631] border-t border-b border-[#222631]">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-5 flex items-center justify-between gap-4 group"
          >
            <div>
              <p className="text-xs text-[#9CA3B0]">GitHub</p>
              <p className="mt-1 font-mono text-sm text-[#F4F4F6] group-hover:text-[#22D3EE] transition-colors">
                github.com/{PROFILE.username}
              </p>
              {githubUser && (
                <p className="mt-1 text-xs text-[#9CA3B0] tabular-nums">
                  {githubUser.publicRepos} public repositories · {githubUser.followers} followers
                </p>
              )}
            </div>
            <ArrowUpRight
              className="h-5 w-5 shrink-0 text-[#9CA3B0] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#22D3EE]"
              aria-hidden="true"
            />
          </a>

          <a
            href={PROFILE.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-5 flex items-center justify-between gap-4 group"
          >
            <div>
              <p className="text-xs text-[#9CA3B0]">Telegram</p>
              <p className="mt-1 font-mono text-sm text-[#F4F4F6] group-hover:text-[#22D3EE] transition-colors">
                t.me/abrohim786
              </p>
            </div>
            <ArrowUpRight
              className="h-5 w-5 shrink-0 text-[#9CA3B0] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#22D3EE]"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>

      <div className="mt-20 pt-12 border-t border-[#222631] text-center">
        <blockquote className="mx-auto max-w-2xl font-display text-xl sm:text-2xl font-medium tracking-tight text-[#F4F4F6]">
          “{PROFILE.quote}”
        </blockquote>
        <p className="mt-3 text-sm text-[#9CA3B0]">— @{PROFILE.username}</p>
      </div>
    </section>
  );
}

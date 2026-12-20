import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Smartphone } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useTypingLines } from '../hooks/useTypingLines';

export function Hero() {
  const typedText = useTypingLines(PROFILE.typingLines);
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="mx-auto max-w-6xl px-6 pt-12 pb-16 md:pt-16 md:pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between gap-8">
          <div className="space-y-6">
            <p className="text-sm font-medium text-[#9CA3B0] flex flex-wrap items-center gap-2">
              <span>{PROFILE.role}</span>
              <span aria-hidden="true" className="text-[#4B5563]">·</span>
              <span>{PROFILE.location}</span>
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-[#F4F4F6]">
              {PROFILE.displayName}
            </h1>

            <p className="min-h-[2rem] font-mono text-base sm:text-lg text-[#22D3EE]" aria-live="polite">
              <span>{typedText}</span>
              <span className="cursor-blink ml-0.5 inline-block h-4 w-[2px] align-middle bg-[#22D3EE]" aria-hidden="true" />
            </p>

            <p className="max-w-xl text-base leading-relaxed text-[#9CA3B0]">
              Builds, mods, compiles, and ships production Android APKs, custom recoveries, and
              automated CI/CD pipelines directly from mobile and GitHub Actions cloud workflows
              without a desktop PC.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-[#22D3EE] px-5 py-2.5 text-sm font-semibold text-[#07080A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#67E8F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07080A]"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#222631] bg-[#0E1015] px-5 py-2.5 text-sm font-medium text-[#F4F4F6] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#3A4154] hover:bg-[#14171F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
            >
              <span>GitHub Profile</span>
              <ArrowUpRight className="h-4 w-4 text-[#9CA3B0]" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative h-full min-h-[280px] sm:min-h-[340px] lg:min-h-[400px] overflow-hidden rounded-2xl border border-[#222631] bg-[#0E1015]">
            {imageError ? (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0E1015] via-[#121720] to-[#07080A] p-8 text-center">
                <Smartphone className="h-10 w-10 text-[#22D3EE]/80" aria-hidden="true" />
                <p className="font-mono text-sm text-[#9CA3B0]">PixelBoard · bkey-keyboard · Cloud CI</p>
              </div>
            ) : (
              <img
                src={PROFILE.heroImage}
                alt="Matte-black Android smartphone resting on dark slate under cool directional studio lighting"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover object-center"
              />
            )}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07080A]/85 via-[#07080A]/30 to-transparent px-6 py-5">
              <p className="font-mono text-xs text-[#F4F4F6]/90">
                Zero-PC Mobile-First · GitHub Actions Cloud CI/CD
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 border-t border-b border-[#222631] divide-y md:divide-y-0 md:divide-x divide-[#222631]">
        <div className="py-6 md:pr-8">
          <p className="text-xs font-medium text-[#9CA3B0]">Flagship Mods</p>
          <p className="mt-1.5 text-sm font-medium text-[#F4F4F6]">
            PixelBoard · bkey-keyboard · Neo RGB LED Engine
          </p>
        </div>
        <div className="py-6 md:px-8">
          <p className="text-xs font-medium text-[#9CA3B0]">Cloud CI/CD</p>
          <p className="mt-1.5 text-sm font-medium text-[#F4F4F6]">
            OrangeFox &amp; TWRP 2025 Builders · DumprX · GSIMaker
          </p>
        </div>
        <div className="py-6 md:pl-8">
          <p className="text-xs font-medium text-[#9CA3B0]">Languages Spoken</p>
          <p className="mt-1.5 text-sm font-medium text-[#F4F4F6]">
            {PROFILE.spokenLanguages}
          </p>
        </div>
      </div>
    </section>
  );
}

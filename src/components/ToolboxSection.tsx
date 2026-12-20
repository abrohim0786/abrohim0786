import { useState } from 'react';
import {
  ACTIVE_DOMAINS,
  CORE_CAPABILITIES,
  TOOLBOX_CATEGORIES,
  TOOLBOX_ITEMS,
  type ToolboxCategory,
} from '../data/profile';

export function ToolboxSection() {
  const [activeCategory, setActiveCategory] = useState<ToolboxCategory>('All');

  const visibleItems =
    activeCategory === 'All'
      ? TOOLBOX_ITEMS
      : TOOLBOX_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <>
      <section id="about" className="mx-auto max-w-6xl px-6 py-16 md:py-20 border-t border-[#222631]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#22D3EE]">System Identity</p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F4F4F6]">
                Core Focus
              </h2>
            </div>

            <ol className="divide-y divide-[#222631] border-t border-b border-[#222631]">
              {CORE_CAPABILITIES.map((item) => (
                <li key={item.number} className="py-5 flex gap-4">
                  <span className="font-mono text-sm text-[#22D3EE] tabular-nums shrink-0 pt-0.5">
                    {item.number}
                  </span>
                  <div className="space-y-1">
                    <h3 className="font-display text-base font-semibold text-[#F4F4F6]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#9CA3B0]">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#22D3EE]">Active Labs</p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F4F4F6]">
                Engineering Domains
              </h2>
            </div>

            <ol className="divide-y divide-[#222631] border-t border-b border-[#222631]">
              {ACTIVE_DOMAINS.map((item) => (
                <li key={item.number} className="py-5 flex gap-4">
                  <span className="font-mono text-sm text-[#22D3EE] tabular-nums shrink-0 pt-0.5">
                    {item.number}
                  </span>
                  <div className="space-y-1">
                    <h3 className="font-display text-base font-semibold text-[#F4F4F6]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#9CA3B0]">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="toolbox" className="mx-auto max-w-6xl px-6 py-16 md:py-20 border-t border-[#222631]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#22D3EE]">Stack &amp; Environments</p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F4F4F6]">
              Toolbox
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter toolbox by category"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[#0E1015] border border-[#222631] p-1"
          >
            {TOOLBOX_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
                    isActive
                      ? 'bg-[#22D3EE] text-[#07080A] font-semibold'
                      : 'text-[#9CA3B0] hover:text-[#F4F4F6]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 divide-y sm:divide-y-0 border-t border-[#222631]">
          {visibleItems.map((item) => (
            <div
              key={`${item.category}-${item.name}`}
              className="py-4 border-b border-[#222631] flex flex-col gap-1"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-mono text-sm font-medium text-[#F4F4F6]">
                  {item.name}
                </span>
                <span className="text-xs text-[#9CA3B0] shrink-0">{item.category}</span>
              </div>
              <p className="text-xs leading-relaxed text-[#9CA3B0]">{item.context}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

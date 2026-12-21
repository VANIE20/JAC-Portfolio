import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  PORTFOLIO,
  SKILL_CATEGORIES,
  type SkillFilter,
} from '../../data/portfolio';
import { SPRING_TIGHT } from '../../lib/motion';

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<SkillFilter>('All');

  const visibleGroups = useMemo(() => {
    if (activeCategory === 'All') return PORTFOLIO.skills;
    return PORTFOLIO.skills.filter(
      (group) => group.category === activeCategory,
    );
  }, [activeCategory]);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-border-subtle py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <h2
              id="skills-heading"
              className="text-[1.5rem] font-semibold leading-[1.2] tracking-[-0.02em] text-text-primary md:text-[1.875rem]"
            >
              Skills &amp; Tooling
            </h2>
            <p className="max-w-[58ch] text-base text-text-secondary">
              Practical technologies used across shipped web interfaces, 3D
              browser tooling, and Windows diagnostic utilities.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by domain"
            className="no-scrollbar -mx-1 flex items-center gap-1 overflow-x-auto px-1 py-1"
          >
            {SKILL_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`relative inline-flex min-h-[44px] shrink-0 items-center rounded-md px-3.5 text-sm font-medium transition-colors md:min-h-[36px] ${
                    isSelected
                      ? 'text-text-inverse'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skill-tab"
                      transition={SPRING_TIGHT}
                      className="absolute inset-0 rounded-md bg-text-primary"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 divide-y divide-border-subtle rounded-lg border border-border-subtle bg-surface">
          {visibleGroups.map((group) => (
            <div
              key={group.category}
              className="grid grid-cols-1 gap-4 p-6 md:grid-cols-12 md:items-start md:gap-8"
            >
              <div className="space-y-1 md:col-span-4">
                <h3 className="text-lg font-semibold tracking-[-0.015em] text-text-primary">
                  {group.category}
                </h3>
                <p className="text-sm text-text-secondary">{group.summary}</p>
              </div>

              <ul
                className="flex flex-wrap gap-2.5 md:col-span-8"
                aria-label={`${group.category} skills`}
              >
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="inline-flex items-center gap-2 rounded-md border border-border-subtle bg-canvas px-3 py-1.5"
                  >
                    <span className="font-mono text-[13px] font-medium text-text-primary">
                      {item.name}
                    </span>
                    <span className="font-mono text-[11px] text-text-muted">
                      {item.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

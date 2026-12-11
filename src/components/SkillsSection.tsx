import { useMemo, useState } from 'react';
import {
  Boxes,
  Code2,
  Coffee,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  GitCommitHorizontal,
  Palette,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { SKILLS, type SkillCategory, type SkillItem } from '../data/portfolio';
import { Reveal } from './Reveal';

const FILTER_OPTIONS: { id: SkillCategory; label: string }[] = [
  { id: 'all', label: 'All (10)' },
  { id: 'languages', label: 'Languages' },
  { id: 'web', label: 'Web & UI' },
  { id: 'tools', label: 'Data & Tools' },
];

function SkillIcon({ name }: { name: SkillItem['iconName'] }) {
  const cls = 'w-[22px] h-[22px] text-champagne';
  switch (name) {
    case 'terminal':
      return <Terminal className={cls} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'coffee':
      return <Coffee className={cls} aria-hidden="true" />;
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'palette':
      return <Palette className={cls} aria-hidden="true" />;
    case 'fileCode':
      return <FileCode2 className={cls} aria-hidden="true" />;
    case 'boxes':
      return <Boxes className={cls} aria-hidden="true" />;
    case 'database':
      return <Database className={cls} aria-hidden="true" />;
    case 'gitCommit':
      return <GitCommitHorizontal className={cls} aria-hidden="true" />;
    case 'gitBranch':
      return <GitBranch className={cls} aria-hidden="true" />;
  }
}

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<SkillCategory>('all');
  const [selectedSkillId, setSelectedSkillId] = useState<string>('python');

  const visibleSkills = useMemo(() => {
    if (activeFilter === 'all') return SKILLS;
    return SKILLS.filter((skill) => skill.category === activeFilter);
  }, [activeFilter]);

  const selectedSkill = useMemo(() => {
    return SKILLS.find((s) => s.id === selectedSkillId) ?? SKILLS[0];
  }, [selectedSkillId]);

  const handleFilterChange = (category: SkillCategory) => {
    setActiveFilter(category);
    const nextVisible =
      category === 'all' ? SKILLS : SKILLS.filter((s) => s.category === category);
    if (nextVisible.length > 0 && !nextVisible.some((s) => s.id === selectedSkillId)) {
      setSelectedSkillId(nextVisible[0].id);
    }
  };

  return (
    <section
      id="skills"
      className="scroll-mt-20 py-section-sm md:py-section-lg bg-burgundy/25 border-b border-champagne/15"
    >
      <Reveal className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase tracking-widest text-dusty-rose">
              Technical Toolkit
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-warm-ivory">
              Interactive Skills
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="group"
            aria-label="Filter skills by category"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleFilterChange(option.id)}
                  className={`inline-flex items-center px-gutter-md py-gutter-sm rounded-full border transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne ${
                    isSelected
                      ? 'bg-rose-red text-on-primary border-champagne/50'
                      : 'bg-burgundy text-warm-ivory border-champagne/25 hover:bg-surface-container-high hover:border-champagne/50'
                  }`}
                >
                  <span className="font-label text-label-md">{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-gutter-md">
            {visibleSkills.map((skill) => {
              const isActive = selectedSkill.id === skill.id;
              return (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => setSelectedSkillId(skill.id)}
                  aria-pressed={isActive}
                  className={`text-left p-gutter-md rounded-md border flex flex-col gap-gutter-sm transition-all duration-200 hover:-translate-y-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne ${
                    isActive
                      ? 'bg-rose-red/25 border-champagne/60'
                      : 'bg-burgundy border-champagne/20 hover:border-champagne/50'
                  }`}
                >
                  <SkillIcon name={skill.iconName} />
                  <span className="font-title text-title-md text-warm-ivory">{skill.name}</span>
                  <span className="font-label text-label-md text-dusty-rose">{skill.shortTag}</span>
                </button>
              );
            })}
          </div>

          <aside className="lg:col-span-4 bg-burgundy rounded-lg border border-champagne/30 p-gutter-xl flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-md uppercase tracking-widest text-dusty-rose">
                Selected Skill
              </span>
              <Sparkles className="w-5 h-5 text-champagne" aria-hidden="true" />
            </div>
            <h3 className="font-headline text-headline-md text-warm-ivory">{selectedSkill.name}</h3>
            <p className="font-label text-label-md text-champagne">{selectedSkill.role}</p>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {selectedSkill.detail}
            </p>
            {selectedSkill.relatedProjects.length > 0 && (
              <div className="flex flex-col gap-1 pt-gutter-xs">
                <span className="font-label text-label-sm uppercase tracking-wider text-dusty-rose">
                  Applied In
                </span>
                <p className="font-body text-label-lg text-warm-ivory">
                  {selectedSkill.relatedProjects.join(' · ')}
                </p>
              </div>
            )}
            <div className="pt-gutter-sm border-t border-champagne/15">
              <span className="font-label text-label-md text-on-surface-variant">
                Click any skill tile to inspect focus area
              </span>
            </div>
          </aside>
        </div>
      </Reveal>
    </section>
  );
}

import { Layers, Terminal, Monitor, Database } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/projects';

const DOMAIN_META = [
  {
    category: 'Web & E-commerce',
    label: 'Web & E-commerce',
    hint: 'Next.js, React, PostgreSQL',
    icon: Layers,
  },
  {
    category: 'Sistemas & POS',
    label: 'Sistemas & POS',
    hint: 'Delivery, Colibri CIS, PDV',
    icon: Terminal,
  },
  {
    category: 'Desktop C#',
    label: 'Desktop C# & Fiscal',
    hint: 'C# .NET, Firebase, XML NFC-e',
    icon: Monitor,
  },
  {
    category: 'Automação & Dados',
    label: 'Automação & SQL',
    hint: 'PowerShell, Batch, SQL Server',
    icon: Database,
  },
];

export function StackMatrix({ activeCategory, onSelectCategory }) {
  const publicCount = PROJECTS.filter((p) => p.visibility === 'public').length;
  const privateCount = PROJECTS.filter((p) => p.visibility === 'private').length;

  return (
    <div className="min-w-0 rounded-lg border border-[#263040] bg-[#151A22] p-4 sm:p-6">
      <div className="flex items-center gap-3.5 border-b border-[#263040] pb-5 sm:gap-4">
        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#36445A] bg-[#0E1116]">
          <img
            src={PROFILE.avatarUrl}
            alt={PROFILE.name}
            width={56}
            height={56}
            className="h-full w-full scale-110 object-cover object-top"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#2DD4BF]" aria-hidden="true" />
            <span className="truncate font-mono text-xs text-[#94A3B8]">@{PROFILE.handle}</span>
          </div>
          <p className="mt-1 truncate text-base font-semibold text-[#EDF2F7]">
            Mapa de atuação técnica
          </p>
          <p className="text-xs leading-snug text-[#94A3B8]">
            {PROJECTS.length} projetos ({publicCount} públicos, {privateCount} privados)
          </p>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <p className="text-xs text-[#94A3B8]">
          Selecione uma área para filtrar o catálogo abaixo:
        </p>
        {DOMAIN_META.map(({ category, label, hint, icon: Icon }) => {
          const count = PROJECTS.filter((p) => p.category === category).length;
          const isSelected = activeCategory === category;

          return (
            <button
              key={category}
              type="button"
              onClick={() => onSelectCategory(isSelected ? 'Todos' : category)}
              className={`group flex w-full min-w-0 items-center justify-between gap-2.5 rounded-md border px-3 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] sm:gap-3 sm:px-3.5 ${
                isSelected
                  ? 'border-[#F59E0B] bg-[#1C232E]'
                  : 'border-[#263040] bg-[#0E1116]/70 hover:border-[#36445A] hover:bg-[#1C232E]/70'
              }`}
            >
              <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isSelected ? 'text-[#F59E0B]' : 'text-[#94A3B8] group-hover:text-[#EDF2F7]'
                  }`}
                />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium text-[#EDF2F7]">{label}</div>
                  <div className="truncate font-mono text-[11px] text-[#64748B] sm:text-xs">
                    {hint}
                  </div>
                </div>
              </div>
              <span
                className={`shrink-0 rounded px-2 py-0.5 font-mono text-[11px] sm:text-xs ${
                  isSelected
                    ? 'bg-[#F59E0B]/15 text-[#F59E0B]'
                    : 'bg-[#151A22] text-[#94A3B8]'
                }`}
              >
                {count} {count === 1 ? 'projeto' : 'projetos'}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

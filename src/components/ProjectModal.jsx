import { useEffect } from 'react';
import { X, ExternalLink, Lock, Globe, Check } from 'lucide-react';

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  const isPrivate = project.visibility === 'private';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-lg border border-[#36445A] bg-[#151A22] p-6 sm:p-8 text-[#EDF2F7]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#263040] pb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="font-mono text-[#94A3B8]">{project.year}</span>
              <span className="text-[#36445A]">/</span>
              <span className="text-[#94A3B8]">{project.category}</span>
              <span
                className={`inline-flex items-center gap-1.5 rounded px-2 py-0.5 font-mono text-xs ${
                  isPrivate
                    ? 'bg-[#F59E0B]/12 text-[#F59E0B] border border-[#F59E0B]/25'
                    : 'bg-[#2DD4BF]/12 text-[#2DD4BF] border border-[#2DD4BF]/25'
                }`}
              >
                {isPrivate ? <Lock className="h-3 w-3" /> : <Globe className="h-3 w-3" />}
                {isPrivate ? 'Case privado' : 'Repositório público'}
              </span>
            </div>
            <h3
              id="modal-project-title"
              className="mt-2.5 text-2xl font-semibold tracking-tight text-[#EDF2F7]"
            >
              {project.name}
            </h3>
            <p className="mt-1 text-sm text-[#94A3B8]">{project.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-[#263040] p-2 text-[#94A3B8] transition-colors hover:border-[#36445A] hover:bg-[#1C232E] hover:text-[#EDF2F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
            aria-label="Fechar detalhes do projeto"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <div>
            <h4 className="text-sm font-semibold text-[#EDF2F7]">Visão geral</h4>
            <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{project.summary}</p>
          </div>

          <div className="rounded-md border border-[#263040] bg-[#0E1116] p-4">
            <h4 className="text-sm font-semibold text-[#EDF2F7]">Problema resolvido</h4>
            <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">{project.problem}</p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[#EDF2F7]">Principais entregas técnicas</h4>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#94A3B8]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[#EDF2F7]">Tecnologias utilizadas</h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-[#263040] bg-[#1C232E] px-2.5 py-1 font-mono text-xs text-[#EDF2F7]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#263040] pt-5">
          {isPrivate ? (
            <p className="text-xs text-[#94A3B8]">
              Código-fonte mantido em repositório privado por ser um projeto comercial ou interno.
            </p>
          ) : (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#F59E0B] px-4 py-2 text-sm font-medium text-[#0E1116] transition-colors hover:bg-[#FBBF24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
            >
              Abrir repositório no GitHub
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-[#263040] px-4 py-2 text-sm text-[#EDF2F7] transition-colors hover:border-[#36445A] hover:bg-[#1C232E]"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}

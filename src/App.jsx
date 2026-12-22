import { useMemo, useState } from 'react';
import {
  ExternalLink,
  Lock,
  Globe,
  Code2,
  Copy,
  Check,
  ChevronRight,
  Mail,
  MessageCircle,
  Briefcase,
  GraduationCap,
  FileText,
  MapPin,
  Menu,
  X,
  Sparkles,
  Plug,
  Terminal,
} from 'lucide-react';
import {
  PROFILE,
  CATEGORIES,
  PROJECTS,
  SPECIALTIES,
  EXPERIENCE,
  EDUCATION,
  LINKEDIN_CONTENT,
} from './data/projects';
import { StackMatrix } from './components/StackMatrix';
import { ProjectModal } from './components/ProjectModal';

function GithubIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.8 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [visibilityFilter, setVisibilityFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const featuredProjects = useMemo(
    () => PROJECTS.filter((project) => project.featured),
    [],
  );

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesCategory =
        activeCategory === 'Todos' || project.category === activeCategory;
      const matchesVisibility =
        visibilityFilter === 'all' || project.visibility === visibilityFilter;
      return matchesCategory && matchesVisibility;
    });
  }, [activeCategory, visibilityFilter]);

  const handleSelectDomainFromHero = (category) => {
    setActiveCategory(category);
    const catalog = document.getElementById('projetos');
    if (catalog) {
      catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = PROFILE.emailUrl;
    }
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#0E1116] text-[#EDF2F7]">
      {/* Navegação superior */}
      <header className="sticky top-0 z-40 border-b border-[#263040] bg-[#0E1116]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-8 sm:py-4">
          <a
            href="#inicio"
            onClick={() => setMobileMenuOpen(false)}
            className="flex min-w-0 items-center gap-2.5 text-base font-semibold tracking-tight text-[#EDF2F7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B]"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded border border-[#F59E0B]/40 bg-[#F59E0B]/10 font-mono text-xs font-medium text-[#F59E0B]">
              JA
            </span>
            <span className="truncate">{PROFILE.shortName}</span>
          </a>

          <nav aria-label="Navegação principal" className="hidden items-center gap-7 md:flex">
            <a
              href="#destaques"
              className="text-sm text-[#94A3B8] transition-colors hover:text-[#EDF2F7]"
            >
              Destaques
            </a>
            <a
              href="#projetos"
              className="text-sm text-[#94A3B8] transition-colors hover:text-[#EDF2F7]"
            >
              Projetos
            </a>
            <a
              href="#trajetoria"
              className="text-sm text-[#94A3B8] transition-colors hover:text-[#EDF2F7]"
            >
              Trajetória
            </a>
            <a
              href="#especialidades"
              className="text-sm text-[#94A3B8] transition-colors hover:text-[#EDF2F7]"
            >
              Especialidades
            </a>
            <a
              href="#contato"
              className="text-sm text-[#94A3B8] transition-colors hover:text-[#EDF2F7]"
            >
              Contato
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Perfil no LinkedIn"
              className="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-[#263040] bg-[#151A22] px-2.5 text-sm text-[#EDF2F7] transition-colors hover:border-[#36445A] hover:bg-[#1C232E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] sm:px-3"
            >
              <LinkedinIcon className="h-4 w-4 text-[#94A3B8]" />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Perfil no GitHub"
              className="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-[#263040] bg-[#151A22] px-2.5 text-sm text-[#EDF2F7] transition-colors hover:border-[#36445A] hover:bg-[#1C232E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] sm:px-3.5"
            >
              <GithubIcon className="h-4 w-4 text-[#94A3B8]" />
              <span className="hidden sm:inline">GitHub</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#263040] bg-[#151A22] text-[#EDF2F7] transition-colors hover:border-[#36445A] hover:bg-[#1C232E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Menu mobile */}
        {mobileMenuOpen && (
          <nav
            aria-label="Navegação mobile"
            className="border-t border-[#263040] bg-[#0E1116] px-4 py-3 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {[
                { href: '#destaques', label: 'Destaques' },
                { href: '#projetos', label: 'Projetos' },
                { href: '#trajetoria', label: 'Trajetória & Artigos' },
                { href: '#especialidades', label: 'Especialidades' },
                { href: '#contato', label: 'Contato' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm font-medium text-[#CBD5E1] transition-colors hover:bg-[#151A22] hover:text-[#EDF2F7]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* Hero assimétrico com grade técnica sutil */}
        <section id="inicio" className="blueprint-grid border-b border-[#263040]">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-24">
            <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-10">
              <div className="min-w-0 lg:col-span-7">
                <h1 className="text-3xl font-bold tracking-tight text-[#EDF2F7] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                  {PROFILE.name}
                </h1>
                <p className="mt-3 text-lg font-medium text-[#F59E0B] sm:mt-4 sm:text-2xl">
                  {PROFILE.role}
                </p>
                <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-[#94A3B8] sm:mt-5 sm:text-lg">
                  {PROFILE.summary}
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                  <a
                    href="#projetos"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#F59E0B] px-5 py-3 text-sm font-semibold text-[#0E1116] transition-colors hover:bg-[#FBBF24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] sm:w-auto sm:py-2.5"
                  >
                    Explorar projetos
                    <ChevronRight className="h-4 w-4" />
                  </a>
                  <div className="grid grid-cols-2 gap-3 sm:flex sm:gap-3.5">
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-md border border-[#36445A] bg-[#151A22] px-4 py-2.5 text-sm font-medium text-[#EDF2F7] transition-colors hover:bg-[#1C232E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] sm:px-5"
                    >
                      <GithubIcon className="h-4 w-4" />
                      GitHub
                    </a>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-md border border-[#36445A] bg-[#151A22] px-4 py-2.5 text-sm font-medium text-[#EDF2F7] transition-colors hover:bg-[#1C232E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] sm:px-5"
                    >
                      <LinkedinIcon className="h-4 w-4" />
                      LinkedIn
                    </a>
                  </div>
                </div>

                <dl className="mt-10 grid max-w-lg grid-cols-2 gap-x-4 gap-y-5 border-t border-[#263040] pt-6 sm:mt-12 sm:grid-cols-3 sm:gap-6">
                  <div>
                    <dt className="text-xs text-[#94A3B8]">Experiência em TI</dt>
                    <dd className="mt-1 font-mono text-xl font-medium text-[#EDF2F7] sm:text-2xl">
                      10+ anos
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#94A3B8]">Projetos ativos</dt>
                    <dd className="mt-1 font-mono text-xl font-medium text-[#EDF2F7] sm:text-2xl">
                      {PROJECTS.length}
                    </dd>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <dt className="text-xs text-[#94A3B8]">Base</dt>
                    <dd className="mt-1 font-mono text-sm font-medium text-[#EDF2F7] sm:leading-8">
                      {PROFILE.location}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="min-w-0 lg:col-span-5">
                <StackMatrix
                  activeCategory={activeCategory}
                  onSelectCategory={handleSelectDomainFromHero}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Cases em Destaque (2026) */}
        <section id="destaques" className="border-b border-[#263040]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-semibold tracking-tight text-[#EDF2F7] sm:text-3xl">
                Projetos em destaque
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                Sistemas mais recentes desenvolvidos para operação real em produção. Por serem
                repositórios privados, são apresentados como cases técnicos detalhados.
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {featuredProjects.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col justify-between rounded-lg border border-[#263040] bg-[#151A22] p-6 sm:p-7"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-[#94A3B8]">
                        {project.category} / {project.year}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded border border-[#F59E0B]/25 bg-[#F59E0B]/10 px-2.5 py-0.5 font-mono text-xs text-[#F59E0B]">
                        <Lock className="h-3 w-3" />
                        Case privado
                      </span>
                    </div>

                    <h3 className="mt-4 text-2xl font-semibold text-[#EDF2F7]">
                      {project.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#CBD5E1]">
                      {project.subtitle}
                    </p>
                    <p className="mt-3.5 text-sm leading-relaxed text-[#94A3B8]">
                      {project.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-[#263040] bg-[#0E1116] px-2.5 py-1 font-mono text-xs text-[#CBD5E1]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-[#263040] pt-5">
                    <span className="font-mono text-xs text-[#64748B]">
                      Linguagem principal: {project.primaryLanguage}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F59E0B] transition-colors hover:text-[#FBBF24] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B]"
                    >
                      Ver detalhes do case
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Catálogo Completo de Projetos */}
        <section id="projetos" className="border-b border-[#263040]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-xl">
                <h2 className="text-2xl font-semibold tracking-tight text-[#EDF2F7] sm:text-3xl">
                  Catálogo de projetos
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                  Todos os repositórios ativos do GitHub organizados por área técnica, reunindo
                  código aberto e cases privados.
                </p>
              </div>

              {/* Filtro de visibilidade */}
              <div
                className="inline-flex self-start rounded-md border border-[#263040] bg-[#151A22] p-1"
                role="group"
                aria-label="Filtrar por visibilidade"
              >
                {[
                  { id: 'all', label: 'Todos' },
                  { id: 'public', label: 'Públicos' },
                  { id: 'private', label: 'Cases privados' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setVisibilityFilter(opt.id)}
                    className={`rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                      visibilityFilter === opt.id
                        ? 'bg-[#1C232E] text-[#EDF2F7]'
                        : 'text-[#94A3B8] hover:text-[#EDF2F7]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Filtro por categoria */}
            <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Filtrar por área">
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-md border px-3.5 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] ${
                      isActive
                        ? 'border-[#F59E0B] bg-[#F59E0B]/12 text-[#F59E0B]'
                        : 'border-[#263040] bg-[#151A22] text-[#94A3B8] hover:border-[#36445A] hover:text-[#EDF2F7]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {filteredProjects.length === 0 ? (
              <div className="mt-10 rounded-lg border border-[#263040] bg-[#151A22] p-8 text-center">
                <p className="text-sm text-[#94A3B8]">
                  Nenhum projeto encontrado com a combinação atual de filtros.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('Todos');
                    setVisibilityFilter('all');
                  }}
                  className="mt-4 rounded-md border border-[#36445A] px-4 py-2 text-sm text-[#EDF2F7] hover:bg-[#1C232E]"
                >
                  Limpar filtros
                </button>
              </div>
            ) : (
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project) => {
                  const isPrivate = project.visibility === 'private';

                  return (
                    <article
                      key={project.id}
                      className="flex flex-col justify-between rounded-lg border border-[#263040] bg-[#151A22] p-5 transition-colors hover:border-[#36445A]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs text-[#64748B]">{project.year}</span>
                          <span
                            className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[11px] ${
                              isPrivate
                                ? 'bg-[#F59E0B]/10 text-[#F59E0B]'
                                : 'bg-[#2DD4BF]/10 text-[#2DD4BF]'
                            }`}
                          >
                            {isPrivate ? (
                              <Lock className="h-3 w-3" />
                            ) : (
                              <Globe className="h-3 w-3" />
                            )}
                            {isPrivate ? 'Privado' : 'Público'}
                          </span>
                        </div>

                        <h3 className="mt-3 text-lg font-semibold text-[#EDF2F7]">
                          {project.name}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-[#CBD5E1]">
                          {project.subtitle}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] line-clamp-3">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-5">
                        <div className="flex flex-wrap gap-1.5">
                          {project.stack.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-[#263040] bg-[#0E1116] px-2 py-0.5 font-mono text-[11px] text-[#94A3B8]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-[#263040] pt-4">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#EDF2F7] transition-colors hover:text-[#F59E0B]"
                          >
                            Ver detalhes
                            <ChevronRight className="h-3.5 w-3.5" />
                          </button>

                          {project.githubUrl ? (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#2DD4BF] transition-colors hover:text-[#5EEAD4]"
                            >
                              Código
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          ) : (
                            <span className="font-mono text-[11px] text-[#64748B]">
                              Sob consulta
                            </span>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Experiência Profissional, Formação e Publicações no LinkedIn */}
        <section id="trajetoria" className="border-b border-[#263040]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-semibold tracking-tight text-[#EDF2F7] sm:text-3xl">
                Experiência, formação e artigos
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                Mais de uma década de atuação em suporte de TI e gestão de sistemas, aliada à
                formação em engenharia de software e publicações técnicas no LinkedIn.
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-12">
              {/* Experiência e Formação */}
              <div className="min-w-0 space-y-6 lg:col-span-7">
                {EXPERIENCE.map((exp) => (
                  <article
                    key={exp.company}
                    className="rounded-lg border border-[#263040] bg-[#151A22] p-6 sm:p-7"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2 text-xs font-medium text-[#F59E0B]">
                        <Briefcase className="h-4 w-4" />
                        <span>Experiência profissional</span>
                      </div>
                      <span className="font-mono text-xs text-[#94A3B8]">{exp.period}</span>
                    </div>

                    <h3 className="mt-4 text-xl font-semibold text-[#EDF2F7]">{exp.role}</h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#CBD5E1]">
                      <span>{exp.company}</span>
                      <span className="inline-flex items-center gap-1 text-xs text-[#94A3B8]">
                        <MapPin className="h-3.5 w-3.5" />
                        {exp.location}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">{exp.summary}</p>

                    <ul className="mt-4 space-y-2 border-t border-[#263040] pt-4">
                      {exp.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#94A3B8]"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}

                <div className="rounded-lg border border-[#263040] bg-[#151A22] p-6">
                  <div className="inline-flex items-center gap-2 text-xs font-medium text-[#2DD4BF]">
                    <GraduationCap className="h-4 w-4" />
                    <span>Formação acadêmica</span>
                  </div>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {EDUCATION.map((edu) => (
                      <div
                        key={edu.course}
                        className="rounded-md border border-[#263040] bg-[#0E1116] p-4"
                      >
                        <p className="text-sm font-semibold text-[#EDF2F7]">{edu.course}</p>
                        <p className="mt-1 text-xs text-[#CBD5E1]">{edu.institution}</p>
                        <p className="mt-2 font-mono text-xs text-[#64748B]">{edu.period}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Artigos e Posts no LinkedIn */}
              <aside className="flex min-w-0 flex-col justify-between rounded-lg border border-[#263040] bg-[#151A22] p-6 sm:p-7 lg:col-span-5">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-medium text-[#F59E0B]">
                    <FileText className="h-4 w-4" />
                    <span>Artigos & Publicações</span>
                  </div>

                  <h3 className="mt-4 text-xl font-semibold text-[#EDF2F7]">
                    Conteúdo técnico no LinkedIn
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                    {LINKEDIN_CONTENT.description}
                  </p>

                  <div className="mt-6">
                    <p className="text-xs font-medium text-[#CBD5E1]">
                      Temas recorrentes nas publicações:
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {LINKEDIN_CONTENT.topics.map((topic) => (
                        <li
                          key={topic}
                          className="flex items-start gap-2.5 rounded-md border border-[#263040] bg-[#0E1116] px-3.5 py-2.5 text-xs leading-relaxed text-[#94A3B8]"
                        >
                          <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F59E0B]" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-7 flex flex-col gap-2.5 border-t border-[#263040] pt-5">
                  <a
                    href={PROFILE.linkedinArticlesUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-between rounded-md bg-[#F59E0B] px-4 py-2.5 text-sm font-semibold text-[#0E1116] transition-colors hover:bg-[#FBBF24]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <LinkedinIcon className="h-4 w-4" />
                      Ler artigos no LinkedIn
                    </span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <a
                    href={PROFILE.linkedinActivityUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-between rounded-md border border-[#36445A] bg-[#0E1116] px-4 py-2.5 text-sm text-[#EDF2F7] transition-colors hover:bg-[#1C232E]"
                  >
                    <span>Ver posts e atividades recentes</span>
                    <ExternalLink className="h-4 w-4 text-[#94A3B8]" />
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Especialidades Técnicas */}
        <section id="especialidades" className="border-b border-[#263040]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-semibold tracking-tight text-[#EDF2F7] sm:text-3xl">
                Especialidades técnicas
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                Competências consolidadas diretamente nos projetos desenvolvidos — combinando
                desenvolvimento web moderno, IA aplicada ao ciclo de engenharia e experiência
                prática em operações de varejo e TI.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {SPECIALTIES.map((item) => {
                const IconMap = {
                  ai: Sparkles,
                  web: Code2,
                  pos: Plug,
                  automation: Terminal,
                };
                const SpecialtyIcon = IconMap[item.id] ?? Code2;

                return (
                  <div
                    key={item.title}
                    className="flex flex-col justify-between rounded-lg border border-[#263040] bg-[#151A22] p-6"
                  >
                    <div>
                      <SpecialtyIcon className="h-5 w-5 text-[#F59E0B]" />
                      <h3 className="mt-4 text-lg font-semibold text-[#EDF2F7]">{item.title}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#263040] pt-4">
                      {item.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded bg-[#0E1116] px-2 py-0.5 font-mono text-xs text-[#94A3B8]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contato */}
        <section id="contato">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
            <div className="rounded-lg border border-[#263040] bg-[#151A22] p-6 sm:p-10">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <div className="max-w-xl">
                  <h2 className="text-2xl font-semibold tracking-tight text-[#EDF2F7] sm:text-3xl">
                    Vamos conversar sobre o próximo projeto
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                    Entre em contato para projetos web, integrações com PDV, delivery próprio,
                    automação de processos ou soluções com IA aplicada.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <a
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#F59E0B] px-5 py-3 text-sm font-semibold text-[#0E1116] transition-colors hover:bg-[#FBBF24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] sm:w-auto sm:py-2.5"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Chamar no WhatsApp
                  </a>
                  <a
                    href={PROFILE.emailUrl}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#36445A] bg-[#0E1116] px-4 py-3 text-sm text-[#EDF2F7] transition-colors hover:bg-[#1C232E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] sm:w-auto sm:py-2.5"
                  >
                    <Mail className="h-4 w-4 text-[#94A3B8]" />
                    Enviar e-mail
                  </a>
                </div>
              </div>

              <div className="mt-8 grid gap-4 border-t border-[#263040] pt-6 sm:grid-cols-2 lg:grid-cols-4">
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex min-w-0 items-center justify-between gap-3 rounded-md border border-[#263040] bg-[#0E1116] px-4 py-3.5 transition-colors hover:border-[#36445A] hover:bg-[#1C232E]/60"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
                      <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#2DD4BF]" />
                      <span>WhatsApp</span>
                    </div>
                    <p className="mt-1 truncate font-mono text-xs text-[#EDF2F7] sm:text-sm">
                      {PROFILE.whatsappDisplay}
                    </p>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-[#64748B] transition-colors group-hover:text-[#EDF2F7]" />
                </a>

                <div className="flex min-w-0 items-center justify-between gap-2 rounded-md border border-[#263040] bg-[#0E1116] px-4 py-3.5">
                  <a href={PROFILE.emailUrl} className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" />
                      <span>E-mail</span>
                    </div>
                    <p className="mt-1 truncate font-mono text-xs text-[#EDF2F7] hover:text-[#F59E0B] sm:text-sm">
                      {PROFILE.email}
                    </p>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="shrink-0 rounded border border-[#263040] p-1.5 text-[#94A3B8] transition-colors hover:border-[#36445A] hover:bg-[#1C232E] hover:text-[#EDF2F7]"
                    aria-label="Copiar e-mail"
                    title={copiedEmail ? 'E-mail copiado' : 'Copiar e-mail'}
                  >
                    {copiedEmail ? (
                      <Check className="h-3.5 w-3.5 text-[#2DD4BF]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex min-w-0 items-center justify-between gap-3 rounded-md border border-[#263040] bg-[#0E1116] px-4 py-3.5 transition-colors hover:border-[#36445A] hover:bg-[#1C232E]/60"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
                      <LinkedinIcon className="h-3.5 w-3.5 shrink-0 text-[#94A3B8]" />
                      <span>LinkedIn</span>
                    </div>
                    <p className="mt-1 truncate font-mono text-xs text-[#EDF2F7] sm:text-sm">
                      {PROFILE.linkedinLabel}
                    </p>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-[#64748B] transition-colors group-hover:text-[#EDF2F7]" />
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex min-w-0 items-center justify-between gap-3 rounded-md border border-[#263040] bg-[#0E1116] px-4 py-3.5 transition-colors hover:border-[#36445A] hover:bg-[#1C232E]/60"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
                      <GithubIcon className="h-3.5 w-3.5 shrink-0 text-[#94A3B8]" />
                      <span>GitHub</span>
                    </div>
                    <p className="mt-1 truncate font-mono text-xs text-[#EDF2F7] sm:text-sm">
                      @{PROFILE.handle}
                    </p>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-[#64748B] transition-colors group-hover:text-[#EDF2F7]" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#263040]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-5 py-6 text-xs text-[#64748B] sm:flex-row sm:items-center sm:px-8">
          <p>
            {PROFILE.name} — Portfólio gerado a partir dos repositórios em github.com/
            {PROFILE.handle}
          </p>
          <p className="font-mono">React + Vite + Tailwind CSS</p>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}

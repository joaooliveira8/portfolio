import type { ReactNode } from 'react'
import { siDotnet, siGithubactions, siJira, siPostgresql, siReact, siTailwindcss, siTypescript } from 'simple-icons'
import { profile } from '../data/profile'
import { DownloadIcon, GitHubIcon, LinkedInIcon } from './Icons'
import { buttonPrimary, container } from './ui'

// Os três ícones da frase funcionam como ícones de app: cores fixas, iguais nos dois temas.
// Cada cor marca uma camada do trabalho: tela, API e teste.
const glyph = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

function ScreenGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-[62%]" {...glyph}>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M3 9h18M8 13h5M8 16h8" />
    </svg>
  )
}

function ApiGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-[62%]" {...glyph}>
      <path d="M9 4H8a2 2 0 0 0-2 2v4l-2 2 2 2v4a2 2 0 0 0 2 2h1M15 4h1a2 2 0 0 1 2 2v4l2 2-2 2v4a2 2 0 0 1-2 2h-1" />
    </svg>
  )
}

function TestGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-[62%]" {...glyph}>
      <path d="M5 12.5l4.5 4.5L19 7" />
    </svg>
  )
}

function Word({ icon, tone, children }: { icon: ReactNode; tone: string; children: ReactNode }) {
  return (
    <span className="mx-[0.06em] inline-flex items-center gap-[0.22em] rounded-[0.42em] border border-line bg-tile py-[0.06em] pr-[0.32em] pl-[0.12em] align-middle whitespace-nowrap text-ink">
      <span
        aria-hidden="true"
        className={`inline-grid size-[0.95em] shrink-0 place-items-center rounded-[0.26em] shadow-[inset_0_1px_0_rgb(255_255_255/0.25)] ${tone}`}
      >
        {icon}
      </span>
      {children}
    </span>
  )
}

// Logos oficiais (simple-icons), em uma cor só, como uma fileira de marcas.
const tools = [siReact, siTypescript, siDotnet, siPostgresql, siTailwindcss, siGithubactions, siJira]

function ToolLogo({ icon }: { icon: (typeof tools)[number] }) {
  return (
    <li className="flex flex-col items-center gap-2">
      <svg viewBox="0 0 24 24" className="size-8 fill-current sm:size-9" role="img" aria-label={icon.title}>
        <path d={icon.path} />
      </svg>
      <span className="text-[12px] text-muted">{icon.title}</span>
    </li>
  )
}

const dockIcon =
  'grid size-10 place-items-center rounded-lg text-sub transition-colors hover:bg-tile-2 hover:text-ink'

export default function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="titulo-inicio"
      className={`${container} flex min-h-[calc(100svh-4rem)] flex-col items-center pt-12 pb-10 text-center sm:pt-20`}
    >
      <div className="my-auto flex w-full flex-col items-center">
        <h1
          id="titulo-inicio"
          className="max-w-[30ch] font-display text-[30px] leading-[1.7] font-medium tracking-[-0.02em] text-sub sm:text-5xl sm:leading-[1.6] lg:text-[64px]"
        >
          Desenvolvo{' '}
          {/* A vírgula fica presa à palavra, para não começar a linha seguinte sozinha. */}
          <span className="whitespace-nowrap">
            <Word icon={<ScreenGlyph />} tone="bg-[#ea6a1f] text-white">
              telas
            </Word>
            ,
          </span>{' '}
          construo{' '}
          <Word icon={<ApiGlyph />} tone="bg-[#5b5bd6] text-white">
            APIs
          </Word>{' '}
          e escrevo{' '}
          <Word icon={<TestGlyph />} tone="bg-[#c4f06a] text-[#1f3305]">
            testes
          </Word>{' '}
          com:
        </h1>

        <ul
          aria-label="Ferramentas do dia a dia"
          className="mt-12 flex max-w-[980px] flex-wrap justify-center gap-x-10 gap-y-8 text-ink sm:mt-16 sm:gap-x-14"
        >
          {tools.map((t) => (
            <ToolLogo key={t.slug} icon={t} />
          ))}
        </ul>

        <div className="mt-12 grid max-w-[60ch] gap-1 text-[15px] text-sub sm:mt-16 sm:text-base">
          <p>{profile.now}</p>
          <p>
            Quer conversar?{' '}
            <a href={`mailto:${profile.email}`} className="font-medium text-ink underline-offset-4 hover:underline">
              {profile.email}
            </a>{' '}
            ou{' '}
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-ink underline-offset-4 hover:underline"
            >
              LinkedIn
            </a>
            .
          </p>
        </div>
      </div>

      {/* Dock: as ações do início reunidas num lugar só, embaixo da primeira tela. */}
      <nav
        aria-label="Ações rápidas"
        className="mt-12 inline-flex items-center gap-1 rounded-2xl border border-line bg-tile p-2 shadow-[0_8px_24px_rgb(0_0_0/0.06)]"
      >
        <a href="#trabalho" className={buttonPrimary}>
          Ver entregas
        </a>
        <span className="mx-1 h-6 w-px bg-line" aria-hidden="true" />
        <a href={profile.resume} download className={dockIcon} aria-label="Baixar currículo" title="Baixar currículo">
          <DownloadIcon />
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer" className={dockIcon} aria-label="GitHub" title="GitHub">
          <GitHubIcon />
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" className={dockIcon} aria-label="LinkedIn" title="LinkedIn">
          <LinkedInIcon />
        </a>
      </nav>
    </section>
  )
}

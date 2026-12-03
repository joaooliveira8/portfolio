import type { JSX } from 'react'
import type { ProjectVisual } from '../data/projects'
import { FlowArrowIcon, LoopIcon } from './Icons'
import { tile, tileLabel } from './ui'

// Fluxo e regra tirados de docs/regras-do-negocio.md (RN-011 e RN-015)
// e de testes/casos-de-teste.md (CT-AUTH-002) do repositório do projeto.
// Cada estado tem a cor do que significa: novo, em andamento, parado esperando alguém, resolvido, encerrado.
const states = [
  { name: 'Aberto', dot: 'bg-info' },
  { name: 'Em andamento', dot: 'bg-warn' },
  { name: 'Aguardando usuário', dot: 'bg-muted' },
  { name: 'Resolvido', dot: 'bg-ok' },
  { name: 'Fechado', dot: 'bg-ink' },
]

function TicketsVisual() {
  return (
    <figure className={`${tile} sm:p-7`}>
      <figcaption className={tileLabel}>Máquina de estados de um chamado</figcaption>
      <ol className="mt-5 flex flex-col items-start gap-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2">
        {states.map((s, i) => (
          <li key={s.name} className="flex items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-lg border border-line bg-tile-2 px-3 py-1.5 text-sm font-medium whitespace-nowrap">
              <span className={`size-2 shrink-0 rounded-full ${s.dot}`} aria-hidden="true" />
              {s.name}
            </span>
            {i < states.length - 1 && <FlowArrowIcon className="shrink-0 rotate-90 text-muted sm:rotate-0" />}
          </li>
        ))}
      </ol>
      <p className="mt-5 flex gap-3 rounded-xl border border-dashed border-line p-4 text-[15px]">
        <LoopIcon className="mt-0.5 shrink-0 text-warn" />
        <span>
          <span className="font-medium">Solução rejeitada:</span> se o usuário recusar a solução, o chamado volta sozinho para Em
          andamento. <span className="font-mono text-[13px] text-muted">RN-015</span>
        </span>
      </p>
      <div className="mt-3 rounded-xl bg-tile-2 p-4">
        <div className="flex flex-wrap justify-between gap-2 font-mono text-[12px]">
          <span className="font-medium text-ink">CT-AUTH-002</span>
          <span className="text-muted">Autenticação · prioridade alta</span>
        </div>
        <p className="mt-2 font-medium">Login com credenciais inválidas</p>
        <p className="text-[15px] text-sub">Esperado: mensagem de erro, e o usuário não é autenticado.</p>
      </div>
    </figure>
  )
}

// Miniaturas com cores fixas: mostram os dois temas lado a lado, independente do tema atual.
const palettes = {
  claro: { bg: '#f1f1f2', tile: '#ffffff', ink: '#141416', sub: '#cfcfd4', acc: '#141416' },
  escuro: { bg: '#0c0c0e', tile: '#141416', ink: '#ededef', sub: '#34343a', acc: '#ededef' },
}

function MiniScreen({ name }: { name: keyof typeof palettes }) {
  const p = palettes[name]
  return (
    <figure className="m-0 grid min-w-0 gap-2">
      <div
        className="grid aspect-[4/3] max-w-full grid-cols-3 grid-rows-[auto_1fr_auto] gap-1.5 rounded-xl border border-line p-2.5"
        style={{ background: p.bg }}
        aria-hidden="true"
      >
        <div className="col-span-3 flex items-center gap-1.5">
          <span className="size-3 rounded-[4px]" style={{ background: p.acc }} />
          <span className="h-1.5 w-1/3 rounded-full" style={{ background: p.sub }} />
        </div>
        <div className="col-span-2 flex flex-col justify-end gap-1 rounded-lg p-2" style={{ background: p.tile }}>
          <span className="h-2 w-4/5 rounded-full" style={{ background: p.ink }} />
          <span className="h-2 w-3/5 rounded-full" style={{ background: p.ink }} />
          <span className="mt-1 h-2.5 w-2/5 rounded" style={{ background: p.acc }} />
        </div>
        <div className="rounded-lg" style={{ background: p.tile }} />
        <div className="col-span-3 h-4 rounded-md" style={{ background: p.tile }} />
      </div>
      <figcaption className="text-sm text-muted">Tema {name}</figcaption>
    </figure>
  )
}

function PortfolioVisual() {
  return (
    <div className={`${tile} sm:p-7`}>
      <p className={tileLabel}>Os dois temas, um só código</p>
      <div className="grid grid-cols-2 gap-3">
        <MiniScreen name="claro" />
        <MiniScreen name="escuro" />
      </div>
      <p className="mt-4 text-[15px] text-sub">
        Quer testar? Use o botão de tema no topo, ou envie o{' '}
        <a href="#contato" className="font-medium text-ink underline decoration-sub underline-offset-4">
          formulário de contato
        </a>{' '}
        vazio.
      </p>
    </div>
  )
}

// Rateio da mesa 12 como sai do simulador do Racha (src/data.ts do repositório racha, com os 10%).
// Papel com cores fixas, como no site do Racha: comprovante é claro nos dois temas.
const mesa12 = [
  { name: 'Ana', value: '44,04', note: 'pagou no bar' },
  { name: 'Bia', value: '68,34', note: 'caipirinha e água só dela' },
  { name: 'Caio', value: '59,42', note: 'chope, porções e pastel' },
  { name: 'Duda', value: '59,42', note: 'chope, porções e pastel' },
]

const paper = { bg: '#fffdf8', ink: '#1f1b16', sub: 'rgb(31 27 22 / 0.6)', rule: 'rgb(31 27 22 / 0.25)', acc: '#0b7a55' }

/** Borda serrilhada do papel térmico, a mesma do site do Racha. */
const serrilha = {
  mask: 'conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) 50% / 12px 100%',
  WebkitMask: 'conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) 50% / 12px 100%',
}

function RachaMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" fillRule="evenodd" aria-hidden="true">
      <path d="M3.5 3.5H11.9L10.3 8.5L12.3 12.5L10.7 20.5L9.8 21.8L8.8 20.5L7.8 21.8L6.8 20.5L5.8 21.8L4.8 20.5L3.5 21.6ZM5.6 6.6V7.8H9.4V6.6ZM5.6 9.8V11H9.9V9.8ZM5.6 13V14.2H10.9V13Z" />
      <path
        transform="translate(0.9 1.2)"
        d="M13.3 3.5H19.6V21.6L19.2 20.5L18.2 21.8L17.2 20.5L16.2 21.8L15.2 20.5L14.2 21.8L13.2 20.5H12.1L13.7 12.5L11.7 8.5ZM13.4 6.6V7.8H17.4V6.6ZM13.8 9.8V11H17.4V9.8ZM14.6 13V14.2H17.4V13Z"
      />
    </svg>
  )
}

function RachaVisual() {
  const rule = <div aria-hidden="true" className="my-3 border-t border-dashed" style={{ borderColor: paper.rule }} />
  return (
    <figure className={`${tile} sm:p-7`}>
      <figcaption className={`${tileLabel} flex items-center gap-2`}>
        <RachaMark className="size-5 text-ink" />
        Rateio da mesa 12, como sai do simulador
      </figcaption>
      <div className="mt-2 drop-shadow-[0_10px_18px_rgb(0_0_0/0.14)]">
        <div
          className="mx-auto max-w-[420px] px-5 pt-5 pb-[34px] font-mono text-[13px] leading-[22px]"
          style={{ background: paper.bg, color: paper.ink, ...serrilha }}
        >
          <p className="text-center font-medium">RATEIO · MESA 12</p>
          <p className="text-center" style={{ color: paper.sub }}>
            Bar do Zé · 4 pessoas · com 10%
          </p>
          {rule}
          <ul className="grid gap-2">
            {mesa12.map((p) => (
              <li key={p.name}>
                <p className="flex justify-between text-[14px] font-medium">
                  <span>{p.name}</span>
                  <span className="tabular-nums">R$ {p.value}</span>
                </p>
                <p style={{ color: paper.sub }}>{p.note}</p>
              </li>
            ))}
          </ul>
          {rule}
          <p className="flex justify-between">
            <span>Consumo</span>
            <span className="tabular-nums">210,20</span>
          </p>
          <p className="flex justify-between">
            <span>Serviço 10%</span>
            <span className="tabular-nums">21,02</span>
          </p>
          <p className="mt-1 flex justify-between text-[15px] font-medium">
            <span>Total</span>
            <span className="tabular-nums">R$ 231,22</span>
          </p>
          {rule}
          <p className="text-center" style={{ color: paper.acc }}>
            Soma das partes = total da mesa
          </p>
        </div>
      </div>
      <p className="mt-5 text-[15px] text-sub">
        Quer testar? No{' '}
        <a
          href="https://racha-amber.vercel.app/#simulador"
          target="_blank"
          rel="noreferrer"
          className="font-medium text-ink underline decoration-sub underline-offset-4"
        >
          simulador do site
        </a>
        , tire alguém de um item e veja as partes mudarem.
      </p>
    </figure>
  )
}

export const projectVisuals: Record<ProjectVisual, () => JSX.Element> = {
  tickets: TicketsVisual,
  portfolio: PortfolioVisual,
  racha: RachaVisual,
}

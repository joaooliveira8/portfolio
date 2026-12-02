import { certificates, education, jobs, profile, stack } from '../data/profile'
import { container, eyebrow, tile, tileLabel } from './ui'

// A stack completa, no formato de um package.json.
function StackJson() {
  return (
    <pre className="overflow-x-auto rounded-lg bg-code-bg p-4 font-mono text-[13px] leading-[1.8] whitespace-pre-wrap text-code-fg">
      {/* Cada chave é um bloco com recuo deslocado: ao quebrar, a lista continua alinhada. */}
      <code>
        <span className="block text-code-punct">{'{'}</span>
        <span className="block" style={{ paddingLeft: '4ch', textIndent: '-2ch' }}>
          <span className="text-code-key">"nome"</span>: <span className="text-code-str">"joao-pedro-oliveira"</span>,
        </span>
        {stack.map((g, i) => (
          <span key={g.key} className="block" style={{ paddingLeft: '4ch', textIndent: '-2ch' }}>
            <span className="text-code-key">"{g.key}"</span>: <span className="text-code-punct">[</span>
            {g.items.map((item, j) => (
              <span key={item}>
                <span className="text-code-str">"{item}"</span>
                {j < g.items.length - 1 && <span className="text-code-punct">, </span>}
              </span>
            ))}
            <span className="text-code-punct">]</span>
            {i < stack.length - 1 && ','}
          </span>
        ))}
        <span className="block text-code-punct">{'}'}</span>
      </code>
    </pre>
  )
}

export default function Journey() {
  return (
    <section id="trajetoria" aria-labelledby="titulo-trajetoria" className="border-t border-line">
      <div className={`${container} py-20`}>
        <p className={eyebrow}>Trajetória</p>
        <h2
          id="titulo-trajetoria"
          className="mt-3 max-w-[16ch] font-display text-[40px] leading-[1.04] font-medium tracking-[-0.03em] sm:text-6xl"
        >
          Do suporte ao código
        </h2>
        <p className="mt-4 max-w-[60ch] text-lg text-sub">
          Antes de programar, passei por design gráfico e edição de vídeo, rotina administrativa e suporte N2 em sistemas bancários.
          Hoje desenvolvo as telas que, antes, eu ajudava as pessoas a usar.
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Linha do tempo no estilo git log: um ponto por emprego, HEAD no atual. */}
          <ol className="relative min-w-0 self-start border-l-2 border-line pl-6 lg:col-span-7">
            {jobs.map((job, i) => (
              <li
                key={job.period}
                className="relative grid gap-1 pb-10 last:pb-0 sm:grid-cols-[150px_1fr] sm:gap-6"
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-1.5 -left-[33px] size-4 rounded-full border-[3px] ${
                    i === 0 ? 'border-acc bg-acc' : 'border-line bg-bg'
                  }`}
                />
                <p className="flex flex-wrap items-center gap-2 self-start pt-1 font-mono text-[13px] text-muted tabular-nums">
                  {job.period}
                  {i === 0 && (
                    <span className="rounded border border-acc px-1.5 text-[12px] text-acc">HEAD</span>
                  )}
                </p>
                <div className="min-w-0">
                  <h3 className="font-display text-2xl leading-tight font-medium tracking-[-0.015em]">{job.role}</h3>
                  <p className="font-medium text-sub">{job.company}</p>
                  <p className="mt-2 max-w-[58ch] text-sub">{job.summary}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="grid content-start gap-3 lg:col-span-5">
            <article className={tile}>
              <h3 className={tileLabel}>Formação</h3>
              <p className="font-display text-xl font-medium">{education.course}</p>
              <p className="text-sub">
                {education.school} · {education.status}
              </p>
            </article>
            <article className={tile}>
              <h3 className={tileLabel}>Certificados</h3>
              <ul className="grid gap-3">
                {certificates.map((c) => (
                  <li key={c.title} className="grid grid-cols-[1fr_auto] gap-3">
                    <span>
                      <span className="block font-medium leading-snug">{c.title}</span>
                      <span className="text-sm text-sub">{c.issuer}</span>
                    </span>
                    <span className="font-mono text-[13px] text-muted tabular-nums">{c.year}</span>
                  </li>
                ))}
              </ul>
            </article>
            <article className={tile}>
              <h3 className={tileLabel}>Idiomas e base</h3>
              <p>{profile.language}</p>
              <p className="text-sub">{profile.location}</p>
            </article>
            <article className={tile}>
              <h3 className={tileLabel}>Stack · package.json</h3>
              <StackJson />
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}

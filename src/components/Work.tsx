import { ArrowUpRight, Check } from 'lucide-react'
import clsx from 'clsx'
import { GithubIcon } from './icons'
import { copy, type Lang } from '../content'

export function Work({ lang }: { lang: Lang }) {
  const t = copy[lang].work

  return (
    <section id="proyectos" className="on-night bg-night text-paper">
      <div className="container-page py-20 sm:py-24">
        <div className="grid gap-8 border-b border-night-line pb-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="eyebrow text-mint">
              <span className="size-1.5 rounded-full bg-mint" aria-hidden />
              {t.eyebrow}
            </p>
            <h2 className="display-title mt-4 max-w-lg text-[clamp(2.2rem,5vw,3.8rem)] text-paper">
              {t.title}
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-paper/60 lg:justify-self-end">{t.intro}</p>
        </div>

        <div>
          {t.projects.map((project, index) => (
            <article
              key={project.slug}
              className="grid gap-10 border-b border-night-line py-14 last:border-0 last:pb-4 lg:grid-cols-12 lg:gap-12"
            >
              <div
                className={clsx(
                  'lg:col-span-7',
                  index % 2 === 1 && 'lg:order-2',
                )}
              >
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="project-frame group block overflow-hidden rounded-2xl border border-night-line p-2 transition-colors hover:border-mint/40"
                  aria-label={`${project.name} — ${t.demo}`}
                >
                  <div className="overflow-hidden rounded-xl border border-white/10">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.015]"
                    />
                  </div>
                </a>
                <div className="mt-3 flex items-center justify-between px-1 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-paper/35">
                  <span>{project.name}.app</span>
                  <span className="flex items-center gap-1.5">
                    <span className="size-1 rounded-full bg-mint/70" aria-hidden />
                    {lang === 'es' ? 'Demo en línea' : 'Live demo'}
                  </span>
                </div>
              </div>

              <div className={clsx('lg:col-span-5', index % 2 === 1 && 'lg:order-1')}>
                <div className="flex items-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-paper/40">
                  <span className="text-mint">{project.index}</span>
                  <span className="h-px w-5 bg-night-line" aria-hidden />
                  <span>{project.kind}</span>
                  <span className="ml-auto">{project.year}</span>
                </div>

                <h3 className="display-title mt-3 text-4xl text-paper sm:text-[2.6rem]">{project.name}</h3>
                <p className="mt-3 font-display text-lg italic leading-snug text-mint/90">{project.tagline}</p>

                <dl className="mt-6 space-y-4">
                  <div>
                    <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-paper/35">
                      {t.problem}
                    </dt>
                    <dd className="mt-1.5 text-[0.85rem] leading-relaxed text-paper/65">{project.problem}</dd>
                  </div>
                  <div>
                    <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-paper/35">
                      {t.approach}
                    </dt>
                    <dd className="mt-1.5 text-[0.85rem] leading-relaxed text-paper/65">{project.solution}</dd>
                  </div>
                </dl>

                <ul className="mt-6 space-y-2.5">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-2.5 text-[0.82rem] leading-relaxed text-paper/80">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-mint" aria-hidden />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 grid grid-cols-3 gap-2 border-y border-night-line py-4">
                  {project.metrics.map((metric) => (
                    <div key={metric.label}>
                      <p className="display-title text-2xl text-paper">{metric.value}</p>
                      <p className="mt-1 text-[0.62rem] leading-tight text-paper/40">{metric.label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-5">
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-paper/35">
                    {t.stackLabel}
                  </p>
                  <ul className="mt-2.5 flex flex-wrap gap-1.5">
                    {project.stack.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-night-line px-2.5 py-1 text-[0.65rem] text-paper/55"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap gap-2.5">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-mint px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-paper"
                  >
                    {t.demo}
                    <ArrowUpRight className="size-3.5" aria-hidden />
                  </a>
                  <a
                    href={project.code}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-night-line px-4 py-2.5 text-xs font-semibold text-paper/80 transition-colors hover:border-paper/40 hover:text-paper"
                  >
                    <GithubIcon className="size-3.5" />
                    {t.code}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

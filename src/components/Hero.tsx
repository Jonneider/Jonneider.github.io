import { ArrowDownRight, Download, MapPin } from 'lucide-react'
import { CV_PATH, copy, type Lang } from '../content'

export function Hero({ lang }: { lang: Lang }) {
  const t = copy[lang].hero

  return (
    <section id="inicio" className="relative overflow-hidden">
      <div className="paper-texture absolute inset-0 -z-10 opacity-70" aria-hidden />
      <div
        className="absolute -right-40 -top-40 -z-10 size-[34rem] rounded-full bg-mint/15 blur-3xl"
        aria-hidden
      />

      <div className="container-page grid gap-x-16 gap-y-8 pb-14 pt-12 sm:pt-20 lg:grid-cols-[1.35fr_0.65fr] lg:pb-20">
        <div className="lg:col-start-1 lg:row-start-1">
          <p className="eyebrow text-moss">
            <span className="size-1.5 rounded-full bg-moss" aria-hidden />
            {t.eyebrow}
          </p>

          <h1 className="display-title mt-5 text-[clamp(2.9rem,8vw,5.6rem)]">
            Jonneider
            <br />
            <span className="italic text-moss">Almeida</span>
          </h1>

          <p className="mt-6 max-w-xl font-display text-[clamp(1.2rem,2.2vw,1.6rem)] leading-snug text-ink">
            {t.role}
          </p>
        </div>

        <div className="mx-auto w-full max-w-[19rem] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-none lg:self-end">
          <div className="relative overflow-hidden rounded-[1.6rem] border border-line bg-paper-deep card-shadow">
            <img
              src="/portrait.png"
              alt={t.photoAlt}
              width={640}
              height={800}
              className="aspect-[4/5] w-full object-cover object-top"
            />
            <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/20 bg-ink/80 px-3.5 py-2.5 text-paper backdrop-blur">
              <p className="flex items-center gap-1.5 text-[0.68rem] font-medium tracking-wide text-paper/80">
                <MapPin className="size-3" aria-hidden />
                {t.location}
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-[0.7rem] font-semibold text-mint">
                <span className="size-1.5 rounded-full bg-mint" aria-hidden />
                {t.availability}
              </p>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between gap-4 px-1 text-[0.62rem] uppercase tracking-[0.16em] text-ink-faint">
            <span>TSU · UNEFA</span>
            <span className="text-right">{lang === 'es' ? 'Graduación dic 2026' : 'Graduating Dec 2026'}</span>
          </div>
        </div>

        <div className="lg:col-start-1 lg:row-start-2">
          <p className="max-w-xl text-[0.95rem] leading-relaxed text-ink-soft">{t.statement}</p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#proyectos"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-moss"
            >
              {t.ctaWork}
              <ArrowDownRight
                className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden
              />
            </a>
            <a
              href={CV_PATH[lang]}
              download
              className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-ink/5"
            >
              <Download className="size-4" aria-hidden />
              {t.ctaCv}
            </a>
          </div>

          <p className="mt-5 max-w-lg text-xs leading-relaxed text-ink-faint">{t.secondary}</p>
        </div>
      </div>

      <div className="container-page">
        <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          {t.facts.map((fact) => (
            <div key={fact.label} className="bg-paper px-5 py-6 sm:px-6">
              <dt className="display-title text-3xl text-moss">{fact.value}</dt>
              <dd className="mt-2 max-w-[15rem] text-xs leading-relaxed text-ink-soft">{fact.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

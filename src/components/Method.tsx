import { copy, type Lang } from '../content'

export function Method({ lang }: { lang: Lang }) {
  const t = copy[lang].method

  return (
    <section id="metodo" className="relative">
      <div className="container-page py-20 sm:py-24">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="eyebrow text-moss">
              <span className="size-1.5 rounded-full bg-moss" aria-hidden />
              {t.eyebrow}
            </p>
            <h2 className="display-title mt-4 max-w-md text-[clamp(2.2rem,5vw,3.6rem)]">{t.title}</h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-ink-soft lg:justify-self-end">{t.intro}</p>
        </div>

        <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {t.steps.map((step, index) => (
            <li key={step.title} className="group flex flex-col bg-paper p-6 transition-colors hover:bg-paper-deep/60">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.65rem] tracking-[0.18em] text-ink-faint">
                  0{index + 1}
                </span>
                <span className="size-1.5 rounded-full bg-moss/30 transition-colors group-hover:bg-moss" aria-hidden />
              </div>
              <h3 className="display-title mt-6 text-2xl">{step.title}</h3>
              <p className="mt-3 flex-1 text-[0.83rem] leading-relaxed text-ink-soft">{step.text}</p>
              <p className="mt-5 border-t border-line pt-3.5 text-[0.68rem] leading-relaxed text-ink-faint">
                <span className="font-semibold uppercase tracking-[0.12em] text-moss">→ </span>
                {step.deliverable}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

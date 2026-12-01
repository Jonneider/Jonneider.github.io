import { copy, type Lang } from '../content'

export function Skills({ lang }: { lang: Lang }) {
  const t = copy[lang].skills

  return (
    <section aria-labelledby="herramientas" className="bg-paper-deep/60">
      <div className="container-page py-20 sm:py-24">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow text-moss">
              <span className="size-1.5 rounded-full bg-moss" aria-hidden />
              {t.eyebrow}
            </p>
            <h2 id="herramientas" className="display-title mt-4 max-w-sm text-[clamp(2rem,4.5vw,3.2rem)]">
              {t.title}
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">{t.intro}</p>
          </div>

          <dl className="border-t border-line">
            {t.groups.map((group) => (
              <div
                key={group.title}
                className="grid gap-3 border-b border-line py-5 sm:grid-cols-[11rem_1fr] sm:gap-6"
              >
                <dt className="font-display text-lg text-ink">{group.title}</dt>
                <dd className="text-[0.8rem] leading-relaxed text-ink-soft">
                  {group.items.join(', ')}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

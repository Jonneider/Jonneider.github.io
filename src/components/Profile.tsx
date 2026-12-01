import { GraduationCap, Languages } from 'lucide-react'
import { copy, type Lang } from '../content'

export function Profile({ lang }: { lang: Lang }) {
  const t = copy[lang].profile

  return (
    <section id="perfil">
      <div className="container-page py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <p className="eyebrow text-moss">
              <span className="size-1.5 rounded-full bg-moss" aria-hidden />
              {t.eyebrow}
            </p>
            <h2 className="display-title mt-4 max-w-md text-[clamp(2.2rem,5vw,3.6rem)]">{t.title}</h2>
            <div className="mt-6 space-y-4">
              {t.paragraphs.map((paragraph) => (
                <p key={paragraph} className="max-w-prose text-[0.92rem] leading-relaxed text-ink-soft">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-line bg-paper-deep/50 p-5">
              <h3 className="flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink-faint">
                <Languages className="size-3.5 text-moss" aria-hidden />
                {t.languagesTitle}
              </h3>
              <p className="mt-2 text-sm text-ink-soft">{t.languages}</p>
            </div>
          </div>

          <div className="space-y-10">
            <div>
              <h3 className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-ink-faint">
                {t.experienceTitle}
              </h3>
              <ol className="mt-4 space-y-6 border-l border-line pl-6">
                {t.experience.map((job) => (
                  <li key={job.role} className="relative">
                    <span className="absolute -left-[1.72rem] top-1.5 size-2.5 rounded-full border-2 border-paper bg-moss" aria-hidden />
                    <p className="text-[0.66rem] font-medium uppercase tracking-[0.12em] text-moss">{job.period}</p>
                    <h4 className="mt-1 font-display text-xl">{job.role}</h4>
                    <p className="text-[0.75rem] text-ink-faint">{job.place}</p>
                    <ul className="mt-3 space-y-2">
                      {job.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-2 text-[0.8rem] leading-relaxed text-ink-soft">
                          <span className="mt-[0.6rem] size-1 shrink-0 rounded-full bg-ink-faint" aria-hidden />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h3 className="flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-ink-faint">
                <GraduationCap className="size-3.5 text-moss" aria-hidden />
                {t.educationTitle}
              </h3>
              <div className="mt-4 space-y-3">
                {t.education.map((study) => (
                  <div key={study.title} className="rounded-xl border border-line bg-paper p-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-lg leading-tight">{study.title}</h4>
                      <span className="font-mono text-[0.62rem] uppercase tracking-wider text-ink-faint">
                        {study.period}
                      </span>
                    </div>
                    <p className="mt-1 text-[0.75rem] text-ink-soft">{study.place}</p>
                    <p className="mt-2 text-[0.68rem] font-medium text-moss">{study.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

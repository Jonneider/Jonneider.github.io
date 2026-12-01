import { copy, type Lang } from '../content'

export function Footer({ lang }: { lang: Lang }) {
  const t = copy[lang].footer

  return (
    <footer className="on-night border-t border-night-line bg-night text-paper">
      <div className="container-page flex flex-col gap-3 py-7 text-[0.68rem] text-paper/40 sm:flex-row sm:items-center sm:justify-between">
        <p>{t.built}</p>
        <p className="font-mono uppercase tracking-[0.14em]">{t.rights}</p>
      </div>
    </footer>
  )
}

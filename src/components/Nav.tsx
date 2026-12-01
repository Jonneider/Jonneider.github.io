import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import clsx from 'clsx'
import { CV_PATH, copy, type Lang } from '../content'

interface NavProps {
  lang: Lang
  onLang: (lang: Lang) => void
}

export function Nav({ lang, onLang }: NavProps) {
  const t = copy[lang]
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const close = () => setOpen(false)
    window.addEventListener('hashchange', close)
    return () => window.removeEventListener('hashchange', close)
  }, [open])

  const links = [
    { href: '#proyectos', label: t.nav.work },
    { href: '#metodo', label: t.nav.method },
    { href: '#perfil', label: t.nav.profile },
    { href: '#contacto', label: t.nav.contact },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/85 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <a href="#inicio" className="flex items-center gap-3" aria-label={`${t.hero.name} — inicio`}>
          <span className="flex size-9 items-center justify-center rounded-[0.7rem] bg-ink text-paper">
            <span className="display-title pt-0.5 text-[0.95rem] tracking-tight">JA</span>
          </span>
          <span className="hidden text-sm font-semibold tracking-tight sm:block">
            Jonneider Almeida
          </span>
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="link-underline text-[0.8rem] font-medium text-ink-soft transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div
            className="flex items-center rounded-full border border-line bg-paper p-0.5"
            role="group"
            aria-label="Idioma / Language"
          >
            {(['es', 'en'] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => onLang(option)}
                aria-pressed={lang === option}
                className={clsx(
                  'rounded-full px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-wider transition-colors',
                  lang === option ? 'bg-ink text-paper' : 'text-ink-faint hover:text-ink',
                )}
              >
                {option}
              </button>
            ))}
          </div>

          <a
            href={CV_PATH[lang]}
            download
            className="hidden items-center gap-2 rounded-full bg-ink px-4 py-2 text-[0.75rem] font-semibold text-paper transition-colors hover:bg-moss sm:inline-flex"
          >
            {t.nav.cv}
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-movil"
            className="inline-flex size-9 items-center justify-center rounded-full border border-line text-ink md:hidden"
          >
            <span className="sr-only">{t.nav.menu}</span>
            {open ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <div id="menu-movil" className="border-t border-line bg-paper md:hidden">
          <nav aria-label="Principal" className="container-page flex flex-col py-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-line/70 py-3 text-sm font-medium text-ink-soft last:border-0"
              >
                {link.label}
              </a>
            ))}
            <a
              href={CV_PATH[lang]}
              download
              className="mt-3 inline-flex items-center justify-center rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-paper"
            >
              {t.nav.cv}
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}

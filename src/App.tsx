import { useEffect, useState } from 'react'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Work } from './components/Work'
import { Method } from './components/Method'
import { Skills } from './components/Skills'
import { Profile } from './components/Profile'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { copy, type Lang } from './content'

const STORAGE_KEY = 'jonneider:lang'

function initialLang(): Lang {
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored === 'es' || stored === 'en') return stored
  return navigator.language.toLowerCase().startsWith('en') ? 'en' : 'es'
}

export default function App() {
  const [lang, setLang] = useState<Lang>(initialLang)

  useEffect(() => {
    const meta = copy[lang].meta
    document.documentElement.lang = lang
    document.title = meta.title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', meta.description)
    window.localStorage.setItem(STORAGE_KEY, lang)
  }, [lang])

  return (
    <div className="min-h-dvh">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
      >
        {lang === 'es' ? 'Saltar al contenido' : 'Skip to content'}
      </a>

      <Nav lang={lang} onLang={setLang} />

      <main id="contenido">
        <Hero lang={lang} />
        <Work lang={lang} />
        <Method lang={lang} />
        <Skills lang={lang} />
        <Profile lang={lang} />
        <Contact lang={lang} />
      </main>

      <Footer lang={lang} />
    </div>
  )
}

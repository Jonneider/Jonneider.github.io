import { ArrowUpRight, Mail, MapPin, MessageCircle } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './icons'
import { copy, type Lang } from '../content'

export function Contact({ lang }: { lang: Lang }) {
  const t = copy[lang].contact
  const links = [
    { href: `mailto:${t.email}?subject=Proyecto`, label: t.email, icon: Mail },
    { href: 'https://github.com/Jonneider', label: t.github, icon: GithubIcon },
    { href: 'https://www.linkedin.com/in/jonneider-almeida', label: t.linkedin, icon: LinkedinIcon },
    { href: 'https://wa.me/584123781508', label: t.whatsapp, icon: MessageCircle },
  ]

  return (
    <section id="contacto" className="on-night relative overflow-hidden bg-night text-paper">
      <div
        className="absolute -left-32 bottom-0 size-[26rem] rounded-full bg-moss/25 blur-3xl"
        aria-hidden
      />
      <div className="container-page relative py-20 sm:py-28">
        <p className="eyebrow text-mint">
          <span className="size-1.5 rounded-full bg-mint" aria-hidden />
          {t.eyebrow}
        </p>

        <div className="mt-5 grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <div>
            <h2 className="display-title max-w-2xl text-[clamp(2.2rem,5.5vw,4.2rem)] text-paper">
              {t.title}
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-paper/60">{t.text}</p>

            <a
              href={`mailto:${t.email}`}
              className="group mt-8 inline-flex items-center gap-3 border-b border-mint/50 pb-1.5 font-display text-[clamp(1.5rem,3.4vw,2.4rem)] text-mint transition-colors hover:border-mint hover:text-paper"
            >
              {t.email}
              <ArrowUpRight className="size-6 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </a>
          </div>

          <div className="lg:justify-self-end">
            <ul className="space-y-2.5">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target={link.href.startsWith('mailto') ? undefined : '_blank'}
                    rel={link.href.startsWith('mailto') ? undefined : 'noreferrer'}
                    className="group flex items-center gap-3 text-sm text-paper/70 transition-colors hover:text-paper"
                  >
                    <span className="flex size-8 items-center justify-center rounded-full border border-night-line text-mint transition-colors group-hover:border-mint/50">
                      <link.icon className="size-3.5" aria-hidden />
                    </span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-8 space-y-2 border-t border-night-line pt-5 text-[0.72rem] text-paper/45">
              <p className="flex items-center gap-2">
                <MapPin className="size-3.5 text-mint/70" aria-hidden />
                {t.location}
              </p>
              <p className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-mint" aria-hidden />
                {t.availability}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

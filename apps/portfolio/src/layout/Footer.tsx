import { useEffect, useState } from 'react'
import { site } from '../config/site'
import { hrefTo, sitePages, type SitePage } from '../lib/routes'
import { Icon, type IconName } from '../ui/Icon'
import { Toggles } from './Toggles'
import './footer.css'

/** The SP mark's letters (as in ui/LogoMark), drawn on their own. */
const logoLetters =
  'M500 170 213 334 213 435 513 610 513 747 498 754 278 628 277 563 213 525 213 665 500 830 578 785 577 573 278 399 277 372 500 244 722 372 721 394 556 491 621 528 786 430 786 334Z' +
  'M500 306 379 383 500 460 621 383Z'

const work: readonly SitePage['id'][] = ['builds', 'experience', 'credentials']
const read: readonly SitePage['id'][] = ['writing', 'research', 'me']

const istTime = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' })

/** The time in Bengaluru, kept current to the minute. */
function useLocalTime(): string {
  const [time, setTime] = useState(() => istTime.format(new Date()))
  useEffect(() => {
    const timer = window.setInterval(() => setTime(istTime.format(new Date())), 15_000)
    return () => window.clearInterval(timer)
  }, [])
  return time
}

/**
 * Sits straight on the backplate, outside the panels: who the owner is and where, with the time there; the pages
 * in two short groups and the owner's profiles elsewhere; then the small print, the sound and theme switches and a
 * way back to the top. Contact is its own section on home, not repeated here.
 */
export function Footer() {
  const pages = sitePages()
  const group = (ids: readonly SitePage['id'][]) => ids.flatMap((id) => pages.filter((page) => page.id === id))
  const time = useLocalTime()
  const { footer } = site

  return (
    <footer className="site-footer container">
      <div className="site-footer__grid">
        <div className="site-footer__who">
          <a className="site-footer__name" href={hrefTo('home')}>
            <svg viewBox="190 150 620 700" aria-hidden="true" focusable="false">
              <path d={logoLetters} fillRule="evenodd" />
            </svg>
            {site.owner}
          </a>
          <p className="site-footer__role">{footer.about}</p>
          <p className="site-footer__status">
            <span>{footer.place}</span>
            <span>
              <time>{time}</time> IST
            </span>
          </p>
        </div>
        <FooterColumn title={footer.work} pages={group(work)} />
        <FooterColumn title={footer.read} pages={group(read)} />
        <nav className="site-footer__col" aria-label={footer.elsewhere}>
          <h2>{footer.elsewhere}</h2>
          <ul>
            {site.contact.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} rel="me noopener" target="_blank">
                  <Icon name={link.icon as IconName} size={14} />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="site-footer__base">
        <p>
          © {new Date().getFullYear()} {site.owner} · {footer.colophon}
        </p>
        <div className="site-footer__tools">
          <Toggles />
          <a className="site-footer__top" href="#main">
            {footer.top} <Icon name="arrowUp" size={14} />
          </a>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({ title, pages }: { readonly title: string; readonly pages: readonly SitePage[] }) {
  if (!pages.length) return null
  return (
    <nav className="site-footer__col" aria-label={title}>
      <h2>{title}</h2>
      <ul>
        {pages.map((page) => (
          <li key={page.id}>
            <a href={page.href}>{page.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

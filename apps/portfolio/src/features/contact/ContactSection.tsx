import { useEffect, useState } from 'react'
import { site } from '../../config/site'
import { hrefTo } from '../../lib/routes'
import { Icon } from '../../ui/Icon'
import { Reveal } from '../../ui/Reveal'
import { Badge } from './Badge'
import './contact.css'

/** A button that copies the address, for anyone without a mail app set up, and says so for a moment. */
function CopyButton({ email, label, copied }: { readonly email: string; readonly label: string; readonly copied: string }) {
  const [done, setDone] = useState(false)
  useEffect(() => {
    if (!done) return
    const timer = window.setTimeout(() => setDone(false), 1800)
    return () => window.clearTimeout(timer)
  }, [done])
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setDone(true)
    } catch {
      // Clipboard blocked: the address is on screen to select by hand.
    }
  }
  return (
    <button type="button" className="contact__button" onClick={copy} aria-label={done ? copied : `${label}: ${email}`} data-done={done || undefined}>
      <Icon name={done ? 'check' : 'copy'} size={15} />
      <span className="contact__copied" aria-live="polite">
        {done ? copied : ''}
      </span>
    </button>
  )
}

export function ContactSection() {
  const { contact } = site
  const headingId = `${contact.id}-title`
  const [replay, setReplay] = useState(0)

  return (
    <section className="panel panel--night contact" id={contact.id} aria-labelledby={headingId}>
      <div className="contact__grid container">
        <Reveal className="contact__copy">
          <p className="eyebrow">{contact.kicker}</p>
          <h2 className="contact__title" id={headingId}>
            {contact.title}
          </h2>
          <p className="contact__lead">{contact.lead}</p>
          {/* The address, in full, then the two things to do with it. */}
          <div className="contact__actions">
            {/* The address is the link: a click opens the mail app. The icon beside it copies it. */}
            <a className="contact__address" href={`mailto:${contact.email}`}>
              <span className="link-dots">{contact.email}</span>
              <Icon name="arrowUpRight" size={14} />
            </a>
            <CopyButton email={contact.email} label={contact.copyLabel} copied={contact.copied} />
          </div>
          <p className="eyebrow contact__find">{contact.findLabel}</p>
          <ul className="contact__list">
            {contact.links.map((link) => (
              <li key={link.href}>
                <a className="contact__row" href={link.href} target="_blank" rel="noopener noreferrer">
                  <Icon name={link.icon} size={18} />
                  <span className="contact__row-label">{link.label}</span>
                  <span className="contact__row-detail">{link.detail}</span>
                  <Icon name="arrowUpRight" size={14} />
                </a>
              </li>
            ))}
          </ul>
          {site.features.mePage ? (
            <a className="contact__book" href={hrefTo('me')}>
              {/* An outline book whose right page turns over on hover, the way the About book opens. */}
              <svg className="contact__book-icon" viewBox="0 0 32 24" aria-hidden="true" focusable="false">
                <path className="contact__book-base" d="M16 5.5C13 3.6 8.5 3 3 3.5v16c5.5-.5 10 .1 13 2 3-1.9 7.5-2.5 13-2v-16c-5.5-.5-10 .1-13 2Z" />
                <path className="contact__book-spine" d="M16 5.5v16" />
                <path className="contact__book-leaf" d="M16 5.5c3-1.9 7.5-2.5 13-2v16c-5.5-.5-10 .1-13 2Z" />
              </svg>
              <span className="contact__book-text">
                <span className="contact__book-label">{contact.offClock}</span>
                <span className="contact__book-hint">{contact.offClockHint}</span>
              </span>
              <Icon name="arrowRight" size={14} />
            </a>
          ) : null}
        </Reveal>
        <div className="contact__badge">
          <Badge replay={replay} />
        </div>
      </div>
      <button
        className="contact__replay"
        type="button"
        onClick={() => setReplay((count) => count + 1)}
        aria-label={contact.badge.replayLabel}
      >
        <Icon name="replay" size={13} />
      </button>
    </section>
  )
}

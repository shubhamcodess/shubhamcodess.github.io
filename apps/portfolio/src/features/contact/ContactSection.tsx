import { useEffect, useState } from 'react'
import { site } from '../../config/site'
import { hrefTo } from '../../lib/routes'
import { Icon } from '../../ui/Icon'
import { Reveal } from '../../ui/Reveal'
import { Badge } from './Badge'
import './contact.css'

/** The address itself, always shown; a click copies it, for anyone without a mail app set up. */
function CopyAddress({ email, copied, copyLabel }: { readonly email: string; readonly copied: string; readonly copyLabel: string }) {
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
    <button type="button" className="contact__address" onClick={copy} aria-label={`${copyLabel}: ${email}`}>
      <span>{email}</span>
      <Icon name={done ? 'check' : 'copy'} size={14} />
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
          <div className="contact__actions">
            <a className="contact__mail" href={`mailto:${contact.email}`}>
              <Icon name="mail" size={18} />
              <span>{contact.mailLabel}</span>
              <Icon name="arrowUpRight" size={14} />
            </a>
            <CopyAddress email={contact.email} copied={contact.copied} copyLabel={contact.copyLabel} />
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
            <a className="contact__offclock" href={hrefTo('me')}>
              <span>{contact.offClock}</span>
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

/**
 * A Corridor partner's "Explore membership" (content review, 11-30): a
 * pop-up with that partner's membership offerings, in place of a link off
 * the site.
 *
 * What it shows, for the partner passed in:
 *   1. the partner's own offerings, `partner.offerings`, word for word as
 *      the client supplies them (none supplied yet: the block is left out
 *      until they are)
 *   2. "Through IBA membership": which IBA classes include the partner's
 *      membership, read from the Membership page's own matrix row
 *      (`partner.matrix`, e.g. 'IBA-Block Connect'), so the two never
 *      disagree, and the class benefits that relate to the partner
 *      (`partner.related`, by benefit title, from the same data)
 *   3. Enquire about membership (the Let's Talk form), Compare all tiers
 *      (/membership#plans) and a small link to the partner's own site
 *
 * A native <dialog>: Escape closes it, focus stays inside it while open
 * and returns to the button after. data-lenis-prevent keeps the page's
 * smooth scroll from capturing the wheel inside it.
 */

import { useRef } from 'react'
import { Go } from '../sections/service/ServiceBlocks'
import { PLANS, MATRIX, CLASSES } from './CorridorPlans'
import { openEnquiry } from '../lib/enquiryStore'

const ENQUIRY = 'Membership'

/* the benefit text for a title, from any Web360 class */
const benefit = (title) => {
  for (const p of PLANS.web360) {
    const b = p.benefits.find((x) => x.t === title)
    if (b) return { ...b, cls: p.name }
  }
  return null
}

export default function PartnerMembership({ partner }) {
  const dlg = useRef(null)
  const opener = useRef(null)
  const row = partner.matrix ? MATRIX.find((r) => r[0] === partner.matrix) : null
  const included = row ? CLASSES.filter((_, i) => row[i + 1]) : []
  const related = (partner.related || []).map(benefit).filter(Boolean)

  const open = () => dlg.current?.showModal()
  const close = () => dlg.current?.close()
  /* a click on the dimmed backdrop (the dialog itself, outside its panel) */
  const onBackdrop = (e) => {
    if (e.target === dlg.current) close()
  }

  const classLine = !row
    ? null
    : included.length === CLASSES.length
      ? `${partner.matrix} is included with every IBA membership class.`
      : `${partner.matrix} is included with ${included.join(' and ')}.`

  return (
    <>
      <button type="button" className="cpn-partner__go" onClick={open} aria-haspopup="dialog" ref={opener}>
        Explore membership <span aria-hidden="true">→</span>
      </button>

      <dialog
        ref={dlg}
        className="pmd"
        aria-labelledby={`pmd-${partner.key}`}
        onClick={onBackdrop}
        data-lenis-prevent=""
      >
        <div className="pmd__panel">
          <button type="button" className="pmd__x" onClick={close} aria-label="Close">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>

          <header className="pmd__head">
            {partner.logo && (
              <span className={`pmd__logo${partner.wide ? ' pmd__logo--wide' : ''}`}>
                <img src={partner.logo} alt="" />
              </span>
            )}
            <div>
              <p className="pmd__tag">{partner.tag}</p>
              <h2 className="pmd__title" id={`pmd-${partner.key}`}>
                {partner.name} membership
              </h2>
            </div>
          </header>
          <p className="pmd__lede">{partner.text}</p>

          {partner.offerings?.length > 0 && (
            <section className="pmd__block">
              <h3 className="pmd__h">{partner.name} offerings</h3>
              <ul className="pmd__list">
                {partner.offerings.map((o) => (
                  <li key={o.t || o}>
                    {o.t ? (
                      <>
                        <b>{o.t}</b>
                        {o.d && <span>{o.d}</span>}
                      </>
                    ) : (
                      <span>{o}</span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="pmd__block">
            <h3 className="pmd__h">Through IBA membership</h3>
            {row ? (
              <>
                <ul className="pmd__classes" aria-label="IBA membership classes">
                  {CLASSES.map((c) => {
                    const on = included.includes(c)
                    return (
                      <li key={c} className={on ? 'is-in' : undefined}>
                        <span aria-hidden="true">{on ? '✓' : '–'}</span>
                        {c}
                        <span className="sr-only">{on ? ', included' : ', not included'}</span>
                      </li>
                    )
                  })}
                </ul>
                <p className="pmd__note">{classLine}</p>
              </>
            ) : (
              <p className="pmd__note">
                Membership with {partner.name} through IBA is arranged on enquiry; the IBA team will share the details.
              </p>
            )}
            {related.length > 0 && (
              <ul className="pmd__list">
                {related.map((b) => (
                  <li key={b.t}>
                    <b>{b.t}</b>
                    <span>{b.d}</span>
                    <em>{b.cls}</em>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <div className="pmd__actions">
            {/* a button that closes this pop-up, then opens the Let's Talk
                form on the Membership topic; a data-enquiry link would open
                the form while this stayed on top of it */}
            <button
              type="button"
              className="pk-btn pk-btn--primary"
              onClick={() => {
                close()
                openEnquiry({ topic: ENQUIRY, from: opener.current })
              }}
            >
              Enquire about membership <span aria-hidden="true">→</span>
            </button>
            {/* closed from a wrapper: an onClick on Go would replace its own
                navigation */}
            <span className="pmd__go" onClickCapture={close}>
              <Go className="pk-btn pk-btn--ghost" href="/membership#plans">
                Compare all tiers
              </Go>
            </span>
          </div>
          {partner.href && (
            <a className="pmd__site" href={partner.href} target="_blank" rel="noopener noreferrer">
              Visit {partner.name}’s website <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </dialog>
    </>
  )
}

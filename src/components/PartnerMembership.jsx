/**
 * A Corridor partner's "Explore membership" (content review, 11-30): a
 * pop-up with that partner's membership offerings, in place of a link off
 * the site.
 *
 * What it shows, for the partner passed in:
 *   1. the partner's own tiers, `partner.tiers` ({ name, sub?, lead?,
 *      offerings }), word for word as supplied, LESS every tier that is part
 *      of IBA membership (`partner.ibaTiers`, e.g. ['Global Member']), as
 *      tabs; left out until supplied
 *   2. Enquire about membership (the Let's Talk form) and Compare all
 *      tiers (/membership#plans). No links to partners' own websites, and
 *      no "Through IBA membership" block (both by request, 12-01/12-02).
 *   `partner.labels` ({ go, title, tiers, enquire }) rewords the pop-up for a
 *   partner that offers something other than membership (Visionera Academy's
 *   programmes). A partner with no tiers has no pop-up: its button opens the
 *   enquiry form (12-18).
 *
 * A native <dialog>: Escape closes it, focus stays inside it while open
 * and returns to the button after. data-lenis-prevent keeps the page's
 * smooth scroll from capturing the wheel inside it.
 */

import { useRef, useState } from 'react'
import { Go } from '../sections/service/ServiceBlocks'
import { openEnquiry } from '../lib/enquiryStore'

const ENQUIRY = 'Membership'

export default function PartnerMembership({ partner }) {
  const dlg = useRef(null)
  const opener = useRef(null)
  /* the partner's own tiers, less every one that is part of IBA membership */
  const inIba = partner.ibaTiers || []
  const otherTiers = (partner.tiers || []).filter((t) => !inIba.includes(t.name))
  const [tierAt, setTierAt] = useState(0)
  const shown = Math.min(tierAt, Math.max(otherTiers.length - 1, 0))
  const groups = [...new Set(otherTiers.map((t) => t.group || ''))]

  const labels = {
    go: 'Explore membership',
    title: `${partner.name} membership`,
    tiers: `${partner.name} tiers`,
    enquire: 'Enquire about membership',
    ...partner.labels,
  }

  const open = () => dlg.current?.showModal()
  const close = () => dlg.current?.close()
  /* a click on the dimmed backdrop (the dialog itself, outside its panel) */
  const onBackdrop = (e) => {
    if (e.target === dlg.current) close()
  }

  if (!otherTiers.length) {
    return (
      <button
        type="button"
        className="cpn-partner__go"
        aria-label={`${labels.go} about ${partner.name}`}
        onClick={(e) => openEnquiry({ topic: 'Web3 Corridor', from: e.currentTarget })}
      >
        {labels.go} <span aria-hidden="true">→</span>
      </button>
    )
  }

  return (
    <>
      <button type="button" className="cpn-partner__go" onClick={open} aria-haspopup="dialog" ref={opener}>
        {labels.go} <span aria-hidden="true">→</span>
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
                {labels.title}
              </h2>
            </div>
          </header>
          <p className="pmd__lede">{partner.text}</p>



          {/* the partner's own tiers, less every tier that is part of IBA
              membership (content review, 12-01): `partner.tiers`, word for
              word as supplied; `partner.ibaTiers`, the names left out */}
          {otherTiers.length > 0 && (
            <section className="pmd__block">
              <h3 className="pmd__h">
                {labels.tiers}
              </h3>
              {partner.tiersIntro && <p className="pmd__note">{partner.tiersIntro}</p>}
              {otherTiers.length > 1 && (
                <div className="pmd__tabs" role="tablist" aria-label={labels.tiers}>
                  {/* tiers in groups (e.g. individuals, companies) when the
                      partner sorts them so; otherwise one row */}
                  {groups.map((g) => (
                    <div className="pmd__tabGroup" key={g || 'all'}>
                      {g && <span className="pmd__tabLabel">{g}</span>}
                      <div className="tmd__pick">
                        {otherTiers.map((t, n) =>
                          (t.group || '') === g ? (
                            <button
                              key={t.name}
                              type="button"
                              role="tab"
                              aria-selected={n === shown}
                              className="tmd__pickBtn"
                              aria-pressed={n === shown}
                              onClick={() => setTierAt(n)}
                            >
                              {t.name}
                            </button>
                          ) : null,
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <div className="pmd__tier" role={otherTiers.length > 1 ? 'tabpanel' : undefined}>
                <p className="pmd__tierName">
                  {otherTiers[shown].name}
                  {otherTiers[shown].sub && <span> · {otherTiers[shown].sub}</span>}
                </p>
                {otherTiers[shown].lead && <p className="pmd__note">{otherTiers[shown].lead}</p>}
                {/* a feature table ({ t, v } rows, e.g. "Podcast features: 2")
                    or a list (text, or { t, d }) */}
                {otherTiers[shown].offerings.some((o) => o.v !== undefined) ? (
                  <dl className="pmd__rows">
                    {otherTiers[shown].offerings.map((o) => (
                      <div key={o.t}>
                        <dt>{o.t}</dt>
                        <dd>{o.v === true ? <span className="tmd__yes">✓ Included</span> : o.v}</dd>
                      </div>
                    ))}
                  </dl>
                ) : (
                  <ul className="pmd__ticks">
                    {otherTiers[shown].offerings.map((o) => (
                      <li key={o.t || o}>
                        <span className="pmd__tick" aria-hidden="true">
                          ✓
                        </span>
                        {o.t ? (
                          <span>
                            <b>{o.t}</b>
                            {o.d && <> {o.d}</>}
                          </span>
                        ) : (
                          o
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          )}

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
              {labels.enquire} <span aria-hidden="true">→</span>
            </button>
            {/* closed from a wrapper: an onClick on Go would replace its own
                navigation */}
            <span className="pmd__go" onClickCapture={close}>
              <Go className="pk-btn pk-btn--ghost" href="/membership#plans">
                Compare all tiers
              </Go>
            </span>
          </div>
        </div>
      </dialog>
    </>
  )
}

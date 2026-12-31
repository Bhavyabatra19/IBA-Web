/**
 * A membership tier's pop-up (content review, 12-01): opened by clicking a
 * tier card on the Membership page.
 *
 * Two views in one dialog:
 *   benefits  the tier's card, its benefits in full, and everything the
 *             Web360 matrix includes for it; then "Compare with another
 *             plan", one button per other class
 *   compare   the two chosen classes side by side, every matrix row, the
 *             rows that differ marked; switch the other plan or go back
 * A tier with no siblings (Gold Xchange) shows its benefits only.
 *
 * Request information closes the dialog and opens the Let's Talk form on
 * Membership. A native <dialog>: Escape and the backdrop close it, focus
 * returns to the card. Styles: .pmd (shared with the partner pop-ups) and
 * .tmd in brandbook.css.
 */

import { useEffect, useRef, useState } from 'react'
import TierCard from './TierCard'
import { GoldBars } from './CorridorPlans'
import { openEnquiry } from '../lib/enquiryStore'

const ENQUIRY = 'Membership'

const Mark = ({ v }) =>
  v === true ? (
    <span className="tmd__yes">
      ✓<span className="sr-only"> Included</span>
    </span>
  ) : v ? (
    <span className="tmd__note">{v}</span>
  ) : (
    <span className="tmd__no">
      –<span className="sr-only"> Not included</span>
    </span>
  )

/**
 * @param {object}   p
 * @param {object}   p.plan     the tier opened, or null when closed
 * @param {object[]} p.plans    the tiers on the same track (for compare)
 * @param {Array}    p.matrix   rows [label, ...one value per class], or null
 * @param {string[]} p.classes  the class names, in matrix column order
 * @param {Function} p.onClose
 * @param {object}   p.from     the element to return focus to
 */
export default function TierModal({ plan, plans, matrix, classes, onClose, from }) {
  const dlg = useRef(null)
  const [other, setOther] = useState(null)
  /* the comparison can be cut to the rows that differ */
  const [diffOnly, setDiffOnly] = useState(false)

  useEffect(() => {
    const d = dlg.current
    if (!d) return
    if (plan && !d.open) {
      setOther(null)
      d.showModal()
    }
    if (!plan && d.open) d.close()
  }, [plan])

  const close = () => {
    dlg.current?.close()
  }

  if (!plan) return <dialog ref={dlg} className="pmd tmd" onClose={onClose} />

  const col = (name) => classes.indexOf(name)
  const mine = col(plan.name)
  const others = matrix && mine >= 0 ? plans.filter((x) => x.name !== plan.name) : []
  const included = matrix && mine >= 0 ? matrix.filter((r) => r[mine + 1]) : []
  /* the two in the order of the classes, so the lower tier is on the left */
  const pair = other ? [plan, other].sort((a, b) => col(a.name) - col(b.name)) : []

  return (
    <dialog
      ref={dlg}
      className="pmd tmd"
      aria-labelledby="tmd-title"
      onClose={() => {
        onClose()
        from?.focus?.()
      }}
      onClick={(e) => e.target === dlg.current && close()}
      data-lenis-prevent=""
    >
      <div className="pmd__panel">
        <button type="button" className="pmd__x" onClick={close} aria-label="Close">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        {!other ? (
          <>
            <header className="tmd__head">
              <div className="tmd__card" aria-hidden="true">
                {plan.art === 'gold-bars' ? <GoldBars /> : <TierCard metal={plan.metal} label={plan.name} />}
              </div>
              <div>
                {plan.sub && <p className="pmd__tag">{plan.sub}</p>}
                <h2 className="pmd__title" id="tmd-title">
                  {plan.name}
                </h2>
                {plan.tagline && <p className="tmd__tagline">{plan.tagline}</p>}
              </div>
            </header>
            {plan.lead && <p className="pmd__lede">{plan.lead}</p>}

            <section className="pmd__block">
              <h3 className="pmd__h">{plan.includes || 'Benefits'}</h3>
              <ul className="pmd__list">
                {plan.benefits.map((b) =>
                  typeof b === 'string' ? (
                    <li key={b}>
                      <span>{b}</span>
                    </li>
                  ) : (
                    <li key={b.t}>
                      <b>{b.t}</b>
                      <span>{b.d}</span>
                    </li>
                  ),
                )}
              </ul>
            </section>

            {included.length > 0 && (
              <section className="pmd__block">
                <h3 className="pmd__h">{plan.checksTitle || `Everything ${plan.name} includes`}</h3>
                <ul className="tmd__checks">
                  {included.map(([label, ...v]) => (
                    <li key={label}>
                      <Mark v={v[mine]} />
                      <span>{label}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {others.length > 0 && (
              <section className="pmd__block">
                <h3 className="pmd__h">Compare with another plan</h3>
                <div className="tmd__pick">
                  {others.map((o) => (
                    <button key={o.name} type="button" className="tmd__pickBtn" onClick={() => setOther(o)}>
                      {plan.name} vs {o.name} <span aria-hidden="true">→</span>
                    </button>
                  ))}
                </div>
              </section>
            )}
          </>
        ) : (
          <>
            <header className="tmd__vsHead">
              <button type="button" className="tmd__back" onClick={() => setOther(null)}>
                <span aria-hidden="true">←</span> {plan.name} benefits
              </button>
              <h2 className="pmd__title" id="tmd-title">
                {pair[0].name} vs {pair[1].name}
              </h2>
              <div className="tmd__pick">
                <span className="tmd__pickLabel">Compare {plan.name} with</span>
                {others.map((o) => (
                  <button
                    key={o.name}
                    type="button"
                    className="tmd__pickBtn"
                    aria-pressed={o.name === other.name}
                    onClick={() => setOther(o)}
                  >
                    {o.name}
                  </button>
                ))}
              </div>
            </header>

            <label className="tmd__toggle">
              <input type="checkbox" checked={diffOnly} onChange={(e) => setDiffOnly(e.target.checked)} />
              <span>Show differences only</span>
            </label>

            <div className="tmd__tableWrap">
              <table className="tmd__table">
                <thead>
                  <tr>
                    <th scope="col">Benefit</th>
                    {pair.map((p) => (
                      <th scope="col" key={p.name}>
                        <span className={`tmd__metal tmd__metal--${p.metal}`} aria-hidden="true" />
                        {p.name}
                        {p.sub && <small>{p.sub}</small>}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {matrix.map(([label, ...v]) => {
                    const a = v[col(pair[0].name)]
                    const b = v[col(pair[1].name)]
                    const differs = a !== b
                    if (diffOnly && !differs) return null
                    return (
                      <tr key={label} className={differs ? 'is-diff' : undefined}>
                        <th scope="row">
                          {label}
                          {differs && <span className="sr-only"> (differs)</span>}
                        </th>
                        <td>
                          <Mark v={a} />
                        </td>
                        <td>
                          <Mark v={b} />
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
            <p className="pmd__note">
              <span className="tmd__key" aria-hidden="true" /> Highlighted rows differ between {pair[0].name} and{' '}
              {pair[1].name}.
            </p>
          </>
        )}

        <div className="pmd__actions">
          <button
            type="button"
            className="pk-btn pk-btn--primary"
            onClick={() => {
              close()
              openEnquiry({ topic: ENQUIRY, from })
            }}
          >
            Request information <span aria-hidden="true">→</span>
          </button>
          {other && (
            <button type="button" className="pk-btn pk-btn--ghost" onClick={() => setOther(null)}>
              Back to {plan.name}
            </button>
          )}
        </div>
      </div>
    </dialog>
  )
}

/**
 * Web3 Corridor membership plans behind tabs: the four Web360 Club
 * memberships (Access Class, added 12-31-2026, then Club Class, Premier Class
 * and Gold Class; content review, 11-14-2026) and the Indo–UAE Startup
 * Xchange, each with its tier cards. The cards reuse the
 * site's tier card (.mbr-tier, with a TierCard in each metal); the tabs are styled in
 * brandbook.css (.cpl).
 *
 * Each Web360 card is short, to fit one screen (by request, 12-31-2026): the
 * first BRIEF benefits by title, then Show more opens that card in full, on
 * its own. A Request Information button on each (by request, 11-12-2026).
 *
 * The corridor partners' benefit links (TheCircle, TheBlock) that sat above
 * the Web360 Club tier cards were removed by request (11-30-2026).
 *
 * No prices anywhere on the site (by request, 11-04-2026): the cards give
 * who each tier is for and what it includes; terms are shared on enquiry.
 */

import { useEffect, useState } from 'react'
import TierCard from './TierCard'

/* the Gold Xchange graphic: 3D gold bars (public/images/gold-bars.svg) */
export const GoldBars = () => (
  <span className="tbars" aria-hidden="true">
    <img src="/images/gold-bars.svg" alt="" width="520" height="300" decoding="async" />
  </span>
)
import TierModal from './TierModal'
import { Bullets } from './Kit'

const ENQUIRY = 'Membership'

/* how many benefit titles a closed card shows */
const BRIEF = 3

const TRACKS = [
  {
    key: 'web360',
    label: 'Web360 Club',
    title: 'Web360 Club Membership Benefits',
    intro: 'Membership positioning: Access Class opens the network, with a verified identity and funding preparation; Club Class establishes ecosystem access and knowledge; Premier Class strengthens visibility, business development and commercial readiness; Gold Class delivers executive-level engagement, institutional positioning and priority growth opportunities in the heart of Dubai. Learning with Visionera Academy starts at Premier Class, from startup growth to executive programmes.',
  },
  {
    key: 'xchange',
    label: 'Indo–UAE Startup Xchange',
    intro: 'A distinct bilateral market-entry membership, Gold Xchange, built around a 12-week launch sprint.',
  },
]

export const PLANS = {
  /* the Web3 Corridor memberships (content review, 11-14-2026): one set of
     tiers in place of the Founder & Investor and Tokenization & Institutions
     tracks */
  web360: [
    /* added 12-31-2026, copy as supplied. No `sub` (none was given).
       IBA Linkk is not a MATRIX row until it is confirmed whether the higher
       classes include it, so the pop-up's list from the matrix is headed "at
       a glance" (`checksTitle`), not "Everything Access Class includes" */
    {
      metal: 'steel',
      name: 'Access Class',
      tagline: 'Discover • Connect',
      includes: 'IBA Access Class Membership',
      checksTitle: 'Access Class at a glance',
      benefits: [
        { t: 'Verified Identity & Secure Access', d: 'Club badge, IBA SafeVault for corporate documentation and KYC/KYB for data room.' },
        { t: 'Access to IBA Linkk', d: 'Onboarding onto the startup-investor platform, and access to the global investor directory.' },
        { t: 'Funding Readiness & Investor Preparation', d: 'Growth advisory, pitch deck and business plan reviews, and tailored funding preparation assistance.' },
        { t: 'Networking & Global Exposure', d: 'Access to the global member directory, Web3 Corridor introductions, Dubai co-hosted event privileges and special event pricing.' },
        { t: 'Visibility & Member Privileges', d: 'IBA LinkedIn spotlights, promotional opportunities, and preferential pricing on Web3 Corridor services and products.' },
      ],
    },
    {
      metal: 'bronze',
      name: 'Club Class',
      sub: 'Essential Access',
      tagline: 'Learn • Connect • Explore',
      includes: 'Club Class Membership — Exclusive Benefits',
      benefits: [
        { t: 'Verified Identity & Secure Access', d: 'Official Club badge, IBA SafeVault for corporate documentation and KYC/KYB, and access to the global member and partner directory.' },
        { t: 'Strategic Advisory & Growth Enablement', d: 'GTM blueprint, product lifecycle advisory, business planning, expansion strategies and regulatory mentoring.' },
        { t: 'Funding Readiness & Investor Preparation', d: 'Growth advisory, pitch deck and business plan reviews, and tailored funding preparation assistance.' },
        { t: 'Exclusive Networking & Global Exposure', d: 'Curated roundtables, member roundups, Web3 Corridor introductions, Dubai co-hosted event privileges and special event pricing.' },
        { t: 'Visibility & Preferred Member Privileges', d: 'IBA LinkedIn spotlights, promotional opportunities, and preferential pricing on Web3 Corridor services and products.' },
      ],
    },
    {
      metal: 'silver',
      name: 'Premier Class',
      sub: 'Growth & Visibility',
      tagline: 'Position • Engage • Accelerate',
      includes: 'Includes all Club Class benefits, plus:',
      benefits: [
        { t: 'Strategic Advisory & Growth Acceleration', d: 'Six months of expert board advisory, strategic mentoring, KPI and milestone reviews, and business growth planning.' },
        { t: 'Market Readiness & Business Expansion', d: 'Comprehensive market readiness assessments, business setup blueprints, and strategic guidance for market entry and expansion.' },
        { t: 'Investment Readiness & Grant Opportunities', d: 'Mock investor committee exposure, investment preparation, and advisory on blockchain grants and funding opportunities.' },
        { t: 'Talent Access & Technical Enablement', d: 'Priority access to the IBA talent pool, on-request technical interns, and expert support for innovation and execution.' },
        { t: 'Global Visibility & Thought Leadership', d: 'Startup podcasts, media exposure, white paper publishing support, and subsidized access to exclusive industry events and passes on request.' },
        /* the Visionera Academy learning track (IBA × Visionera Academy copy proposal v3.1, 12-04),
           from Premier Class up (by request, 12-31) */
        { t: 'Learning & Capability', d: 'Academy access for up to 3 team members, with Startup Growth programmes on the IBA learning platform covering sales essentials, entrepreneurship, AI, and tokenization and blockchain fundamentals for founders.' },
      ],
    },
    {
      metal: 'gold',
      name: 'Gold Class',
      sub: 'Executive & Institutional',
      tagline: 'Lead • Expand • Scale',
      includes: 'Includes all Premier Class benefits, plus:',
      lead: 'Premier Class privileges. Premium Dubai presence. Global Web3 opportunities.',
      benefits: [
        { t: 'All Premier Class Privileges', d: 'Complete access to strategic advisory, investment readiness, talent networks, market expansion, global visibility and growth acceleration services.' },
        { t: 'Dubai Web3 Experience Center Access', d: 'Exclusive access to full-service business facilities, professional office space and operational support at Dubai’s prestigious World Trade Centre.' },
        { t: 'Premium Business Establishment & Market Access', d: 'Dedicated support for establishing a Dubai presence, facilitating business operations, strategic partnerships and cross-border market expansion.' },
        { t: 'Tokenization Launch & Ecosystem Enablement', d: 'Privileged access to IBA’s premier Dubai partner, TheBlock, leveraging its ecosystem for tokenization launches, industry showcases, curated events and strategic networking.' },
        { t: 'Global Visibility & Institutional Connections', d: 'Enhanced brand positioning, media exposure, executive networking and curated introductions to investors, institutions and Web3 ecosystem leaders through the IBA Web3 Corridor.' },
        { t: 'Growth Learning & Team Capability', d: 'Academy access for up to 5 team members, with Scale & Expansion programmes in market entry readiness, market expansion, AI for leaders, and tokenomics and investor access.' },
        { t: 'Executive Learning', d: 'Academy access for up to 10 team members on the IBA learning platform, covering growth strategy, leadership across borders and tokenization launch readiness, with the option of in-person executive programmes at the Dubai Web3 Experience Center.' },
      ],
    },
  ],
  /* one tier, Gold Xchange (IBA Membership Matrix, 11-13-2026) */
  xchange: [
    {
      metal: 'gold',
      /* a stack of 3D gold bars in place of the card (12-02) */
      art: 'gold-bars',
      name: 'Gold Xchange',
      sub: '12-week Launch Sprint',
      audience: 'Startups ready for a structured India ↔ UAE launch',
      benefits: [
        'Member events and briefings',
        'Founder community across both markets',
        'Network and ecosystem orientation',
        'India → UAE or UAE → India track',
        'Compliance clinics',
        'Curated introductions',
        'Named corridor concierge',
        'Market-entry support and partner navigation',
        '12-week launch sprint: validate, build, launch',
        'Demo day and soft-landing support',
      ],
    },
  ],
}

/* the full Web360 Club matrix (IBA Membership Matrix, 11-13-2026), row by
   row: what each class includes (true, or a note such as how many a year),
   shown as a comparison table under the cards. No prices (by request).
   Values follow the order of CLASSES. Access Class (12-31) is ticked only
   where its supplied benefits support the row. */
export const MATRIX = [
  ['Verified Club badge', true, true, true, true],
  ['IBA SafeVault: data room, corporate documents and KYC/KYB', true, true, true, true],
  ['Roundtable invitations and the members’ roundup', false, '2 a year', '4 a year', '6 a year'],
  ['Funding prep and assistance: growth advisory, deck and plan reviews', true, true, true, true],
  ['Member pricing on Corridor services and products', true, true, true, true],
  ['Dubai co-hosted event packages and special prices', true, true, true, true],
  ['GTM blueprint', false, true, true, true],
  ['Global member and partner directory', 'Member directory', true, true, true],
  ['Product advisory: blueprint analysis, lifecycle, expansion and business plan', false, true, true, true],
  ['Mentoring on the regulatory framework', false, true, true, true],
  ['Introduction to the Web3 Corridor promotions', true, true, true, true],
  ['IBA promotion and LinkedIn spotlight', true, true, true, true],
  ['Event passes, on request and subsidised', false, false, true, 'Connect: full service'],
  ['Advisor on Board: KPI and milestone reviews, strategy sessions', false, false, true, true],
  ['Startup podcast and media visibility', false, false, true, true],
  ['Market readiness assessment', false, false, true, true],
  ['On-request tech interns', false, false, true, true],
  ['Access to the IBA talent pool', false, false, true, true],
  ['Business set-up blueprint', false, false, true, true],
  ['Expert Board Advisor support (6 months)', false, false, true, true],
  ['Exposure to a mock investor committee', false, false, true, true],
  ['White paper publishing support', false, false, true, true],
  ['Blockchain grant advice and information', false, false, true, true],
  ['IBA-Circle Global Member', false, false, true, true],
  ['IBA-Block Connect', false, false, false, true],
  /* across Club, Premier and Gold (by request, 11-23); its details to
     follow. Not in the Access Class benefits as supplied, to be confirmed */
  ['IBA-Clarity SOLO', false, true, true, true],
  /* the Visionera Academy learning track (copy proposal v3.1, 12-04),
     from Premier Class up (by request, 12-31) */
  ['Learner seats on the IBA learning platform', false, false, '3', '10'],
  ['Startup Growth programmes (LMS)', false, false, true, true],
  ['Scale & Expansion programmes, workshops and cohorts', false, false, false, true],
  ['Executive programmes in person at the Dubai Web3 Experience Center', false, false, false, true],
  ['Tokenization learning track', false, false, 'Fundamentals', 'Launch Readiness & Stablecoin Structuring, plus Tokenomics & Investor Access'],
  ['Member pricing on corporate programmes, mentoring and coaching', false, true, true, true],
]
export const CLASSES = ['Access Class', 'Club Class', 'Premier Class', 'Gold Class']

const Mark = ({ v }) =>
  v === true ? (
    <span className="cpl__yes" aria-label="Included">✓</span>
  ) : v ? (
    <span className="cpl__note">{v}</span>
  ) : (
    <span className="cpl__no" aria-label="Not included">–</span>
  )

const Compare = () => (
  <details className="cpl__compare">
    <summary>Compare all Web360 Club benefits</summary>
    <div className="cpl__tableWrap">
      <table className="cpl__table">
        <thead>
          <tr>
            <th scope="col">Benefit</th>
            {CLASSES.map((n) => (
              <th scope="col" key={n}>
                {n}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {MATRIX.map(([label, ...tiers]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {tiers.map((v, i) => (
                <td key={CLASSES[i]}>
                  <Mark v={v} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </details>
)

/* #plans-web360, #plans-xchange: a link can open a pathway's tab (the
   Membership menu does); the old #plans-club and #plans-token links (the
   homepage band, the Web3 Corridor page) open the Web360 Club tiers */
const ALIAS = { club: 'web360', token: 'web360', web360: 'web360', xchange: 'xchange' }
const ANCHORS = ['web360', 'club', 'token', 'xchange']
const fromHash = () => {
  const m = typeof window !== 'undefined' && window.location.hash.match(/^#plans-(web360|club|token|xchange)$/)
  return m ? ALIAS[m[1]] : null
}

export default function CorridorPlans() {
  const [track, setTrack] = useState(() => fromHash() || 'web360')
  /* the tier pop-up (content review, 12-01): the tier opened, and the card
     it was opened from, for focus to return to */
  const [opened, setOpened] = useState(null)
  /* the cards opened with Show more, by name */
  const [expanded, setExpanded] = useState([])
  const toggle = (name) => setExpanded((x) => (x.includes(name) ? x.filter((n) => n !== name) : [...x, name]))
  const openTier = (p, from) => setOpened({ plan: p, from })
  /* a click anywhere on a card opens it, except on its own links and buttons */
  const onCard = (p) => (e) => {
    if (e.target.closest('a, button')) return
    openTier(p, e.currentTarget.querySelector('.mbr-tier__more'))
  }
  const current = TRACKS.find((t) => t.key === track)
  const plans = PLANS[track]

  useEffect(() => {
    const onHash = () => {
      const t = fromHash()
      if (t) setTrack(t)
    }
    window.addEventListener('hashchange', onHash)
    window.addEventListener('app:route', onHash)
    window.addEventListener('app:hash', onHash)
    return () => {
      window.removeEventListener('hashchange', onHash)
      window.removeEventListener('app:route', onHash)
      window.removeEventListener('app:hash', onHash)
    }
  }, [])

  return (
    <div className="cpl">
      {/* the pathway anchors the menu links to */}
      {ANCHORS.map((a) => (
        <span key={a} id={`plans-${a}`} className="cpl__anchor" aria-hidden="true" />
      ))}
      <div className="cpl__tabs" role="tablist" aria-label="Membership pathways">
        {TRACKS.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            id={`cpl-tab-${t.key}`}
            aria-selected={t.key === track}
            aria-controls="cpl-panel"
            className="cpl__tab"
            onClick={() => setTrack(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div id="cpl-panel" role="tabpanel" aria-labelledby={`cpl-tab-${track}`}>
        {current.title && <h3 className="cpl__title">{current.title}</h3>}
        <p className="cpl__intro">{current.intro}</p>

        <ul
          className={`cpl__plans${plans.length === 1 ? ' cpl__plans--single' : ''}${
            plans.some((p) => expanded.includes(p.name)) ? ' cpl__plans--open' : ''
          }`}
        >
          {plans.map((p, i) => {
            const isOpen = expanded.includes(p.name)
            return (
            <li className={`mbr-tier mbr-tier--${p.metal} mbr-tier--opens`} key={p.name} onClick={onCard(p)}>
              <div className="mbr-tier__top">
                {p.art === 'gold-bars' ? <GoldBars /> : <TierCard metal={p.metal} label={p.name} />}
              </div>
              <h3 className="mbr-tier__name">{p.name}</h3>
              {p.sub && <p className="cpl__sub">{p.sub}</p>}
              {p.tagline && <p className="cpl__tagline">{p.tagline}</p>}
              {p.audience && (
                <>
                  <p className="mbr-tier__label">Designed for</p>
                  <p className="mbr-tier__who">{p.audience}</p>
                </>
              )}
              {p.summary && <p className="mbr-tier__why">{p.summary}</p>}
              {p.includes && <p className="cpl__includes">{p.includes}</p>}
              {p.lead && isOpen && <p className="cpl__lead">{p.lead}</p>}
              {typeof p.benefits[0] === 'string' ? (
                <Bullets items={p.benefits} />
              ) : (
                <>
                  <ol className="pk-bullets cpl__benefits" id={`cpl-benefits-${i}`}>
                    {(isOpen ? p.benefits : p.benefits.slice(0, BRIEF)).map((b) => (
                      <li key={b.t}>
                        <strong>
                          {b.t}
                          {isOpen && ':'}
                        </strong>
                        {isOpen && ` ${b.d}`}
                      </li>
                    ))}
                  </ol>
                  <button
                    type="button"
                    className="cpl__toggle"
                    aria-expanded={isOpen}
                    aria-controls={`cpl-benefits-${i}`}
                    onClick={() => toggle(p.name)}
                  >
                    {isOpen ? 'Show less' : 'Show more'}
                    <span className="sr-only"> about {p.name}</span>
                    <span aria-hidden="true">{isOpen ? ' –' : ' +'}</span>
                  </button>
                </>
              )}
              <div className="mbr-tier__ctas">
                <a className="mbr-tier__cta" href="/connect" data-enquiry={ENQUIRY}>
                  Request Information
                </a>
                {/* the same pop-up as a click on the card, for keyboards */}
                <button type="button" className="mbr-tier__more" onClick={(e) => openTier(p, e.currentTarget)}>
                  {track === 'web360' ? 'View benefits & compare' : 'View benefits'} <span aria-hidden="true">→</span>
                </button>
              </div>
            </li>
            )
          })}
        </ul>

        {track === 'web360' && <Compare />}
        <TierModal
          plan={opened?.plan || null}
          plans={plans}
          matrix={track === 'web360' ? MATRIX : null}
          classes={CLASSES}
          from={opened?.from}
          onClose={() => setOpened(null)}
        />
      </div>
    </div>
  )
}

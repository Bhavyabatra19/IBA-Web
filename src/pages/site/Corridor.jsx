/**
 * Web3 Corridor, the corridor and its memberships, with the content of the
 * client's "IBA Web3 Corridor · Complete Membership" reference (11-04-2026)
 * set out in the site's own blocks. Running order (content review,
 * 11-06-2026): the hero; Corridor memberships, the three pathways as the
 * home page's What IBA Does cards; Web360 Club Premium Programs (the
 * Indo–UAE Startup Xchange and its Gold cohort), in brief and then each in
 * full; the five regions and the network map; the operating model;
 * TheBlock Experience (video); and the ask. (The Global Innovation
 * Corridor Forum / WTC 2026 band was taken off by request, 11-10-2026.)
 *
 * The hero keeps the heading and the turning globe (by request).
 * Tones alternate light and dark, each dark band on a gradient ground as on
 * the Expertise and Tokenization pages (by request: the page was flat):
 * dark hero, white, grey (the partners' dark glass panel), dark, white,
 * grey, dark, white, dark, white, and then the site's dark CTA band (brandbook.css, "Web3 Corridor grounds").
 */

import { PageHero, Section, Cards, Stats, Btn } from '../../components/Kit'
import CorridorNetwork from '../../components/CorridorNetwork'
import BlockFilm from '../../components/BlockFilm'
import PillarCards from '../../components/PillarCards'
import PartnerMembership from '../../components/PartnerMembership'
import CardRail from '../../components/CardRail'
import { initials } from '../../data/partners'

const ENQUIRY = 'Web3 Corridor'

/* the hero graphic: the globe from the client's Web 3 Global Corridor logo,
   cut out of its own ground and cropped above the wordmark, which sits in
   the heading instead (public/images/web3-global-corridor-globe.webp, cut
   from web3-global-corridor.jpg; styles .w3l) */
const HeroMap = () => (
  <div className="w3l">
    <img
      className="w3l__img"
      src="/images/web3-global-corridor-globe.webp"
      alt=""
      width="765"
      height="765"
      decoding="async"
      fetchpriority="high"
    />
  </div>
)

const FIGURES = [
  { value: '5', label: 'Connected geographic regions' },
  { value: '3', label: 'Distinct membership pathways' },
  /* the four Web360 Club classes and Gold Xchange */
  { value: '5', label: 'Membership tiers' },
]

const REGIONS = [
  { num: '01 / India', title: 'Technical engine', text: 'Building talent, innovation and startup capabilities.' },
  { num: '02 / UAE', title: 'Launchpad', text: 'Enabling capital access, regulatory clarity and cross-border expansion.' },
  { num: '03 / Europe', title: 'Standards', text: 'Strengthening compliance, governance and institutional market integration.' },
  { num: '04 / Americas', title: 'Infrastructure', text: 'Mobilizing institutional capital, advancing tokenization and driving adoption.' },
  { num: '05 / Africa', title: 'Utility', text: 'Driving mobile innovation, accessibility and real-world Web3 adoption.' },
]

const MODEL = [
  { title: 'Tokenization', text: 'Tokenized business solutions, RWA education, issuer visibility and tokenomics support.' },
  { title: 'Business setup', text: 'Entity structuring, KYC/KYB and regulatory framework navigation.' },
  { title: 'Advisory & mentoring', text: 'Expert guidance, investor readiness, founder support and GTM planning.' },
  { title: 'Global visibility', text: 'Events, media, podcasts, ecosystem directories and introductions.' },
  { title: 'Go-to-market', text: 'Market-entry strategy, channel access and cross-border scaling pathways.' },
  { title: 'Capital & community', text: 'Curated investor rooms, peer networks, collaboration and funding preparation.' },
]

const DIRECTIONS = [
  {
    tag: 'India → UAE',
    title: 'Enter Dubai and the wider Gulf',
    text: 'For India-based startups: a path from diagnosing readiness to choosing structure, setting up compliantly and landing customers.',
    list: ['Readiness', 'Structure', 'Setup & compliance', 'Customers'],
  },
  {
    tag: 'UAE → India',
    title: 'Build your presence in India',
    text: 'For UAE-based startups pursuing Indian distribution, teams and customers, with market thesis, entity and tax planning, local network development and pilots.',
    list: ['Market thesis', 'Entity & tax', 'Local network', 'Pilot & scale'],
  },
]

/* each with a line icon (24 grid), for the coloured tiles (12-01) */
const XCHANGE = [
  { title: 'Corridor concierge', text: 'A named cross-border point of contact for eligible higher-tier members.', icon: <><circle cx="12" cy="8" r="3.5" /><path d="M5 20c0-3.9 3.1-7 7-7s7 3.1 7 7" /><path d="M16.5 4.5l1.5-1.5M19 7h2" /></> },
  { title: 'Soft-landing desk', text: 'On-ground launch coordination, market navigation and partner access.', icon: <><path d="M3 18h18M5 18l2-6h10l2 6" /><path d="M9 12V8a3 3 0 0 1 6 0v4" /></> },
  { title: 'Founder rooms', text: 'Closed-door peer problem-solving and curated business introductions.', icon: <><path d="M4 20V6l8-3 8 3v14" /><path d="M9 20v-5h6v5M9 9h.01M15 9h.01" /></> },
  { title: 'Regulatory radar', text: 'Plain-language briefings on regulatory changes affecting cross-border plans.', icon: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /><path d="M12 12l5-5" /></> },
  { title: 'Buyer pathways', text: 'Introductions to enterprise buyers, channels and market participants.', icon: <><path d="M4 17 9 12l4 4 7-8" /><path d="M15 8h5v5" /></> },
  { title: 'Two-market perks', text: 'Partner offers and founder community connections across India and the UAE.', icon: <><rect x="4" y="9" width="16" height="11" rx="1.5" /><path d="M12 9v11M4 13h16M12 9c-1.5-3.5-5.5-4-5.5-1.5S10 9 12 9Zm0 0c1.5-3.5 5.5-4 5.5-1.5S14 9 12 9Z" /></> },
]

const SPRINT = [
  { n: 'Weeks 01–03', weeks: 3, name: 'Validate', body: 'Test the cross-border market thesis and readiness to enter the destination market.' },
  { n: 'Weeks 04–08', weeks: 5, name: 'Build', body: 'Develop the market-entry structure, local support and launch foundations.' },
  { n: 'Weeks 09–12', weeks: 4, name: 'Launch', body: 'Execute the market-facing sprint with demo day and soft-landing support.' },
]

/* The Block, Dubai: the partnership films (public/videos, compressed from
   the client's originals to 720px wide). Add the second film here when it
   arrives: { src, poster, label }. */
const BLOCK_VIDEOS = [
  {
    src: '/videos/iba-the-block-1.mp4',
    poster: '/images/iba-the-block-1-poster.jpg',
    label: 'IBA at The Block, Dubai',
  },
]

/* Corridor memberships: the pathways (Tokenization & Institutions folded
   into the Web360 Club classes, 11-14-2026), as the home page's What IBA
   Does cards (content review, 11-06-2026) */
const PATHWAYS = [
  {
    key: 'founder',
    tag: 'Web360 Club',
    title: 'Access, Club, Premier & Gold Class',
    body: 'Four Web3 Corridor memberships, from first access to a Dubai presence: funding readiness, advisory and visibility along the way.',
    cta: 'See the tiers',
    href: '/membership#plans-web360',
    img: '/images/corridor-founder.jpg',
  },
  /* links to the Expertise page's Global Market Expansion section */
  {
    key: 'expand',
    tag: 'Cross-border growth',
    title: 'Global Market Expansion',
    body: 'Market-entry strategy, business setup, partner access and go-to-market support for scaling into new markets across the corridor.',
    href: '/expertise#global-market-expansion',
    img: '/images/corridor-expansion.jpg',
  },
]

/* Web360 Club Premium Programs: a section of their own (content review) */
const PREMIUM = [
  {
    key: 'exchange',
    tag: 'Premium · India ↔ UAE',
    title: 'Indo–UAE Startup Xchange',
    body: 'A year-round membership for startups moving between India and the UAE: setup, compliance, market access, capital, talent and founder community.',
    cta: 'Explore the Xchange',
    href: '#xchange',
    img: '/images/card-partnership.jpg',
  },
  {
    key: 'medal',
    tag: 'Premium · 12 weeks',
    title: 'The Gold Xchange Cohort',
    body: 'A structured 12-week launch sprint for Gold members, from the decision to enter the other market to its first real signal, closing with a demo day.',
    cta: 'See the sprint',
    href: '#xchange-cohort',
    img: '/images/corridor-gold.jpg',
  },
]

/* Corridor partners: the third section (content review, 11-10), now a
   carousel (11-14): a short note on each and an Explore membership pop-up
   (components/PartnerMembership). Logos from public/logos. TheCircle's mark is
   cut from the supplied white wordmark (thecircle-wordmark-white.png) and
   set in IBA Black, so it reads on the white logo tile.
   No links to the partners' own websites (by request, 12-01). */
const CORRIDOR_PARTNERS = [
  {
    key: 'theblock',
    name: 'TheBlock',
    logo: '/logos/eco/theblock-ae.png',
    /* the pop-up (components/PartnerMembership). The partner's own tiers
       go in `tiers`
       ([{ name, sub?, offerings: [text | { t, d }] }], word for word), and
       `ibaTiers` names every one that is part of IBA membership, which the
       pop-up leaves out. To add when supplied. */
    /* its own packages, from TheBlock's Membership Packages brochure
       (supplied 12-01): Connect, Access and Build. Connect is part of IBA
       membership (IBA-Block Connect), so it is left out; no prices. */
    ibaTiers: ['Connect'],
    tiersIntro: 'Membership Packages · The Capital of Virtual Assets',
    tiers: [
      {
        name: 'Connect',
        offerings: [],
      },
      {
        name: 'Access',
        offerings: [
          { t: 'Space access passes', v: '3' },
          { t: 'Guest passes', v: '1' },
          { t: 'Consultations (market, regulatory, technical)', v: '2h each' },
          { t: 'Dedicated account manager', v: true },
          { t: 'Web platform profile', v: true },
          { t: 'Product/service showcase', v: true },
          { t: 'Logo on the logo wall', v: true },
          { t: 'Event access', v: 'Standard + VIP' },
          { t: 'Workshops (seats)', v: '3' },
          { t: 'Private/co-hosted events', v: '1 co-hosted' },
          { t: 'Speaker opportunities', v: 'Events & conferences' },
          { t: 'AMAs on X', v: '1' },
          { t: 'Podcast features', v: '2' },
          { t: 'Podcast studio time', v: '6h' },
          { t: 'Announcement posts', v: true },
          { t: 'Social media features', v: '2' },
          { t: 'Newspaper features', v: 'Premium (2 editions)' },
        ],
      },
      {
        name: 'Build',
        offerings: [
          { t: 'Space access passes', v: '6' },
          { t: 'Guest passes', v: '3' },
          { t: 'Consultations (market, regulatory, technical)', v: '4h each' },
          { t: 'Dedicated account manager', v: true },
          { t: 'Web platform profile', v: true },
          { t: 'Product/service showcase', v: true },
          { t: 'Logo on the logo wall', v: true },
          { t: 'Event access', v: 'Standard + VIP' },
          { t: 'Workshops (seats)', v: 'Unlimited' },
          { t: 'Private/co-hosted events', v: '1 private + 1 co-hosted' },
          { t: 'Speaker opportunities', v: 'Priority access to all' },
          { t: 'AMAs on X', v: '2' },
          { t: 'Podcast features', v: '4' },
          { t: 'Podcast studio time', v: '12h' },
          { t: 'Announcement posts', v: true },
          { t: 'Social media features', v: '4' },
          { t: 'Newspaper features', v: 'Full-page (4 editions)' },
        ],
      },
    ],
    tag: 'Dubai · UAE Experience Centre',
    text: 'Dubai’s home for virtual-asset companies at the World Trade Centre: workspace, community and a launchpad into the UAE for corridor members.',
  },
  {
    key: 'thecircle',
    name: 'TheCircle',
    logo: '/logos/partners/thecircle.png',
    /* its own levels, from The IBA Circle · Startup Venture Ecosystem 2026
       brochure (supplied 12-02), word for word; no prices (as across the
       site). Level 1, Global Member, is part of IBA membership, so it is
       left out; Levels 2 to 4 are listed. */
    ibaTiers: ['Global Member'],
    tiersIntro: 'Start where you are. Upgrade as you grow.',
    tiers: [
      {
        name: 'Global Member',
        offerings: [],
      },
      {
        name: 'Startup Member',
        sub: 'Level 2',
        lead: 'Strategic guidance to prepare for growth, fundraising, and market expansion without joining a formal accelerator. The most relevant pre-accelerator offer.',
        offerings: [
          { t: 'Strategic Advisory', d: 'Helping founders make better decisions before they become expensive mistakes.' },
          { t: 'Investor Readiness', d: 'Professional fundraising preparation and commercial strategy.' },
          { t: 'Revenue Growth', d: 'Strategic go-to-market and marketing advisory.' },
          { t: 'Strategic Introductions', d: 'Curated introductions to relevant investors and partners, where appropriate.' },
          { t: 'Tangible Benefits', d: 'Includes 2 complimentary IBA Circle events, 1 featured episode on The IBA Circle Podcast, and up to 12 hours/month of mentorship.' },
          { t: 'Outcome:', d: 'Investor-ready & clear GTM strategy.' },
        ],
      },
      {
        name: 'Seed Accelerator',
        sub: 'Level 3 · 3 months',
        lead: 'The structured execution program for high-potential Seed companies preparing to raise capital and accelerate growth.',
        offerings: [
          { t: 'Structured Execution', d: 'Weekly strategy sessions, KPI reviews, and a clear growth roadmap.' },
          { t: 'Investor Readiness', d: 'Comprehensive pitch deck, financial model, and data room review.' },
          { t: 'Strategic Introductions', d: 'Curated introductions to investors, family offices, and mentors.' },
          { t: 'Outcome:', d: 'Ready to raise capital.' },
        ],
      },
      {
        name: 'Series A Accelerator',
        sub: 'Level 4 · 4 months',
        lead: 'The institutional-capital and expansion program for startups preparing to scale, raise institutional capital and accelerate market expansion.',
        offerings: [
          { t: 'Institutional Fundraising', d: 'Dedicated fundraising strategy and curated introductions to institutional investors and VCs.' },
          { t: 'Executive Positioning', d: 'Premium visibility and leadership branding within the ecosystem.' },
          { t: 'International Expansion', d: 'Structured strategy for global growth, corporate introductions and new market entry.' },
          { t: 'Outcome:', d: 'Institutional fundraising & global expansion.' },
        ],
      },
    ],
    /* VC and capital introducers (content review, 11-27), not UAE market
       entry; hosts its Capital Sessions at TheBlock, Dubai */
    tag: 'Capital & investor access',
    text: 'VC and capital introducers at TheBlock, Dubai, connecting founders with venture investors through curated introductions and Capital Sessions on investor readiness.',
  },
  {
    key: 'taf',
    name: 'Tokenized Asset Foundation',
    logo: '/logos/partners/token-asset-foundation.jpg',
    /* its own tiers, from the Foundation's Membership Guide (supplied 12-01,
       "as listed at stofdn.com/membership · September 2026"), word for word;
       no prices (the site shows none). None is part of IBA membership, so
       all six are listed. */
    tiersIntro:
      'Choose your place in the tokenized asset economy. Membership connects you to the people, knowledge, visibility and opportunities shaping compliant digital markets.',
    tiers: [
      {
        group: 'For issuers, founders & professionals',
        name: 'Core',
        sub: 'Essential access',
        lead: 'Start with credibility, learning and a visible ecosystem presence.',
        offerings: [
          'Member Portal, webinars, events & RWA Forum',
          'Official member badge',
          '1 Standard vendor listing',
          '1 issuer profile + 1 offering',
          '5-day Buy Side trial + member pricing',
        ],
      },
      {
        group: 'For issuers, founders & professionals',
        name: 'Growth',
        sub: 'Most popular',
        lead: 'Turn participation into market visibility and business development.',
        offerings: [
          'Everything in CORE',
          'Up to 5 Enhanced vendor listings',
          'Enhanced issuer profile + unlimited offerings',
          'Branded content & social amplification',
          'Priority programming + annual advisory session',
        ],
      },
      {
        group: 'For issuers, founders & professionals',
        name: 'Founding',
        sub: 'Highest visibility',
        lead: 'Lead from the front with premium recognition and preferred positioning.',
        offerings: [
          'Everything in GROWTH',
          'Annual Founding Member designation',
          'Global launch press release',
          'Featured profile + preferred placement',
          'Advertising, introductions & priority visibility',
        ],
      },
      {
        group: 'For companies & institutions',
        name: 'Corporate Core',
        sub: 'Organizational access',
        lead: 'Give your team an official presence across the Foundation ecosystem.',
        offerings: [
          'Platform and Member Portal access',
          'Official Corporate Member badge',
          'Up to 3 Standard vendor listings',
          'Corporate profile + multi-seat access',
          'Standards initiatives & working groups',
        ],
      },
      {
        group: 'For companies & institutions',
        name: 'Corporate Growth',
        sub: 'Most popular',
        lead: 'Build awareness, authority and demand across your organization.',
        offerings: [
          'Everything in Corporate CORE',
          'Up to 5 Enhanced vendor listings',
          'Enhanced corporate profile',
          'Branded content & social amplification',
          'Priority programming + annual advisory session',
        ],
      },
      {
        group: 'For companies & institutions',
        name: 'Corporate Founding',
        sub: 'Premier corporate',
        lead: 'Secure the Foundation’s highest level of corporate recognition.',
        offerings: [
          'Everything in Corporate GROWTH',
          'Annual Corporate Founding designation',
          'Global launch press release',
          'Featured profile + preferred positioning',
          'Advertising, introductions & institutional visibility',
        ],
      },
    ],
    tag: 'Tokenization standards',
    text: 'Advancing tokenized assets and institutional adoption; IBA’s founder serves as its Chief Strategy Advisor.',
  },
  /* added 11-27, in the client's words; the W3RC mark, supplied 11-27 */
  {
    key: 'clarity',
    name: 'Clarity',
    logo: '/logos/partners/clarity.png',
    wide: true,
    tag: 'Regulatory readiness & compliance',
    text: 'The featured regulatory readiness and compliance partner in IBA’s Web3 Corridor premium partner ecosystem.',
    /* its own tiers, as supplied (12-02): EXPLORE and CORE. SOLO is part of
       IBA membership (IBA-Clarity SOLO), so it is not listed here. Each
       description's first sentence is the tier's line, the rest its ticks */
    ibaTiers: ['SOLO'],
    tiers: [
      {
        name: 'EXPLORE',
        lead: 'Ongoing access to CLARITY as questions and circumstances evolve.',
        offerings: [
          'Unlimited guided intakes',
          'Memo-grade issue maps across twelve regulatory domains, with PDF and Word exports',
          'Every future module released to EXPLORE',
        ],
      },
      {
        name: 'CORE',
        lead: 'Institutional regulatory intelligence for business and compliance teams.',
        offerings: [
          'Everything in EXPLORE',
          'A monthly Clarity-to-Strategy Intelligence briefing built on verified primary sources',
          'A members-only monthly Strategic Report-Out on what those developments mean for the business',
        ],
      },
    ],
  },
  /* added 12-18: the Academy's three programme levels, in brief, from the
     IBA × Visionera Academy copy proposal (v3). All three come with
     Web360 Club classes (Club, Premier and Gold; not Access Class), so they are listed WITHOUT prices (by request) and
     have no `ibaTiers`: here the bundled levels are the point. The à la
     carte tabs are from the client's content workbook (IBA Proposal,
     Content F 2, "Visionera Academy"), titles only and no prices. */
  {
    key: 'visionera',
    name: 'Visionera Academy',
    logo: '/logos/partners/visionera.png',
    tag: 'Learning & capability',
    text: 'The learning partner behind the Web360 Club, Premier and Gold classes, with programmes from startup growth to executive level for founders and their teams.',
    labels: { go: 'Explore programmes', title: 'Visionera Academy programmes', tiers: 'Programmes', enquire: 'Enquire about programmes', topic: 'Web3 Corridor' },
    tiersIntro: 'Three levels, each included with a Web360 Club class, plus à la carte trainings and coaching you can add separately.',
    tiers: [
      {
        group: 'Included with membership',
        name: 'Startup Growth',
        sub: 'Level 1 · Club Class',
        lead: 'The essentials for founders, on the IBA learning platform.',
        offerings: [
          'Sales essentials, entrepreneurship and AI',
          'Tokenization and blockchain fundamentals for founders',
          'Access for up to 3 team members',
        ],
      },
      {
        group: 'Included with membership',
        name: 'Scale & Expansion',
        sub: 'Level 2 · Premier Class',
        lead: 'Programmes, workshops and cohorts for teams entering new markets.',
        offerings: [
          'Market entry readiness and market expansion',
          'AI for leaders',
          'Tokenomics and investor access',
          'Access for up to 5 team members',
        ],
      },
      {
        group: 'Included with membership',
        name: 'Executive & Institutional',
        sub: 'Level 3 · Gold Class',
        lead: 'Executive learning for leadership teams, with an in-person option in Dubai.',
        offerings: [
          'Growth strategy and leadership across borders',
          'Tokenization launch readiness and stablecoin structuring',
          'Optional in-person programmes at the Dubai Web3 Experience Center',
          'Access for up to 10 team members',
        ],
      },
      {
        group: 'À la carte',
        name: 'Half-day',
        sub: 'Online or live',
        lead: 'Leadership, communication and presence.',
        offerings: [
          'Magnet: Charisma & Presence',
          'Assertive Communication',
          'Leadership Communication',
          'Communication in Multicultural Teams',
          'Team Dynamics',
          'Change Leadership',
          'Executive Image Programme',
          'The Human Side of AI',
          'Cross-Border Expansion Executive Session',
        ],
      },
      {
        group: 'À la carte',
        name: '1-day',
        sub: 'Online or live',
        lead: 'Sales performance, team leadership and change.',
        offerings: [
          'Targeting, Inbound & Outbound Qualification',
          'AI for Sales Teams',
          'Pipeline Truth',
          'The Last 10%',
          'Selling Across Cultures',
          'First-Time Manager',
          'Leading Change & The Human Advantage in the AI Era',
          'Solving the Right Problem & From Idea to Action',
        ],
      },
      {
        group: 'À la carte',
        name: '2-day',
        sub: 'Online or live',
        lead: 'Deeper programmes for sales, customer and relocating teams.',
        offerings: [
          'Presence in the Deal',
          'From Seller to Sales Leader',
          'Customer Success & Retention',
          'Working & Living in a Different Country',
        ],
      },
      {
        group: 'À la carte',
        name: 'Customised',
        sub: 'Online or live',
        lead: 'Built around your company’s needs, starting with a discovery session.',
        offerings: [
          'The Deal Room',
          'Market Entry, incl. Channel & Partnership',
          'Customer Success Transformation',
          'From Idea to First Revenue',
          'Selling to Machines',
          'Scale-Up: Sales Culture & First Leadership Team',
          'Growth Capital Readiness',
          'AI Transformation (Sales, HR, Procurement)',
          'Automation & New Workflows',
          'Data-Driven Decisions',
          'Leadership Team Effectiveness',
        ],
      },
      {
        group: 'À la carte',
        name: 'Mentoring & coaching',
        offerings: ['Student mentoring', 'Business coaching', 'Expert coaching'],
      },
    ],
  },
  /* added 12-18: its three packages, in brief, from the same workbook
     ("Monix"); no prices (as across the site) */
  {
    key: 'monix',
    name: 'Monix Consultancy',
    logo: '/logos/partners/monix.png',
    wide: true,
    tag: 'Growth consultancy',
    text: 'Growth consultancy for companies ready to scale: a clear diagnosis of what is holding growth back, then hands-on sprints to fix it.',
    labels: { go: 'Explore packages', title: 'Monix Consultancy packages', tiers: 'Packages', enquire: 'Enquire about packages', topic: 'Web3 Corridor', compare: false },
    tiersIntro: 'Start with the assessment, then choose the sprint that fits.',
    tiers: [
      {
        name: 'Growth Index Assessment',
        lead: 'A structured diagnostic of growth readiness across 11 dimensions, from a management interview and a review of your materials.',
        offerings: [
          'Growth Index score and growth phase',
          'Comparison with companies at the same stage',
          'Strengths and top three growth blockers',
          'A roadmap with prioritised next steps, presented in a live debrief',
        ],
      },
      {
        name: 'Focus Sprint',
        lead: 'Hands-on execution in one improvement area from the assessment, such as marketing, lead generation or value statements.',
        offerings: [
          'Finished, ready-to-use work for the chosen area',
          'A short review of results and next steps',
        ],
      },
      {
        name: 'Growth Sprint',
        lead: 'Hands-on execution in three improvement areas, including lead generation, to move from plans to a first test in the market.',
        offerings: [
          'Finished work for all three areas',
          'A lead generation campaign run with your company',
          'A results review with a 90-day plan',
        ],
      },
    ],
  },
]

const Arrow = () => <span aria-hidden="true">→</span>

/* The Gold Xchange cohort's colourway (content review, 12-01): 'a' black,
   red and gold; 'b' gold, white, red and black. brandbook.css,
   .w3p[data-gxc] */
const GXC = 'a'

export default function Corridor() {
  return (
    <div className="w3p" data-gxc={GXC}>
      <PageHero
        id="corridor"
        aside={<HeroMap />}
        eyebrow="India Blockchain Alliance · Web360 Club"
        title={
          <>
            Bridging
            <br />
            Global Regions:
            <br />
            {/* the initiative's name in plain Questrial: no stroke, open tracking */}
            <span className="w3p-hero__name">Web3 Global Corridor</span>
          </>
        }
        lede={[
          'One connected ecosystem. Multiple pathways to capital, tokenization, partnerships and cross-border growth.',
          'Explore founder and investor programmes, tokenization and institutional memberships, global market expansion and the Web360 Club premium programmes, and choose the level of access that fits your next move.',
        ]}
        actions={
          <>
            <Btn href="/membership">
              Explore Membership <Arrow />
            </Btn>
            <Btn href="#about" variant="ghost">
              Discover the Corridor
            </Btn>
          </>
        }
        still={
          <div className="about-stats">
            <Stats still items={FIGURES} />
          </div>
        }
      />

      {/* Corridor memberships, straight under the hero (content review,
          11-06): the three pathways as the home page's What IBA Does cards.
          The plans themselves are on the Membership page. */}
      <Section
        id="memberships"
        eyebrow="Corridor memberships"
        title="Two pathways into the corridor."
        lede="Choose the route that fits your next move: Web360 Club membership, from Access Class to Gold Class, or Global Market Expansion."
      >
        <div className="wd wd--duo wd--art wd--pillars">
          <PillarCards cards={PATHWAYS} />
        </div>
        <div className="pk-actions" data-rise>
          <Btn href="/membership">
            Explore Membership <Arrow />
          </Btn>
        </div>
      </Section>

      {/* The Gold Xchange cohort, under Corridor memberships (content
          review, 12-01; moved one down 12-02): a premium band on a slowly moving gold ground, the facts
          as gold badges and the sprint as a 12-week timeline, each phase as
          wide as its weeks */}
      <Section
        id="xchange-cohort"
        tone="dark"
        eyebrow="Premium Program · The Gold Xchange Cohort"
        title={
          <>
            A 12-week route from decision to <span className="gxc-hl">market signal.</span>
          </>
        }
        lede="Gold members of the Indo–UAE Startup Xchange enter a structured 12-week launch sprint: a guided route from the decision to enter the other market to the first real signal from it, with corridor support at every stage."
      >
        {/* 3D depth (12-01): shaded spheres drifting behind the content */}
        <span className="gxc-orbs" aria-hidden="true">
          <i className="gxc-orb gxc-orb--1" />
          <i className="gxc-orb gxc-orb--2" />
          <i className="gxc-orb gxc-orb--3" />
        </span>
        <ol className="gxc-sprint" data-rise aria-label="The 12-week launch sprint">
          {SPRINT.map((s, i) => (
            <li className="gxc-phase" key={s.name} style={{ gridColumn: `span ${s.weeks}` }}>
              <span className="gxc-phase__track" aria-hidden="true">
                <span className="gxc-phase__dot" />
              </span>
              <span className="gxc-phase__weeks">{s.n}</span>
              <span className="gxc-phase__num" aria-hidden="true">
                0{i + 1}
              </span>
              <h3 className="gxc-phase__name">{s.name}</h3>
              <p className="gxc-phase__body">{s.body}</p>
            </li>
          ))}
        </ol>
        {/* the twelve weeks, under the phases they belong to */}
        <ol className="gxc-weeks" aria-hidden="true">
          {Array.from({ length: 12 }, (_, w) => (
            <li key={w} className={w === 2 || w === 7 ? 'is-end' : undefined}>
              W{w + 1}
            </li>
          ))}
        </ol>

        {/* the facts and the asks on one row (12-01: a smaller box); the
            closing sentence said the same as the badges and is folded in */}
        <div className="gxc-bar" data-rise>
          <ul className="gxc-facts">
            <li>
              <b>2</b> cohorts a year
            </li>
            <li>
              <b>20–25</b> startups each
            </li>
            <li>Demo day &amp; soft-landing support</li>
          </ul>
          <div className="pk-actions">
            <Btn enquiry={ENQUIRY}>
              Apply for the Gold cohort <Arrow />
            </Btn>
            <Btn href="#xchange" variant="ghost">
              About the Xchange
            </Btn>
          </div>
        </div>
      </Section>

      {/* Corridor partners, the third section (content review, 11-10): a
          dark glass panel in a white section, as the Membership tiers */}
      <Section
        id="corridor-partners"
        tone="card"
        eyebrow="Corridor partners"
        title="Building the corridor together."
        lede="The organisations working with IBA to connect markets, capital and infrastructure across the Web3 Corridor."
      >
        <div className="cpn-partners" data-rise>
          <CardRail label="Corridor partners" autoplay={5000}>
            {CORRIDOR_PARTNERS.map((p) => (
              <li className="cpn-partner" key={p.name}>
                <span className={`cpn-partner__logo${p.wide ? ' cpn-partner__logo--wide' : ''}`}>
                  {p.logo ? (
                    <img src={p.logo} alt={`${p.name} logo`} loading="lazy" decoding="async" />
                  ) : (
                    <span className="cpn-partner__mono" aria-hidden="true">
                      {initials(p.name.replace(/^The(?=[A-Z])/, 'The '))}
                    </span>
                  )}
                </span>
                <span className="cpn-partner__tag">{p.tag}</span>
                <h3 className="cpn-partner__name">{p.name}</h3>
                <p className="cpn-partner__text">{p.text}</p>
                {/* opens the partner's membership pop-up (content review, 11-30) */}
                <PartnerMembership partner={p} />
              </li>
            ))}
          </CardRail>
        </div>
      </Section>

      {/* Web360 Club Premium Programs, a section of their own (content
          review): the two programmes in brief, then each in full below */}
      <Section
        id="premium-programs"
        tone="dark"
        eyebrow="Web360 Club · Premium Programs"
        title="Web360 Club Premium Programs"
        lede="Two special programmes for founders ready to build across the India–UAE corridor: a year-round Xchange membership and its 12-week Gold cohort."
      >
        <div className="wd wd--duo wd--art wd--pillars wd--premium">
          <PillarCards cards={PREMIUM} />
        </div>
      </Section>

      <Section
        id="xchange"
        eyebrow="Premium Program · Indo–UAE Startup Xchange"
        title="Build in one market. Belong in both."
        lede="A distinct, year-round membership for startups moving between India and the UAE, combining setup, compliance, market access, capital, talent and founder community."
      >
        {/* coloured (content review, 12-01): the two directions as red and
            black cards with an exchange badge between them, the six
            benefits on red icon tiles, and who can apply as a callout */}
        <div className="xcx-dirs" data-rise>
          {DIRECTIONS.map((d, i) => (
            <article className={`xcx-dir xcx-dir--${i ? 'b' : 'a'}`} key={d.tag}>
              <span className="xcx-dir__tag">{d.tag}</span>
              <h3 className="xcx-dir__title">{d.title}</h3>
              <p className="xcx-dir__text">{d.text}</p>
              <ol className="xcx-dir__steps">
                {d.list.map((x, n) => (
                  <li key={x}>
                    <span aria-hidden="true">{n + 1}</span>
                    {x}
                  </li>
                ))}
              </ol>
            </article>
          ))}
          <span className="xcx-swap" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4" />
            </svg>
          </span>
        </div>

        <ul className="xcx-perks" data-rise>
          {XCHANGE.map((c) => (
            <li className="xcx-perk" key={c.title}>
              <span className="xcx-perk__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">{c.icon}</svg>
              </span>
              <h3 className="xcx-perk__title">{c.title}</h3>
              <p className="xcx-perk__text">{c.text}</p>
            </li>
          ))}
        </ul>

        <div className="xcx-apply" data-rise>
          <h3>Who can apply</h3>
          <p>
            Founder-led; incorporated or incorporation-ready; a scalable product or service; and a clear cross-border
            objective. The programme runs two cohorts a year of 20–25 startups each, with sponsor scholarship
            opportunities.
          </p>
        </div>
      </Section>

      <Section
        id="about"
        tone="dark"
        eyebrow="The Web3 Corridor"
        title="Where global opportunity becomes an actionable pathway."
        lede="The IBA Web3 Corridor connects India, the UAE, Europe, the Americas and Africa. Its model combines technology transfer, capital access, regulatory navigation, entrepreneurial development and partner networks."
      >
        {/* the network map, live: pulsing pins and light along the routes */}
        <CorridorNetwork />
        <Cards items={REGIONS} cols={5} />
      </Section>

      <Section
        id="operating-model"
        eyebrow="The operating model"
        title="Support beyond a membership badge."
        lede="Across the programmes, IBA positions membership as a progression of capability, visibility and cross-border access."
      >
        <Cards items={MODEL} cols={3} />
      </Section>

      <Section
        id="the-block"
        tone="dark"
        eyebrow="Partnership · Dubai"
        title="TheBlock Experience"
        lede="IBA at The Block, Dubai: a workspace and community for virtual-asset companies, giving corridor members a real-time experience of the Dubai ecosystem and a launchpad into the UAE."
      >
        {/* full width, each film in turn; muted autoplay while in view */}
        <div className="w3p-films">
          {BLOCK_VIDEOS.map((v) => (
            <BlockFilm key={v.src} {...v} />
          ))}
        </div>
      </Section>

      <Section
        id="contact"
        center
        eyebrow="Next step"
        title="Your next market starts with the right corridor."
        lede="Explore your membership fit across Web360 founder programmes, tokenization plans, global market expansion or the Web360 Club premium programmes, and tell us your preferred track, tier and target markets."
      >
        <div className="pk-actions" data-rise>
          <Btn enquiry={ENQUIRY}>
            Enquire About Membership <Arrow />
          </Btn>
          <Btn href="/membership#plans" variant="ghost">
            Review All Plans
          </Btn>
        </div>
      </Section>
    </div>
  )
}

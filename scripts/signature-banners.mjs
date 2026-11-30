/**
 * signature-banners.mjs
 * ------------------------------------------------------------------
 * Renders the IBA email-signature banners into public/signatures/.
 *
 *   node scripts/signature-banners.mjs
 *
 * Each banner is laid out at 600x150 CSS px (the usual signature width) and
 * captured at 2x, so it stays sharp on retina screens when the <img> in the
 * signature is given width="600".
 *
 * The look is the site's 3D red-glow artwork (globes, coins, the red wave
 * field) composited behind chrome-and-red bevelled lettering. Everything is
 * built from images already in public/images, so the banners match the site.
 */
import { createRequire } from 'node:module'
import { readFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

// playwright is not a project dependency; resolve the globally installed one
const { chromium } = createRequire(import.meta.url)('playwright')

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const out = path.join(root, 'public/signatures')
mkdirSync(out, { recursive: true })

const MIME = { png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp' }
const img = (f) =>
  `data:${MIME[f.split('.').pop()]};base64,${readFileSync(path.join(root, 'public', f)).toString('base64')}`

const A = {
  logo: img('iba-logo-dark.png'),
  waves: img('images/mission-bg.jpg'),
  corridorGlobe: img('images/corridor-hero.jpg'),
  indiaGlobe: img('images/india-entry-globe.webp'),
  netGlobe: img('images/web3-global-corridor-globe.webp'),
  map: img('images/corridor-hero-map.jpg'),
  coins: [1, 2, 3, 4, 5].map((n) => img(`images/hero-rwa-coins/coin-${n}.png`)),
}

const URL_TEXT = 'indiablockchainalliance.org'

/* ---- shared styling: the stage, the chrome type, the floor glow ---- */
const BASE_CSS = `
  *{margin:0;padding:0;box-sizing:border-box}
  body{width:600px;height:150px;background:#000;overflow:hidden}
  .s{position:relative;width:600px;height:150px;overflow:hidden;background:#070000;isolation:isolate}
  .abs{position:absolute}
  .waves{inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 70%;opacity:.95}
  .vig{inset:0;background:
      radial-gradient(120% 90% at 50% 40%, transparent 40%, rgba(0,0,0,.65) 100%),
      linear-gradient(180deg, rgba(0,0,0,.35), transparent 30%, transparent 70%, rgba(0,0,0,.55))}
  .screen{mix-blend-mode:screen}
  .frame{inset:0;box-shadow:inset 0 0 0 1px rgba(255,255,255,.14), inset 0 1px 0 rgba(255,255,255,.25)}

  /* the reflective floor line the artwork sits on */
  .floor{left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,#ff2a33 18%,#fff 50%,#ff2a33 82%,transparent);
         box-shadow:0 0 6px #ff1e27, 0 0 18px rgba(255,30,39,.8);opacity:.9}
  .flare{width:90px;height:90px;border-radius:50%;
         background:radial-gradient(circle, rgba(255,255,255,.95) 0, rgba(255,90,90,.55) 12%, rgba(255,20,30,.18) 35%, transparent 65%)}

  /* lettering */
  .t{font-family:Montserrat,Arial Black,sans-serif;font-weight:900;line-height:.92;letter-spacing:.01em;white-space:nowrap}
  .chrome{background:linear-gradient(180deg,#ffffff 0%,#f4f4f4 38%,#9c9c9c 50%,#5b5b5b 54%,#d9d9d9 78%,#ffffff 100%);
          -webkit-background-clip:text;background-clip:text;color:transparent;
          filter:drop-shadow(0 1px 0 #6b6b6b) drop-shadow(0 1px 0 #3a3a3a) drop-shadow(0 2px 2px rgba(0,0,0,.9)) drop-shadow(0 0 6px rgba(255,40,40,.45))}
  .ruby{background:linear-gradient(180deg,#ff8a8a 0%,#ff2b33 34%,#c00810 50%,#6d0005 55%,#d71920 80%,#ff5a60 100%);
        -webkit-background-clip:text;background-clip:text;color:transparent;
        filter:drop-shadow(0 -.6px 0 rgba(255,235,235,.95)) drop-shadow(.5px 0 0 rgba(255,220,220,.6)) drop-shadow(-.5px 0 0 rgba(255,220,220,.6)) drop-shadow(0 1px 0 #7a0006) drop-shadow(0 1px 0 #4a0003) drop-shadow(0 2px 0 #2a0002) drop-shadow(0 3px 3px rgba(0,0,0,.9)) drop-shadow(0 0 10px rgba(255,30,39,.75))}
  .k{font-family:Questrial,Arial,sans-serif;text-transform:uppercase;letter-spacing:.24em;font-size:8.5px;color:#fff;
     text-shadow:0 0 6px rgba(255,40,48,.9)}
  .u{font-family:Questrial,Arial,sans-serif;font-size:10px;letter-spacing:.06em;color:#fff;text-shadow:0 1px 2px #000, 0 0 8px rgba(255,30,39,.7)}
  .bar{height:2px;background:linear-gradient(90deg,#ff2a33,#ff2a33 70%,transparent);box-shadow:0 0 8px #ff1e27}

  /* the IBA lockup, lifted off the background with a glow and a plinth */
  .logo{filter:drop-shadow(0 4px 6px rgba(0,0,0,.9)) drop-shadow(0 0 10px rgba(255,30,39,.35))}
`

const stage = (inner) => `<!doctype html><html><head>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@900&family=Questrial&display=block" rel="stylesheet">
<style>${BASE_CSS}</style></head><body><div class="s">
  <img class="abs waves" src="${A.waves}">
  ${inner}
  <div class="abs vig"></div>
  <div class="abs frame"></div>
</div></body></html>`

/* ---- the three banners ---- */
const banners = [
  {
    // after the reference: globe left, chrome GLOBAL / ruby WEB3 / chrome CORRIDOR
    name: 'iba-signature-corridor',
    html: stage(`
      <img class="abs screen" src="${A.map}" style="left:170px;top:-30px;width:300px;opacity:.3">
      <img class="abs screen" src="${A.corridorGlobe}" style="left:-14px;top:-18px;width:205px">
      <div class="abs flare screen" style="left:22px;top:-12px"></div>
      <div class="abs floor" style="top:128px"></div>
      <div class="abs" style="left:186px;top:26px;text-align:center;width:210px">
        <div class="t chrome" style="font-size:25px">GLOBAL</div>
        <div class="t ruby" style="font-size:52px;letter-spacing:-.01em;margin-top:1px">WEB3</div>
        <div class="t chrome" style="font-size:17px;letter-spacing:.24em;margin-top:3px;padding-left:.24em">CORRIDOR</div>
      </div>
      <img class="abs logo" src="${A.logo}" style="right:18px;top:16px;height:86px">
      <div class="abs u" style="right:18px;top:110px">${URL_TEXT}</div>
    `),
  },
  {
    // the alliance itself: logo, chrome name, India glass globe
    name: 'iba-signature-brand',
    html: stage(`
      <img class="abs screen" src="${A.indiaGlobe}" style="right:-18px;top:-8px;width:200px">
      <div class="abs flare screen" style="right:118px;top:-30px"></div>
      <div class="abs floor" style="top:128px"></div>
      <img class="abs logo" src="${A.logo}" style="left:18px;top:14px;height:104px">
      <div class="abs" style="left:158px;top:30px">
        <div class="k" style="margin-bottom:7px">Evolution of Value</div>
        <div class="t chrome" style="font-size:22px">INDIA</div>
        <div class="t ruby" style="font-size:30px;margin-top:2px">BLOCKCHAIN</div>
        <div class="t chrome" style="font-size:22px;margin-top:2px">ALLIANCE</div>
      </div>
      <div class="abs u" style="left:158px;top:126px">${URL_TEXT}</div>
    `),
  },
  {
    // tokenization: a cascade of 3D coins
    name: 'iba-signature-tokenization',
    html: stage(`
      <img class="abs screen" src="${A.netGlobe}" style="right:40px;top:-40px;width:200px;opacity:.55">
      <img class="abs" src="${A.coins[0]}" style="right:124px;top:60px;width:70px;transform:rotate(-12deg);filter:drop-shadow(0 6px 6px #000)">
      <img class="abs" src="${A.coins[2]}" style="right:82px;top:8px;width:84px;transform:rotate(8deg);filter:drop-shadow(0 6px 6px #000)">
      <img class="abs" src="${A.coins[1]}" style="right:12px;top:58px;width:88px;transform:rotate(-4deg);filter:drop-shadow(0 6px 6px #000)">
      <div class="abs flare screen" style="right:96px;top:-26px"></div>
      <div class="abs floor" style="top:128px"></div>
      <img class="abs logo" src="${A.logo}" style="left:18px;top:14px;height:104px">
      <div class="abs" style="left:158px;top:28px">
        <div class="k" style="margin-bottom:7px">Tokenization · Advisory · Memberships</div>
        <div class="t ruby" style="font-size:31px">TOKENIZE</div>
        <div class="t chrome" style="font-size:17px;margin-top:4px">REAL-WORLD ASSETS</div>
      </div>
      <div class="abs u" style="left:158px;top:110px">${URL_TEXT}</div>
    `),
  },
]

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 600, height: 150 }, deviceScaleFactor: 2 })
for (const b of banners) {
  await page.setContent(b.html, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  const ok = await page.evaluate(
    () => document.fonts.check('900 16px Montserrat') && document.fonts.check('16px Questrial'),
  )
  if (!ok) console.warn(`! web fonts did not load for ${b.name}; fell back to system fonts`)
  await page.screenshot({ path: path.join(out, `${b.name}.png`), clip: { x: 0, y: 0, width: 600, height: 150 } })
  console.log(`wrote public/signatures/${b.name}.png`)
}
await browser.close()

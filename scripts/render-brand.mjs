// Renders the share/brand assets with headless Chromium:
//   public/img/speaker-pixel.png  pixel-art version of public/img/speaker.jpg (face crop, 44x44 grid, 14 colors)
//   public/og.png                 1200x630 OpenGraph card
//   public/apple-touch-icon.png   180x180 app icon from public/favicon.svg
// Usage: pnpm brand   (needs network for Google Fonts)
import { readFile, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright-chromium'

const dataUrl = async (path, mime) => `data:${mime};base64,${(await readFile(path)).toString('base64')}`
const photo = await dataUrl('public/img/speaker.jpg', 'image/jpeg')
const favicon = await readFile('public/favicon.svg', 'utf8')

const browser = await chromium.launch()
const page = await browser.newPage()

// 1) Pixel portrait: downscale, k-means to a small palette, upscale with hard edges.
const pixel = await page.evaluate(async ({ src, crop, grid, colors, out }) => {
  const img = new Image()
  img.src = src
  await img.decode()
  const small = Object.assign(document.createElement('canvas'), { width: grid, height: grid })
  const sctx = small.getContext('2d')
  sctx.filter = 'contrast(1.35) saturate(1.35) brightness(1.08)'
  sctx.drawImage(img, crop.x, crop.y, crop.size, crop.size, 0, 0, grid, grid)
  // Vignette: fade the busy street background toward black so the face pops on the dark deck.
  sctx.filter = 'none'
  const v = sctx.createRadialGradient(grid * 0.5, grid * 0.48, grid * 0.26, grid * 0.5, grid * 0.48, grid * 0.62)
  v.addColorStop(0, 'rgba(0,0,0,0)')
  v.addColorStop(1, 'rgba(0,0,0,0.88)')
  sctx.fillStyle = v
  sctx.fillRect(0, 0, grid, grid)
  const data = sctx.getImageData(0, 0, grid, grid)
  const px = []
  for (let i = 0; i < data.data.length; i += 4) px.push([data.data[i], data.data[i + 1], data.data[i + 2]])
  // ponytail: plain k-means with evenly spaced seeds; deterministic and good enough for 2304 pixels
  let centers = Array.from({ length: colors }, (_, k) => px[Math.floor((k * px.length) / colors)].slice())
  const nearest = p => centers.reduce((b, c, i) => {
    const d = (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2 + (p[2] - c[2]) ** 2
    return d < b.d ? { d, i } : b
  }, { d: Infinity, i: 0 }).i
  for (let it = 0; it < 12; it++) {
    const sum = centers.map(() => [0, 0, 0, 0])
    for (const p of px) { const s = sum[nearest(p)]; s[0] += p[0]; s[1] += p[1]; s[2] += p[2]; s[3]++ }
    centers = sum.map((s, i) => (s[3] ? [s[0] / s[3], s[1] / s[3], s[2] / s[3]] : centers[i]))
  }
  px.forEach((p, j) => { const c = centers[nearest(p)]; data.data.set([c[0], c[1], c[2], 255], j * 4) })
  sctx.putImageData(data, 0, 0)
  const big = Object.assign(document.createElement('canvas'), { width: out, height: out })
  const bctx = big.getContext('2d')
  bctx.imageSmoothingEnabled = false
  bctx.drawImage(small, 0, 0, out, out)
  return big.toDataURL('image/png')
}, { src: photo, crop: { x: 130, y: 30, size: 410 }, grid: 44, colors: 14, out: 572 })
await writeFile('public/img/speaker-pixel.png', Buffer.from(pixel.split(',')[1], 'base64'))

// 2) OpenGraph card in the deck's style.
const tile = (color, glyph) => `<svg viewBox="0 0 100 100" style="background:${color}">${glyph}</svg>`
const G = {
  dot: '<circle cx="50" cy="50" r="24"/>',
  star: '<path d="M50 12L57 43L88 50L57 57L50 88L43 57L12 50L43 43Z"/>',
  pills: '<rect x="15" y="22" width="70" height="22" rx="11"/><rect x="15" y="56" width="70" height="22" rx="11"/>',
  dots: '<circle cx="30" cy="30" r="12"/><circle cx="70" cy="30" r="12"/><circle cx="30" cy="70" r="12"/><circle cx="70" cy="70" r="12"/>',
}
await page.setViewportSize({ width: 1200, height: 630 })
await page.setContent(`<!doctype html><html><head>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;700&family=Inter:wght@400;600&display=swap" rel="stylesheet">
<style>
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; background: #000; color: #fff; position: relative; overflow: hidden; font-family: Inter, sans-serif; }
  .h { position: absolute; left: 0; right: 0; height: 1px; background: #464646; }
  .v { position: absolute; top: 0; bottom: 0; left: 75px; width: 1px; background: #464646; }
  .txt { position: absolute; left: 100px; top: 92px; width: 600px; }
  .kicker { font: 700 20px 'IBM Plex Mono', monospace; color: #6de051; margin-bottom: 22px; }
  h1 { font: 700 50px/1.12 'IBM Plex Mono', monospace; margin-bottom: 22px; }
  .sub { font-size: 26px; margin-bottom: 26px; }
  .tag { display: inline-block; background: #6de051; color: #000; font: 700 18px 'IBM Plex Mono', monospace; padding: 8px 12px; margin: 0 10px 10px 0; }
  .photo { position: absolute; right: 90px; top: 92px; width: 380px; height: 380px; image-rendering: pixelated; box-shadow: 16px 16px 0 #6de051; }
  .tiles { position: absolute; display: grid; grid-template-columns: repeat(2, 56px); gap: 0; }
  .tiles svg { width: 56px; height: 56px; fill: #000; }
  footer { position: absolute; left: 100px; right: 60px; top: 582px; height: 48px; display: flex; align-items: center; justify-content: space-between; font: 700 18px 'IBM Plex Mono', monospace; }
  footer span:last-child { color: #8a8a8a; font-weight: 400; }
</style></head><body>
  <div class="h" style="top:56px"></div><div class="h" style="top:582px"></div><div class="v"></div>
  <div class="txt">
    <p class="kicker">Charla · Seguridad en AWS</p>
    <h1>Respuesta Automática a Incidentes con AWS Nativo</h1>
    <p class="sub">Nadie apretó un botón.</p>
    <span class="tag">GuardDuty · Security Hub · EventBridge</span><span class="tag">Lambda · SNS</span>
  </div>
  <img class="photo" src="${pixel}">
  <div class="tiles" style="left:670px; top:470px">${tile('#1571ff', G.dot)}${tile('#b15cff', G.star)}</div>
  <div class="tiles" style="left:726px; top:526px; grid-template-columns: 56px">${tile('#ff6a15', G.pills)}</div>
  <footer><span>Kevin Lupera</span><span>kevinlupera.github.io/aws-sbg-espol</span></footer>
</body></html>`)
await page.evaluate(() => document.fonts.ready)
await page.screenshot({ path: 'public/og.png' })

// 3) Apple touch icon from the favicon.
await page.setViewportSize({ width: 180, height: 180 })
await page.setContent(`<body style="margin:0;background:#000">${favicon.replace('<svg ', '<svg width="180" height="180" ')}</body>`)
await page.screenshot({ path: 'public/apple-touch-icon.png' })

await browser.close()
console.log('rendered speaker-pixel.png, og.png, apple-touch-icon.png')

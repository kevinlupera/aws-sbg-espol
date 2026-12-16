// Renders each hand-drawn AWS icon in diagrams/aws-icons.json to public/icons/<name>.svg
// with the real Excalidraw renderer (headless Chromium), recolored for the black slides.
// Usage: pnpm icons
// ponytail: loads Excalidraw from esm.sh, so rendering needs network; the deck itself does not.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright-chromium'

const FG = '#f2f2f2'
const { icons } = JSON.parse(await readFile('diagrams/aws-icons.json', 'utf8'))

// Library icons are drawn black on white: recolor black to the slide foreground, keep the tinted fills.
const black = c => c === '#000' || c === '#000000'
function expandIcon({ name, x, y, scale, label }, inst) {
  const els = icons[name]
  if (!els) throw new Error(`unknown icon ${name}`)
  const minX = Math.min(...els.map(e => e.x))
  const minY = Math.min(...els.map(e => e.y))
  const rid = i => `${inst}-${i}`
  return els
    .filter(e => label || e.type !== 'text')
    .map(e => ({
      ...e,
      id: rid(e.id),
      x: x + (e.x - minX) * scale,
      y: y + (e.y - minY) * scale,
      width: e.width * scale,
      height: e.height * scale,
      ...(e.points ? { points: e.points.map(([a, b]) => [a * scale, b * scale]) } : {}),
      ...(e.fontSize ? { fontSize: e.fontSize * scale } : {}),
      strokeColor: black(e.strokeColor) ? FG : e.strokeColor,
      backgroundColor: black(e.backgroundColor) ? FG : e.backgroundColor,
      groupIds: (e.groupIds ?? []).map(rid),
      containerId: e.containerId ? rid(e.containerId) : null,
      boundElements: e.boundElements?.map(b => ({ ...b, id: rid(b.id) })) ?? null,
      frameId: null,
    }))
}

await mkdir('public/icons', { recursive: true })

const browser = await chromium.launch()
const page = await browser.newPage()
await page.setContent(`<script type="module">
  window.EXCALIDRAW_ASSET_PATH = 'https://esm.sh/@excalidraw/excalidraw@0.18.0/dist/prod/'
  const x = await import('https://esm.sh/@excalidraw/excalidraw@0.18.0?deps=react@18.3.1,react-dom@18.3.1')
  window.render = async ({ skeleton, extra, files }) => {
    const converted = x.convertToExcalidrawElements(skeleton, { regenerateIds: false })
    const elements = [...converted, ...extra]
    const appState = { exportBackground: false, viewBackgroundColor: '#000000', exportWithDarkMode: false }
    const svg = await x.exportToSvg({ elements, appState, files, exportPadding: 2 })
    return { svg: svg.outerHTML, elements }
  }
  window.ready = true
</script>`)
await page.waitForFunction(() => window.ready, null, { timeout: 120000 })

for (const name of Object.keys(icons)) {
  const extra = expandIcon({ name, x: 0, y: 0, scale: 1, label: false }, 'icon')
  const { svg } = await page.evaluate(arg => window.render(arg), { skeleton: [], extra, files: {} })
  await writeFile(`public/icons/${name.toLowerCase().replaceAll(' ', '-')}.svg`, svg)
}
console.log('rendered icons')
await browser.close()

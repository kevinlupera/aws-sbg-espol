<script setup lang="ts">
// Slide 08: the AWS hub with its five "organs" on a 854x340 canvas; SVG connectors pulse from the hub.
const organs = [
  { n: 1, role: 'Sentidos', svc: 'GuardDuty', art: 'organ-eye', icon: 'guardduty', color: 'var(--tile-blue)', x: 0, y: 0 },
  { n: 2, role: 'Cerebro', svc: 'Security Hub', art: 'organ-brain', icon: 'security-hub', color: 'var(--tile-purple)', x: 0, y: 170 },
  { n: 3, role: 'Sistema nervioso', svc: 'EventBridge', art: 'organ-nerves', icon: 'eventbridge', color: 'var(--tile-green)', x: 634, y: 0 },
  { n: 4, role: 'Glóbulos blancos', svc: 'Lambda', art: 'organ-shield', icon: 'lambda', color: 'var(--tile-orange)', x: 634, y: 170 },
  { n: 5, role: 'Conciencia', svc: 'SNS', art: 'organ-chat', icon: 'sns', color: 'var(--tile-blue)', x: 317, y: 230 },
]
const CARD_W = 220, CARD_H = 110
const HUB = { x: 427, y: 125 }
// Connector from the hub edge toward each card's nearest edge midpoint.
const anchor = (o: (typeof organs)[number]) => {
  if (o.n === 5) return { x: o.x + CARD_W / 2, y: o.y }
  return { x: o.x < 400 ? o.x + CARD_W : o.x, y: o.y + CARD_H / 2 }
}
const path = (o: (typeof organs)[number]) => {
  const a = anchor(o)
  return o.n === 5 ? `M${HUB.x} ${HUB.y + 52} L${a.x} ${a.y}` : `M${a.x} ${a.y} C ${(a.x + HUB.x) / 2} ${a.y}, ${(a.x + HUB.x) / 2} ${HUB.y}, ${HUB.x + (a.x < HUB.x ? -55 : 55)} ${HUB.y}`
}
</script>

<template>
  <div class="immune">
    <svg class="wires" viewBox="0 0 854 340" aria-hidden="true">
      <g v-for="o in organs" :key="o.n">
        <path :d="path(o)" class="wire" :style="{ stroke: o.color, animationDelay: `${o.n * 120}ms` }" />
        <circle r="3.5" :fill="o.color"><animateMotion :path="path(o)" :dur="`${2 + o.n * 0.3}s`" repeatCount="indefinite" /></circle>
      </g>
    </svg>

    <div class="hub">
      <span class="ring" /><span class="ring r2" />
      <b>AWS</b>
      <i>nativo</i>
    </div>

    <article v-for="(o, i) in organs" :key="o.n" class="organ" :style="{ left: `${o.x}px`, top: `${o.y}px`, '--c': o.color, animationDelay: `${300 + i * 140}ms` }">
      <img class="art" :src="`img/art/${o.art}.png`" alt="" />
      <div class="txt">
        <span class="n">{{ o.n }}</span>
        <b>{{ o.role }}</b>
        <span class="svc"><img :src="`icons/${o.icon}.svg`" alt="" />{{ o.svc }}</span>
      </div>
    </article>
  </div>
</template>

<style scoped>
.immune { position: relative; width: 854px; height: 340px; margin-top: 22px; font-family: var(--font-mono); }
.wires { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.wire { fill: none; stroke-width: 1.5; stroke-dasharray: 4 5; animation: flow 1.2s linear infinite, fade 0.6s 0.5s both; }
@keyframes flow { to { stroke-dashoffset: -18; } }
@keyframes fade { from { opacity: 0; } }

.hub { position: absolute; left: 372px; top: 70px; width: 110px; height: 110px; display: flex; flex-direction: column; align-items: center; justify-content: center; background: #000; border: 2px solid var(--fg); animation: pop 0.5s both cubic-bezier(0.2, 0.9, 0.3, 1.4); }
.hub b { font-family: var(--font-display); font-size: 30px; line-height: 1; }
.hub i { margin-top: 5px; font-style: normal; font-size: 10px; text-transform: uppercase; color: #8a8a8a; }
.ring { position: absolute; inset: -2px; border: 1px solid var(--fg); animation: pulse 2.4s 0.8s infinite ease-out; pointer-events: none; }
.ring.r2 { animation-delay: 2s; }
@keyframes pulse { from { transform: scale(1); opacity: 0.6; } to { transform: scale(1.7); opacity: 0; } }
@keyframes pop { from { opacity: 0; transform: scale(0.8); } }

.organ { position: absolute; width: 220px; height: 110px; display: flex; align-items: center; gap: 10px; padding: 10px 12px; background: #0a0a0a; border: 1px solid #2a2a2a; animation: rise 0.5s both ease-out; }
.organ::before { content: ''; position: absolute; left: -1px; top: -1px; width: 46px; height: 4px; background: var(--c); }
.art { width: 70px; height: 70px; flex: none; object-fit: contain; animation: bob 3.6s infinite ease-in-out; }
.organ:nth-of-type(even) .art { animation-delay: -1.8s; }
.txt { min-width: 0; }
.n { display: block; font-size: 10px; font-weight: 700; color: var(--c); }
.txt b { display: block; margin: 2px 0 6px; font-size: 14px; line-height: 1.2; color: var(--fg); }
.svc { display: flex; align-items: center; gap: 6px; font-family: var(--font-body); font-size: 12px; color: var(--muted); }
.svc img { width: 36px; height: 36px; }
@keyframes rise { from { opacity: 0; transform: translateY(12px); } }
@keyframes bob { 50% { transform: translateY(-4px); } }
</style>

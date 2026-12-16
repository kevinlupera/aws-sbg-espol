<script setup lang="ts">
// Slide 18: CloudWatch-style dashboard. Shapes only, no invented values.
const line = 'M0 20 C 40 22, 60 60, 95 70 S 150 100, 190 112 S 250 130, 290 138 S 340 144, 380 146'
</script>

<template>
  <div class="dash">
    <section class="w main">
      <header><img :src="'icons/cloudwatch.svg'" alt="" /><span>MTTR</span><em class="live">● en vivo</em></header>
      <div class="plot"><svg class="chart" viewBox="0 0 380 170" preserveAspectRatio="none" aria-hidden="true">
        <g class="gridlines"><path d="M0 40H380M0 80H380M0 120H380M0 160H380" /></g>
        <path :d="`${line} V170 H0 Z`" class="area" />
        <path :d="line" class="mttr-line" stroke="#6de051" stroke-width="3" fill="none" />
      </svg>
      <span class="dot" /></div>
      <footer><code>MTTR = Σ(resolución − detección) / incidentes</code></footer>
    </section>

    <section class="w s1">
      <header><img :src="'icons/security-hub.svg'" alt="" /><span>Score Security Hub</span></header>
      <div class="gauge">
        <svg viewBox="0 0 120 70" aria-hidden="true">
          <path d="M10 62 A50 50 0 0 1 110 62" class="gauge-track" stroke="#2a2a2a" />
          <path d="M10 62 A50 50 0 0 1 110 62" class="gauge-fill" stroke="#b15cff" />
        </svg>
        <div class="tags"><b>CIS</b><b>PCI-DSS</b></div>
      </div>
    </section>

    <section class="w s2">
      <header><img :src="'icons/cloudwatch.svg'" alt="" /><span>Horas hombre ahorradas</span></header>
      <div class="bars">
        <i v-for="n in 7" :key="n" :style="{ height: `${14 + n * 11}%`, animationDelay: `${800 + n * 90}ms` }" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.dash { position: relative; display: grid; grid-template-columns: 1.7fr 1fr; grid-template-rows: 1fr 1fr; gap: 16px; width: 854px; height: 320px; margin-top: 22px; font-family: var(--font-mono); }
.w { position: relative; display: flex; flex-direction: column; padding: 12px 16px; background: #0a0a0a; border: 1px solid #2a2a2a; animation: rise 0.5s both ease-out; overflow: hidden; }
.w::before { content: ''; position: absolute; left: -1px; top: -1px; width: 40px; height: 4px; }
.main { grid-row: 1 / 3; }
.main::before { background: var(--tile-green); }
.s1 { animation-delay: 0.3s; } .s1::before { background: var(--tile-purple); }
.s2 { animation-delay: 0.6s; } .s2::before { background: var(--tile-blue); }
header { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
header img { width: 40px; height: 40px; }
header span { font-size: 10px; letter-spacing: 0.08em; text-transform: uppercase; color: #8a8a8a; }
.live { margin-left: auto; font-style: normal; font-size: 10px; color: var(--tile-green); animation: blink 1.6s ease-in-out infinite; }
.plot { position: relative; flex: 1; min-height: 0; margin: 6px 6px 8px 0; }
.chart { width: 100%; height: 100%; display: block; }
.gridlines path { stroke: #1f1f1f; stroke-width: 1; fill: none; vector-effect: non-scaling-stroke; }
.mttr-line { fill: none; stroke: var(--tile-green); stroke-width: 3; vector-effect: non-scaling-stroke; }
.chart { clip-path: inset(0 100% 0 0); animation: reveal 1.8s 0.3s both ease-out; }
.area { fill: rgba(109, 224, 81, 0.1); }
.dot { position: absolute; right: -5px; top: calc(86% - 5px); width: 10px; height: 10px; border-radius: 50%; background: var(--tile-green); box-shadow: 0 0 10px var(--tile-green); animation: fade 0.3s 2s both, pulse 1.6s 2.2s ease-in-out infinite; }
footer { padding-top: 8px; border-top: 1px dashed #2a2a2a; }
code { font-size: 14px; color: #7cc4ff; background: transparent; padding: 0; }

.gauge { flex: 1; display: flex; align-items: center; justify-content: space-between; gap: 10px; min-height: 0; }
.gauge svg { flex: none; width: 112px; height: 66px; fill: none; stroke-width: 9; overflow: visible; }
.gauge-track { stroke: #1f1f1f; }
.gauge-fill { stroke: var(--tile-purple); stroke-dasharray: 158; animation: draw 1.4s 0.6s both ease-out; }
.tags { display: flex; flex-direction: column; gap: 8px; }
.tags b { font-size: 11px; padding: 2px 8px; color: #000; background: var(--tile-purple); }

.bars { flex: 1; display: flex; align-items: flex-end; gap: 8px; min-height: 0; border-bottom: 1px solid #2a2a2a; }
.bars i { flex: 1; background: var(--tile-blue); transform-origin: bottom; animation: grow 0.6s both ease-out; }
@keyframes rise { from { opacity: 0; transform: translateY(12px); } }
@keyframes draw { from { stroke-dashoffset: 158; } to { stroke-dashoffset: 0; } }
@keyframes reveal { to { clip-path: inset(0 0 0 0); } }
@keyframes pulse { 50% { box-shadow: 0 0 0 7px rgba(109, 224, 81, 0); } }
@keyframes grow { from { transform: scaleY(0); } }
@keyframes fade { from { opacity: 0; } }
@keyframes blink { 50% { opacity: 0.35; } }
</style>

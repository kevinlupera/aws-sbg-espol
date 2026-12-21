<script setup lang="ts">
// Slide 16: traditional (muted) vs digital immunity (green), three rows.
const rows = [
  { icon: 'cloudwatch', key: 'MTTR', old: 'Horas o días', now: 'Milisegundos' },
  { icon: 'cloudtrail', key: 'LOPDP', old: 'Riesgo de pasar los 5 días', now: 'Evidencia el Día 0' },
  { icon: 'security-hub', key: 'Analista', old: 'Reactivo, fatiga de alertas', now: 'Forense, proactivo' },
]
</script>

<template>
  <div class="para">
    <div class="head">
      <span />
      <p class="old">Tradicional</p>
      <p class="now">Inmunidad digital</p>
    </div>
    <div v-for="(r, i) in rows" :key="r.key" class="row" :style="{ animationDelay: `${200 + i * 300}ms` }">
      <div class="k"><img :src="`icons/${r.icon}.svg`" alt="" /><b>{{ r.key }}</b></div>
      <div class="cell old">{{ r.old }}</div>
      <div class="arrow" aria-hidden="true">
        <svg viewBox="0 0 40 12"><path d="M0 6H34M28 1L34 6L28 11" /></svg>
      </div>
      <div class="cell now">{{ r.now }}</div>
    </div>
  </div>
</template>

<style scoped>
.para { position: relative; width: 854px; height: 330px; margin-top: 22px; font-family: var(--font-mono); }
.head, .row { display: grid; grid-template-columns: 190px 1fr 40px 1fr; gap: 0 12px; }
.head { height: 44px; margin-bottom: 14px; }
.head p { margin: 0; display: flex; align-items: center; padding: 0 18px; font-size: 14px; letter-spacing: 0.08em; text-transform: uppercase; font-weight: 700; }
.head .old { grid-column: 2; color: #8a8a8a; border-bottom: 1px solid #2a2a2a; }
.head .now { grid-column: 4; color: var(--tile-green); border-bottom: 2px solid var(--tile-green); }
.row { height: 78px; margin-bottom: 14px; animation: rise 0.55s both ease-out; }
.k { display: flex; align-items: center; gap: 12px; padding: 0 14px; background: #0d0d0d; border: 1px solid #2a2a2a; }
.k img { width: 50px; height: 50px; }
.k b { font-size: 16px; color: var(--fg); }
.cell { display: flex; align-items: center; padding: 0 14px; font-size: 16px; line-height: 1.2; font-weight: 700; }
.cell.old { color: #8a8a8a; background: #080808; border: 1px dashed #333; }
.cell.now { position: relative; color: #000; background: var(--tile-green); box-shadow: 0 0 28px rgba(109, 224, 81, 0.18); }
.cell.now::after { content: ''; position: absolute; inset: 0; background: linear-gradient(100deg, transparent 40%, rgba(255, 255, 255, 0.35) 50%, transparent 60%); transform: translateX(-120%); animation: shine 4.5s 1.6s ease-in-out infinite; }
.cell.now { overflow: hidden; }
.arrow { display: grid; place-items: center; }
.arrow svg { width: 36px; height: 12px; fill: none; stroke: var(--tile-green); stroke-width: 2; animation: nudge 1.4s ease-in-out infinite; }
@keyframes rise { from { opacity: 0; transform: translateY(14px); } }
@keyframes nudge { 50% { transform: translateX(4px); } }
@keyframes shine { 0%, 40%, 100% { transform: translateX(-120%); } 70% { transform: translateX(120%); } }
</style>

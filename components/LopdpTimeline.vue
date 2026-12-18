<script setup lang="ts">
// Slide 07: LOPDP art. 43 deadlines as a day timeline, plus the fine and the automation answer.
const days = [
  { d: 'Día 0', t: 'Brecha detectada', who: 'inicia el reloj', x: 0, color: '#8a8a8a' },
  { d: 'Día 2', t: 'Encargado → Responsable', who: 'avisa la brecha', x: 210, color: 'var(--tile-orange)' },
  { d: 'Día 5', t: 'Responsable → ARCOTEL', who: 'y Autoridad de Protección de Datos', x: 420, color: 'var(--tile-orange)' },
]
</script>

<template>
  <div class="lopdp">
    <div class="line">
      <span class="rail" />
      <span class="progress" />
      <span class="runner" />
    </div>

    <div v-for="(d, i) in days" :key="d.d" class="node" :style="{ left: `${d.x}px`, animationDelay: `${200 + i * 350}ms`, '--c': d.color }">
      <span class="dot" />
      <b class="day">{{ d.d }}</b>
      <div class="card">
        <b>{{ d.t }}</b>
        <span>{{ d.who }}</span>
      </div>
    </div>

    <aside class="fine">
      <img :src="'icons/alarm.svg'" alt="" />
      <p class="label">el costo del retraso</p>
      <b>Multa</b>
      <span class="big">hasta 1%</span>
      <span class="sm">de la facturación anual</span>
    </aside>

    <div class="auto">
      <img :src="'icons/cloudtrail.svg'" alt="" />
      <img :src="'icons/lambda.svg'" alt="" />
      <b>Automatizar = evidencia desde el Día 0</b>
    </div>
  </div>
</template>

<style scoped>
.lopdp { position: relative; width: 854px; height: 330px; margin-top: 22px; font-family: var(--font-mono); }

.line { position: absolute; left: 0; top: 52px; width: 616px; height: 2px; }
.rail { position: absolute; inset: 0; background: repeating-linear-gradient(90deg, #3a3a3a 0 6px, transparent 6px 11px); }
.progress { position: absolute; inset: 0; background: linear-gradient(90deg, #8a8a8a, var(--tile-orange)); transform-origin: left; animation: draw 1.6s 0.2s both ease-out; }
.runner { position: absolute; top: -3px; left: 0; width: 8px; height: 8px; border-radius: 50%; background: var(--tile-orange); box-shadow: 0 0 10px var(--tile-orange); animation: run 3.2s 1.8s infinite ease-in-out; }

.node { position: absolute; top: 0; width: 210px; animation: rise 0.5s both ease-out; }
.dot { position: absolute; left: 0; top: 46px; width: 14px; height: 14px; background: #000; border: 3px solid var(--c); }
.day { display: block; height: 40px; font-family: var(--font-display); font-size: 26px; line-height: 40px; color: var(--c); }
.card { position: absolute; left: 0; top: 76px; width: 196px; padding: 12px 14px; background: #0d0d0d; border: 1px solid #2a2a2a; border-top: 3px solid var(--c); }
.card b { display: block; font-size: 14px; line-height: 1.25; color: var(--fg); margin-bottom: 5px; }
.card span { display: block; font-size: 14px; line-height: 1.35; color: var(--muted); }

.fine { position: absolute; left: 652px; top: 0; width: 202px; height: 226px; padding: 14px 14px; background: linear-gradient(160deg, rgba(255, 106, 21, 0.2), #0d0d0d 65%); border: 1px solid var(--tile-orange); animation: rise 0.5s 0.9s both ease-out; }
.fine::before { content: ''; position: absolute; left: -1px; top: -1px; width: 46px; height: 4px; background: var(--tile-orange); }
.fine img { width: 40px; height: 40px; animation: ring 2.4s 1.6s infinite; transform-origin: 50% 20%; }
.label { margin: 8px 0 10px; font-size: 14px; line-height: 1.3; letter-spacing: 0.08em; text-transform: uppercase; color: #8a8a8a; }
.fine b { display: block; font-size: 14px; color: var(--muted); }
.big { display: block; margin: 2px 0 4px; font-family: var(--font-display); font-size: 30px; font-weight: 700; line-height: 1; color: var(--tile-orange); text-shadow: 0 0 22px rgba(255, 106, 21, 0.45); }
.sm { font-size: 14px; color: var(--muted); }

.auto { position: absolute; left: 0; right: 0; bottom: 0; height: 64px; display: flex; align-items: center; gap: 12px; padding: 0 20px; background: rgba(109, 224, 81, 0.1); border: 1px solid var(--tile-green); animation: rise 0.5s 1.3s both ease-out; }
.auto img { width: 50px; height: 50px; }
.auto b { margin-left: 8px; font-size: 18px; color: var(--tile-green); }
.auto::after { content: ''; position: absolute; inset: 0; background: linear-gradient(100deg, transparent 40%, rgba(109, 224, 81, 0.18) 50%, transparent 60%); background-size: 250% 100%; animation: sheen 3.5s 2s infinite linear; pointer-events: none; }

@keyframes rise { from { opacity: 0; transform: translateY(12px); } }
@keyframes draw { from { transform: scaleX(0); } }
@keyframes run { 0% { left: 0; opacity: 0; } 10% { opacity: 1; } 90% { opacity: 1; } 100% { left: 608px; opacity: 0; } }
@keyframes ring { 0%, 70%, 100% { transform: rotate(0); } 75% { transform: rotate(-12deg); } 85% { transform: rotate(10deg); } 95% { transform: rotate(-6deg); } }
@keyframes sheen { from { background-position: 150% 0; } to { background-position: -100% 0; } }
</style>

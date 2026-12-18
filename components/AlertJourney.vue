<script setup lang="ts">
// Slide 09: five pipeline stages with a packet traveling through them. Steps and services come from the speaker notes.
const steps = [
  { n: 1, verb: 'Detectar', art: 'step-detect', icon: 'guardduty', svc: 'GuardDuty', organ: 'Los Sentidos', color: 'var(--tile-blue)' },
  { n: 2, verb: 'Agregar', art: 'step-aggregate', icon: 'security-hub', svc: 'Security Hub', organ: 'El Cerebro', color: 'var(--tile-purple)' },
  { n: 3, verb: 'Orquestar', art: 'step-orchestrate', icon: 'eventbridge', svc: 'EventBridge', organ: 'Sistema nervioso', color: 'var(--tile-green)' },
  { n: 4, verb: 'Ejecutar', art: 'step-execute', icon: 'lambda', svc: 'Lambda', organ: 'Glóbulos blancos', color: 'var(--tile-orange)' },
  { n: 5, verb: 'Notificar', art: 'step-notify', icon: 'sns', svc: 'SNS & Slack', organ: 'La Conciencia', color: 'var(--tile-blue)' },
]
</script>

<template>
  <div class="journey">
    <div class="pipe">
      <span class="rail" />
      <span class="packet" />
    </div>

    <article v-for="(s, i) in steps" :key="s.n" class="step" :style="{ left: `${i * 170.5}px`, '--c': s.color, animationDelay: `${200 + i * 200}ms` }">
      <img class="art" :src="`img/art/${s.art}.png`" alt="" />
      <p class="name"><i>{{ s.n }}</i> · {{ s.verb }}</p>
      <p class="organ">{{ s.organ }}</p>
      <p class="svc"><img :src="`icons/${s.icon}.svg`" alt="" />{{ s.svc }}</p>
    </article>

    <div class="badge">
      <span class="check">✓</span>
      <b>Nadie apretó un botón</b>
    </div>
  </div>
</template>

<style scoped>
.journey { position: relative; width: 854px; height: 330px; margin-top: 22px; font-family: var(--font-mono); }
.pipe { position: absolute; left: 0; right: 0; top: 18px; height: 2px; }
.rail { position: absolute; inset: 0; background: repeating-linear-gradient(90deg, #3a3a3a 0 6px, transparent 6px 11px); animation: fade 0.6s 0.3s both; }
.packet { position: absolute; top: -5px; left: 0; width: 12px; height: 12px; background: var(--tile-orange); box-shadow: 0 0 14px var(--tile-orange); animation: travel 4.2s 1.2s infinite cubic-bezier(0.5, 0, 0.5, 1); }

.step { position: absolute; top: 40px; width: 154px; height: 212px; padding: 12px; display: flex; flex-direction: column; align-items: center; text-align: center; background: #0a0a0a; border: 1px solid #2a2a2a; animation: rise 0.5s both ease-out; }
.step::before { content: ''; position: absolute; left: -1px; top: -1px; width: 46px; height: 4px; background: var(--c); }
.step::after { content: ''; position: absolute; left: 50%; top: -22px; width: 10px; height: 10px; margin-left: -5px; background: #000; border: 2px solid var(--c); }
.art { width: 86px; height: 86px; object-fit: contain; }
.name { margin: 10px 0 8px; font-size: 14px; font-weight: 700; color: var(--fg); }
.name i { font-style: normal; color: var(--c); }
.svc { display: flex; align-items: center; gap: 6px; margin: auto 0 0; white-space: nowrap; font-family: var(--font-body); font-size: 14px; color: var(--muted); }
.organ { display: flex; align-items: center; justify-content: center; min-height: 2.4em; margin: 0 0 6px; font-family: var(--font-mono); font-size: 14px; line-height: 1.2; font-weight: 700; letter-spacing: 0.02em; text-transform: uppercase; color: var(--c); }
.svc img { width: 40px; height: 40px; }

.badge { position: absolute; left: 50%; bottom: 0; transform: translateX(-50%); display: flex; align-items: center; gap: 12px; padding: 12px 26px; background: rgba(109, 224, 81, 0.1); border: 1px solid var(--tile-green); animation: rise 0.5s 1.4s both ease-out; }
.check { display: grid; place-items: center; width: 24px; height: 24px; font-weight: 700; color: #000; background: var(--tile-green); }
.badge b { font-family: var(--font-display); font-size: 20px; color: var(--tile-green); }

@keyframes rise { from { opacity: 0; transform: translateY(12px); } }
@keyframes fade { from { opacity: 0; } }
@keyframes travel { 0% { left: 0; opacity: 0; } 8% { opacity: 1; } 92% { opacity: 1; } 100% { left: 842px; opacity: 0; } }
</style>

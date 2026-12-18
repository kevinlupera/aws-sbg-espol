<script setup lang="ts">
// Slide 06: a race. The attack finishes instantly; the human response crawls.
// Figures come from the speaker notes (0,003 s vs hours) — "4 h 12 min" is the on-slide human average.
const attack = ['Escanear', 'Robar', 'Exfiltrar']
const human = ['Leer', 'Investigar', 'Aprobar', 'Mitigar']
</script>

<template>
  <div class="race">
    <section class="lane atk">
      <p class="label">amenaza · script automatizado</p>
      <div class="hero-row">
        <img class="art" :src="'img/art/threat-lock.png'" alt="" />
        <div>
          <b class="hero">0,003 s</b>
          <span class="sub">fracciones de segundo</span>
        </div>
      </div>
      <ol class="steps">
        <li v-for="(s, i) in attack" :key="s" :style="{ animationDelay: `${300 + i * 110}ms` }"><i>{{ i + 1 }}</i>{{ s }}</li>
      </ol>
      <div class="track"><span class="fill" /></div>
      <p class="end">✓ datos exfiltrados</p>
    </section>

    <div class="vs">VS</div>

    <section class="lane hum">
      <p class="label">defensa · respuesta humana</p>
      <div class="hero-row">
        <img class="art" :src="'img/art/human-alerts.png'" alt="" />
        <div>
          <b class="hero">4 h 12 min</b>
          <span class="sub">horas de análisis</span>
        </div>
      </div>
      <ol class="steps">
        <li v-for="(s, i) in human" :key="s" :style="{ animationDelay: `${300 + i * 110}ms` }"><i>{{ i + 1 }}</i>{{ s }}</li>
      </ol>
      <div class="track"><span class="fill" /></div>
      <p class="end">… mitigación manual</p>
    </section>
  </div>
</template>

<style scoped>
.race { position: relative; display: grid; grid-template-columns: 1fr 1fr; gap: 28px; width: 854px; height: 330px; margin-top: 22px; font-family: var(--font-mono); }
.lane { position: relative; display: flex; flex-direction: column; padding: 16px 18px 14px; background: #0a0a0a; border: 1px solid #2a2a2a; animation: rise 0.5s both ease-out; }
.lane::before { content: ''; position: absolute; left: -1px; top: -1px; width: 46px; height: 4px; }
.atk::before { background: var(--tile-orange); }
.atk { border-color: #5a2a0c; background: linear-gradient(135deg, rgba(255, 106, 21, 0.1), #0a0a0a 60%); }
.hum::before { background: #6b6b6b; }
.hum { animation-delay: 150ms; }
.label { margin: 0 0 8px; font-size: 14px; letter-spacing: 0.08em; text-transform: uppercase; color: #8a8a8a; }
.hero-row { display: flex; align-items: center; gap: 14px; margin-top: 6px; }
.art { width: 112px; height: 112px; object-fit: contain; flex: none; }
.hero { display: block; font-family: var(--font-display); font-size: 44px; line-height: 1; font-weight: 700; white-space: nowrap; }
.atk .hero { color: var(--tile-orange); text-shadow: 0 0 24px rgba(255, 106, 21, 0.45); animation: pop 0.5s 0.5s both cubic-bezier(0.2, 0.9, 0.3, 1.4); }
.hum .hero { color: var(--muted); font-size: 36px; opacity: 0.85; }
.sub { display: block; margin-top: 6px; font-size: 14px; color: #8a8a8a; }

.steps { display: flex; gap: 6px; margin: 22px 0 0 !important; padding: 0 !important; list-style: none; }
.steps li { margin: 0 !important; display: flex; align-items: center; gap: 6px; padding: 9px 9px; font-size: 14px; color: var(--fg); background: #000; border: 1px solid #262626; animation: rise 0.4s both ease-out; }
.steps i { font-style: normal; font-size: 14px; font-weight: 700; color: #8a8a8a; }
.atk .steps li { border-color: #5a2a0c; }
.atk .steps i { color: var(--tile-orange); }

.track { position: relative; height: 8px; margin-top: auto; background: #161616; border: 1px solid #262626; overflow: hidden; }
.fill { position: absolute; inset: 0 auto 0 0; width: 100%; transform-origin: left; }
.atk .fill { background: var(--tile-orange); box-shadow: 0 0 14px var(--tile-orange); animation: snap 0.25s 0.9s both ease-out; }
.hum .fill { width: 100%; background: #8a8a8a; animation: crawl 2.4s 0.4s both linear; }
.hum .fill::after { content: ''; position: absolute; inset: 0; background: repeating-linear-gradient(90deg, transparent 0 10px, rgba(0, 0, 0, 0.45) 10px 12px); }
.end { margin: 8px 0 0; font-size: 14px; font-weight: 700; }
.atk .end { color: var(--tile-orange); animation: rise 0.3s 1.15s both; }
.hum .end { color: #8a8a8a; animation: blink 1.4s 2.2s infinite both; }

.vs { position: absolute; left: 50%; top: 22px; transform: translate(-50%, 0); z-index: 2; width: 34px; height: 34px; display: grid; place-items: center; font-size: 14px; font-weight: 700; color: #000; background: var(--fg); animation: pop 0.4s 0.3s both; }

@keyframes rise { from { opacity: 0; transform: translateY(10px); } }
@keyframes pop { from { opacity: 0; scale: 0.8; } }
@keyframes snap { from { transform: scaleX(0); } }
@keyframes crawl { from { transform: scaleX(0); } to { transform: scaleX(0.14); } }
@keyframes blink { 50% { opacity: 0.4; } }
</style>

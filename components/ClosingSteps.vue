<script setup lang="ts">
// Slide 19: the cover's tile staircase turned into a 3-step plan that climbs to "todo como código".
const steps = [
  { n: '01', what: 'Activa los Sentidos', when: 'GuardDuty, hoy', icon: 'guardduty', color: 'blue', glyph: 'dot' },
  { n: '02', what: 'Conecta el Cerebro', when: 'Security Hub', icon: 'security-hub', color: 'purple', glyph: 'star' },
  { n: '03', what: 'Entrena los Glóbulos blancos', when: '"Solo notificar"', icon: 'lambda', color: 'orange', glyph: 'pills' },
]
</script>

<template>
  <div class="climb">
    <div class="split">
      <p><span>predecible</span><i>→</i><b class="machine">máquina</b></p>
      <p><span>excepcional</span><i>→</i><b class="human">humano</b></p>
    </div>

    <div
      v-for="(s, i) in steps"
      :key="s.n"
      class="step"
      :style="{ left: `${i * 220}px`, top: `${245 - i * 85}px`, animationDelay: `${200 + i * 220}ms` }"
    >
      <svg class="tile" viewBox="0 0 100 100" :style="{ background: `var(--tile-${s.color})` }">
        <circle v-if="s.glyph === 'dot'" cx="50" cy="50" r="24" />
        <path v-else-if="s.glyph === 'star'" d="M50 12L57 43L88 50L57 57L50 88L43 57L12 50L43 43Z" />
        <g v-else><rect x="15" y="22" width="70" height="22" rx="11" /><rect x="15" y="56" width="70" height="22" rx="11" /></g>
      </svg>
      <div class="txt">
        <span class="n">{{ s.n }}</span>
        <b>{{ s.what }}</b>
        <span class="when"><img :src="`icons/${s.icon}.svg`" alt="" />{{ s.when }}</span>
      </div>
    </div>

    <div class="goal" :style="{ animationDelay: '900ms' }">
      <svg class="tile" viewBox="0 0 100 100" style="background: var(--tile-green)">
        <circle cx="30" cy="30" r="12" /><circle cx="70" cy="30" r="12" /><circle cx="30" cy="70" r="12" /><circle cx="70" cy="70" r="12" />
      </svg>
      <div>
        <b>Inmunidad como código</b>
        <span><img :src="'icons/cloudformation.svg'" alt="" />Infraestructura como Código</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.climb { position: relative; width: 854px; height: 340px; margin-top: 22px; font-family: var(--font-mono); }
.split { position: absolute; left: 0; top: 0; animation: climb 0.6s both; }
.split p { display: grid; grid-template-columns: 150px 30px auto; align-items: baseline; margin: 0 0 8px; font-size: 18px; }
.split span { color: #6b6b6b; }
.split i { font-style: normal; color: #3a3a3a; }
.split b { font-weight: 700; }
.machine { color: var(--tile-orange); }
.human { color: var(--tile-green); }

.step, .goal { position: absolute; display: flex; align-items: flex-start; gap: 14px; animation: climb 0.6s both cubic-bezier(0.2, 0.9, 0.3, 1.2); }
.tile { flex: none; width: 84px; height: 84px; fill: #000; }
.txt { padding-top: 2px; width: 150px; }
.n { display: block; font-size: 11px; font-weight: 700; color: #6b6b6b; }
.txt b { display: block; font-size: 15px; line-height: 1.2; color: var(--fg); margin: 2px 0 6px; }
.when, .goal span { display: flex; align-items: center; gap: 6px; font-family: var(--font-body); font-size: 12px; color: var(--muted); }
.when img, .goal span img { width: 36px; height: 36px; }

.goal { left: 690px; top: -6px; width: 164px; flex-direction: column; gap: 10px; }
.goal .tile { width: 96px; height: 96px; box-shadow: 0 0 0 6px rgba(109, 224, 81, 0.12), 0 0 40px rgba(109, 224, 81, 0.25); }
.goal b { display: block; font-size: 17px; color: var(--tile-green); margin-bottom: 4px; }
@keyframes climb { from { opacity: 0; transform: translateY(24px); } }
</style>

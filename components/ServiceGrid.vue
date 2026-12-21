<script setup lang="ts">
// Slides 4-5: three large service cards built like the brand's colored tiles (white icon on a solid tile + one-word role).
type Service = { icon: string; name: string; role: string; color: 'blue' | 'purple' | 'green' | 'orange' }
defineProps<{ services: Service[] }>()
</script>

<template>
  <div class="grid">
    <article
      v-for="(s, i) in services"
      :key="s.name"
      class="card"
      :style="{ '--c': `var(--tile-${s.color})`, animationDelay: `${150 + i * 220}ms` }"
    >
      <div class="tile">
        <svg class="deco" viewBox="0 0 100 100" aria-hidden="true">
          <circle v-if="i % 3 === 0" cx="84" cy="16" r="26" />
          <path v-else-if="i % 3 === 1" d="M84 -6L91 9L106 16L91 23L84 38L77 23L62 16L77 9Z" transform="scale(1.4) translate(-26 4)" />
          <g v-else><rect x="52" y="6" width="60" height="16" rx="8" /><rect x="52" y="30" width="60" height="16" rx="8" /></g>
        </svg>
        <span class="idx">0{{ i + 1 }}</span>
        <img :src="`icons/${s.icon}.svg`" alt="" />
      </div>
      <div class="info">
        <p class="role">{{ s.role }}</p>
        <h3>{{ s.name }}</h3>
      </div>
      <i class="bar" />
    </article>
    <svg class="links" viewBox="0 0 854 20" aria-hidden="true">
      <path d="M0 10 H854" />
      <circle r="4"><animateMotion path="M0 10 H854" dur="3.2s" repeatCount="indefinite" /></circle>
    </svg>
  </div>
</template>

<style scoped>
.grid { position: relative; display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; width: 854px; height: 320px; margin-top: 22px; font-family: var(--font-mono); }
.card { position: relative; display: flex; flex-direction: column; background: #0a0a0a; border: 1px solid #2a2a2a; animation: pop 0.6s both cubic-bezier(0.2, 0.9, 0.3, 1.15); }
.tile { position: relative; flex: none; height: 200px; margin: -1px -1px 0; background: var(--c); overflow: hidden; display: grid; place-items: center; }
.deco { position: absolute; inset: 0; width: 100%; height: 100%; fill: rgba(0, 0, 0, 0.18); }
.idx { position: absolute; left: 14px; top: 12px; font-size: 14px; font-weight: 700; color: #000; }
.tile img { position: relative; width: 116px; height: 116px; animation: float 4s ease-in-out infinite; }
.info { padding: 18px 18px 0; }
.role { min-height: 2.6em; margin: 0 0 8px; font-size: 14px; line-height: 1.3; letter-spacing: 0.03em; text-transform: uppercase; color: var(--c); font-weight: 700; }
h3 { margin: 0; font-family: var(--font-display); font-size: 21px; line-height: 1.2; font-weight: 700; color: var(--fg); }
.bar { position: absolute; left: 0; bottom: 0; height: 4px; width: 100%; background: var(--c); transform-origin: left; animation: grow 0.8s 0.9s both ease-out; }
.links { display: none; }
@keyframes pop { from { opacity: 0; transform: translateY(24px) scale(0.96); } }
@keyframes grow { from { transform: scaleX(0); } }
@keyframes float { 50% { transform: translateY(-5px); } }
</style>

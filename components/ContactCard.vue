<script setup lang="ts">
// Slide 26: contact handles on the left, repo QR as a white tile on the right.
const links = [
  { icon: 'img/icon-linkedin.png', label: 'LinkedIn', value: '@kevin-lupera' },
  { icon: 'img/icon-github.png', label: 'GitHub', value: '@kevinlupera' },
]
</script>

<template>
  <div class="contact">
    <section class="who">
      <a v-for="(l, i) in links" :key="l.label" class="row" :style="{ animationDelay: `${150 + i * 150}ms` }">
        <img :src="l.icon" alt="" />
        <span class="label">{{ l.label }}</span>
        <b>{{ l.value }}</b>
      </a>
      <a class="row link" href="https://linktr.ee/kevinlupera" :style="{ animationDelay: '450ms' }">
        <span class="label">Todo</span>
        <b>linktr.ee/kevinlupera</b>
      </a>
    </section>

    <section class="repo">
      <div class="qr"><img :src="'img/qr-repo.png'" alt="QR del repositorio de la demo" /></div>
      <div class="meta">
        <span class="tag">Repo demo</span>
        <a href="https://github.com/kevinlupera/aws-incident-response-security-ecuador-demo.git">github.com/kevinlupera/<br />aws-incident-response-security-ecuador-demo</a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.contact { display: grid; grid-template-columns: 1fr 380px; gap: 40px; width: 854px; height: 340px; margin-top: 22px; font-family: var(--font-mono); }
.who { display: flex; flex-direction: column; justify-content: center; gap: 14px; }
.row {
  display: grid; grid-template-columns: 44px 90px 1fr; align-items: center; height: 64px; padding: 0 16px;
  background: #0a0a0a; border: 1px solid #2a2a2a; border-left: 3px solid var(--tile-blue);
  color: var(--fg); text-decoration: none; animation: rise 0.5s both ease-out;
}
.row img { width: 30px; height: 30px; }
.row.link { grid-template-columns: 134px 1fr; border-left-color: var(--tile-green); }
.label { font-size: 10px; letter-spacing: 0.08em; text-transform: uppercase; color: #8a8a8a; }
.row b { font-size: 17px; }
.row.link b { color: var(--tile-green); }

.repo { display: flex; flex-direction: column; align-items: flex-start; gap: 14px; animation: rise 0.6s 0.3s both ease-out; }
.qr { width: 236px; height: 236px; padding: 10px; background: #fff; box-shadow: 0 0 0 6px rgba(109, 224, 81, 0.15), 14px 14px 0 var(--tile-green); }
.qr img { width: 100%; height: 100%; }
.meta { display: flex; flex-direction: column; gap: 8px; }
.tag { align-self: flex-start; background: var(--tile-green); color: #000; font-weight: 700; font-size: 12px; padding: 4px 8px; }
.meta a { font-size: 11px; line-height: 1.4; color: var(--muted); text-decoration: none; border: 0; }
@keyframes rise { from { opacity: 0; transform: translateY(12px); } }
</style>

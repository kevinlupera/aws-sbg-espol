<script setup lang="ts">
// Slide 10: three log sources feed GuardDuty (radar), ML learns the baseline, an anomaly pops out as a finding.
// Fixed 854x340 canvas so the SVG wires line up with the panels. Resource IDs are illustrative.
const sources = [
  { icon: 'icons/flow-logs.svg', name: 'VPC Flow Logs', sub: 'tráfico de red' },
  { icon: 'icons/cloudtrail.svg', name: 'CloudTrail', sub: 'llamadas a la API' },
  { icon: '', name: 'DNS logs', sub: 'consultas de nombres' },
]
const srcY = (i: number) => 44 + i * 82 + 34 // vertical center of each source chip
// Baseline wave with one spike (the anomaly), drawn in a 190x44 box.
const WAVE = 'M0 30 C 10 22, 20 38, 30 30 S 50 22, 60 30 S 80 38, 90 30 S 105 24, 112 30 L 120 30'
const WAVE_TAIL = 'M120 30 L 128 4 L 136 36 L 144 30 S 160 24, 170 30 S 184 34, 190 30'
</script>

<template>
  <div class="radar">
    <svg class="wires" viewBox="0 0 854 340" aria-hidden="true">
      <path
        v-for="(s, i) in sources"
        :key="i"
        :d="`M196 ${srcY(i)} C 212 ${srcY(i)}, 208 170, 224 170`"
        class="wire"
      />
      <path d="M488 150 L 530 150" class="wire hot" />
      <circle r="3.5" class="packet"><animateMotion path="M158 78 C 190 78, 190 170, 224 170" dur="1.8s" repeatCount="indefinite" /></circle>
      <circle r="3.5" class="packet"><animateMotion path="M158 160 C 190 160, 190 170, 224 170" dur="1.8s" begin="0.6s" repeatCount="indefinite" /></circle>
      <circle r="3.5" class="packet"><animateMotion path="M158 242 C 190 242, 190 170, 224 170" dur="1.8s" begin="1.2s" repeatCount="indefinite" /></circle>
      <circle r="4" class="packet hot"><animateMotion path="M488 150 L 530 150" dur="1.1s" begin="2s" repeatCount="indefinite" /></circle>
    </svg>

    <section class="sources">
      <p class="label">fuentes · sin agentes</p>
      <div v-for="(s, i) in sources" :key="s.name" class="src" :style="{ animationDelay: `${i * 120}ms` }">
        <img v-if="s.icon" :src="s.icon" alt="" />
        <span v-else class="dns">DNS</span>
        <div><b>{{ s.name }}</b><span>{{ s.sub }}</span></div>
      </div>
    </section>

    <section class="gd">
      <header>
        <img :src="'icons/guardduty.svg'" alt="" />
        <b>Amazon GuardDuty</b>
      </header>
      <div class="scope">
        <img :src="'img/art/radar.png'" alt="" />
        <i class="beam" />
        <i class="ping" />
      </div>
      <div class="ml">
        <p class="label ml-label">ML aprende lo normal</p>
        <svg viewBox="0 0 190 44" aria-hidden="true">
          <path d="M0 30 L190 30" class="base" />
          <path :d="WAVE" class="line" />
          <path :d="WAVE_TAIL" class="line spike" />
          <circle cx="128" cy="4" r="3.5" class="dot" />
        </svg>
      </div>
    </section>

    <section class="finding">
      <header>
        <span class="sev">HIGH</span>
        <span class="who">GuardDuty · finding</span>
      </header>
      <b class="type">Backdoor:EC2/C&amp;CActivity.B</b>
      <p class="line1"><i class="ec2"><img :src="'icons/ec2.svg'" alt="" /></i>i-0a1b2c3d4e <em>⇄</em> <u>botnet conocida</u></p>
      <p class="line2">anomalía · nadie escribió una regla</p>
    </section>

    <div class="norules">Sin reglas manuales</div>
  </div>
</template>

<style scoped>
.radar { position: relative; width: 854px; height: 340px; margin-top: 22px; font-family: var(--font-mono); }
.wires { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.wire { fill: none; stroke: #4a4a4a; stroke-width: 1.5; stroke-dasharray: 4 5; animation: flow 1.2s linear infinite; }
.wire.hot { stroke: var(--tile-orange); stroke-width: 2.5; stroke-dasharray: none; animation: none; opacity: 0; animation: show 0.3s 1.9s both; }
.packet { fill: #bdbdbd; }
.packet.hot { fill: var(--tile-orange); filter: drop-shadow(0 0 6px var(--tile-orange)); }
@keyframes flow { to { stroke-dashoffset: -18; } }
@keyframes show { to { opacity: 1; } }
.label { margin: 0; font-size: 14px; letter-spacing: 0.08em; text-transform: uppercase; color: #8a8a8a; }

.sources { position: absolute; left: 0; top: 0; width: 196px; }
.sources .label { height: 34px; line-height: 34px; padding-top: 10px; letter-spacing: 0.04em; white-space: nowrap; }
.src {
  display: flex; align-items: center; gap: 8px; height: 68px; margin-bottom: 14px; padding: 0 9px;
  background: #0d0d0d; border: 1px solid #2a2a2a; border-left: 3px solid var(--tile-blue); animation: rise 0.5s both ease-out;
}
.src img { width: 40px; height: 40px; flex: none; }
.src .dns { flex: none; display: grid; place-items: center; width: 30px; height: 30px; font-size: 14px; font-weight: 700; color: #000; background: var(--tile-blue); }
.src b { display: block; font-size: 14px; color: var(--fg); }
.src div span { display: block; margin-top: 2px; font-size: 14px; line-height: 1.25; color: #8a8a8a; }
@keyframes rise { from { opacity: 0; transform: translateX(-14px); } }

.gd {
  position: absolute; left: 224px; top: 0; width: 264px; height: 340px; display: flex; flex-direction: column;
  background: #0a0a0a; border: 1px solid #2a2a2a; animation: fade 0.6s 0.3s both;
}
.gd::before { content: ''; position: absolute; left: -1px; top: -1px; width: 46px; height: 4px; background: var(--tile-blue); }
.gd header { display: flex; align-items: center; gap: 10px; padding: 12px 14px 8px; }
.gd header img { width: 48px; height: 48px; }
.gd header b { font-size: 15px; color: var(--fg); }
.scope { position: relative; flex: 1; margin: 0 14px; min-height: 0; overflow: hidden; background: #0f161d; }
.scope img { width: 100%; height: 100%; object-fit: contain; }
.beam { position: absolute; left: 0; right: 0; top: 0; height: 36px; background: linear-gradient(180deg, transparent, rgba(34, 211, 238, 0.22), transparent); animation: sweep 3s ease-in-out infinite; }
.ping { position: absolute; left: 62%; top: 58%; width: 18px; height: 18px; margin: -9px 0 0 -9px; border: 2px solid #ff3da6; border-radius: 50%; animation: ping 1.8s 1.4s ease-out infinite both; }
@keyframes sweep { 0%, 100% { transform: translateY(-36px); } 50% { transform: translateY(190px); } }
@keyframes ping { from { transform: scale(0.6); opacity: 1; } to { transform: scale(3.2); opacity: 0; } }
.ml { padding: 8px 14px 12px; }
.ml-label { color: var(--tile-green); margin-bottom: 2px; }
.ml svg { display: block; width: 100%; height: 44px; overflow: visible; }
.base { stroke: #333; stroke-dasharray: 3 3; fill: none; }
.line { fill: none; stroke: var(--tile-green); stroke-width: 1.8; stroke-dasharray: 400; stroke-dashoffset: 400; animation: draw 1.4s 0.8s forwards ease-out; }
.line.spike { stroke: var(--tile-orange); animation-delay: 1.9s; animation-duration: 0.5s; }
.dot { fill: var(--tile-orange); opacity: 0; animation: show 0.2s 2.3s forwards; }
@keyframes draw { to { stroke-dashoffset: 0; } }
@keyframes fade { from { opacity: 0; } }

.finding {
  position: absolute; left: 530px; top: 30px; width: 324px; padding: 14px 16px;
  background: linear-gradient(135deg, rgba(255, 106, 21, 0.2), #0d0d0d 65%); border: 1px solid var(--tile-orange);
  box-shadow: 0 0 40px rgba(255, 106, 21, 0.18); animation: pop 0.5s 1.9s both cubic-bezier(0.2, 0.9, 0.3, 1.3);
}
.finding header { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; }
.sev { font-size: 14px; font-weight: 700; padding: 2px 7px; color: #000; background: var(--tile-orange); }
.who { font-size: 14px; letter-spacing: 0.08em; text-transform: uppercase; color: #8a8a8a; }
.type { display: block; font-size: 15px; line-height: 1.25; color: var(--fg); margin-bottom: 12px; }
.line1 { display: flex; align-items: center; gap: 8px; margin: 0 0 8px; font-size: 14px; color: var(--muted); }
.line1 .ec2 { display: grid; place-items: center; width: 26px; height: 26px; background: var(--tile-orange); }
.line1 .ec2 img { width: 28px; height: 28px; }
.line1 em { font-style: normal; color: var(--tile-orange); }
.line1 u { text-decoration: none; color: var(--tile-orange); font-weight: 700; }
.line2 { margin: 0; font-size: 14px; letter-spacing: 0.06em; text-transform: uppercase; color: #8a8a8a; }
@keyframes pop { from { opacity: 0; transform: scale(0.85) translateY(10px); } }

.norules {
  position: absolute; left: 530px; top: 250px; padding: 9px 14px; font-size: 16px; font-weight: 700; color: #000; background: var(--tile-green);
  animation: rise2 0.5s 2.2s both ease-out;
}
@keyframes rise2 { from { opacity: 0; transform: translateY(8px); } }
</style>

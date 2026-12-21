<script setup lang="ts">
// Slide 11: messy signals from many tools are normalized into one ASFF finding; compliance chips below.
// Fixed 854x340 canvas. Field values are illustrative but use real ASFF field names.
const signals = [
  { name: 'GuardDuty', fmt: '{json}', icon: 'icons/guardduty.svg', rot: -2 },
  { name: 'Tercero A', fmt: 'syslog', icon: '', rot: 1.5 },
  { name: 'Tercero B', fmt: 'CEF', icon: '', rot: -1 },
  { name: 'Tercero C', fmt: 'JSON', icon: '', rot: 2 },
]
const sy = (i: number) => 38 + i * 62 + 25
</script>

<template>
  <div class="hub">
    <svg class="wires" viewBox="0 0 854 340" aria-hidden="true">
      <path v-for="(s, i) in signals" :key="i" :d="`M200 ${sy(i)} C 235 ${sy(i)}, 240 120, 272 120`" class="wire" />
      <path d="M462 292 C 480 292, 484 130, 500 130" class="wire ok" />
      <circle r="4" class="packet"><animateMotion path="M462 292 C 480 292, 484 130, 500 130" dur="1.6s" begin="1.2s" repeatCount="indefinite" /></circle>
    </svg>

    <section class="in">
      <p class="label">señales distintas</p>
      <div v-for="(s, i) in signals" :key="s.name" class="sig" :class="{ gd: i === 0 }" :style="{ animationDelay: `${i * 110}ms`, transform: `rotate(${s.rot}deg)` }">
        <img v-if="s.icon" :src="s.icon" alt="" />
        <span v-else class="q">?</span>
        <b>{{ s.name }}</b><em>{{ s.fmt }}</em>
      </div>
    </section>

    <div class="art"><img :src="'img/art/funnel.png'" alt="" /></div>

    <section class="asff">
      <header>
        <img :src="'icons/security-hub.svg'" alt="" />
        <div><b>AWS Security Hub</b><span>un solo formato · ASFF</span></div>
      </header>
      <pre><span class="p">{</span>
  <span class="k">"SchemaVersion"</span>: <span class="s">"2018-10-08"</span>,
  <span class="k">"Types"</span>: [
    <span class="s">"TTPs/Command and Control"</span>],
  <span class="k">"Severity"</span>: { <span class="k">"Label"</span>: <span class="hl">"CRITICAL"</span> },
  <span class="k">"Resources"</span>: [{
    <span class="k">"Type"</span>: <span class="s">"AwsEc2Instance"</span> }]
<span class="p">}</span></pre>
      <div class="scan" />
    </section>

    <div class="chip c1"><i>✓</i>CIS Benchmark</div>
    <div class="chip c2"><i>✓</i>LOPDP por diseño</div>
  </div>
</template>

<style scoped>
.hub { position: relative; width: 854px; height: 340px; margin-top: 22px; font-family: var(--font-mono); }
.wires { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.wire { fill: none; stroke: #4a4a4a; stroke-width: 1.5; stroke-dasharray: 4 5; animation: flow 1.2s linear infinite; }
.wire.ok { stroke: var(--tile-purple); stroke-width: 2; }
.packet { fill: var(--tile-purple); filter: drop-shadow(0 0 6px var(--tile-purple)); }
@keyframes flow { to { stroke-dashoffset: -18; } }
.label { margin: 0; font-size: 14px; letter-spacing: 0.08em; text-transform: uppercase; color: #8a8a8a; }

.in { position: absolute; left: 0; top: 0; width: 200px; }
.in .label { height: 38px; line-height: 38px; padding-top: 6px; }
.sig {
  display: flex; align-items: center; gap: 8px; height: 50px; margin-bottom: 12px; padding: 0 10px;
  background: #0d0d0d; border: 1px dashed #4a4a4a; animation: rise 0.5s both ease-out;
}
.sig.gd { border: 1px solid #2a2a2a; border-left: 3px solid var(--tile-blue); }
.sig img { width: 34px; height: 34px; }
.q { display: grid; place-items: center; width: 26px; height: 26px; font-weight: 700; color: #000; background: #8a8a8a; }
.sig b { font-size: 14px; color: var(--fg); }
.sig em { margin-left: auto; white-space: nowrap; font-style: normal; font-size: 14px; color: #8a8a8a; }
@keyframes rise { from { opacity: 0; transform: translateX(-14px) rotate(0); } }

.art { position: absolute; left: 262px; top: 0; width: 200px; height: 340px; display: grid; place-items: center; background: #0f161d; border: 1px solid #2a2a2a; animation: fade 0.6s 0.4s both; }
.art img { width: 100%; height: 100%; object-fit: contain; }
@keyframes fade { from { opacity: 0; } }

.asff {
  position: absolute; left: 500px; top: 8px; width: 354px; height: 236px; overflow: hidden;
  background: #070707; border: 1px solid var(--tile-purple);
  box-shadow: 0 0 0 4px rgba(177, 92, 255, 0.08), 0 0 40px rgba(177, 92, 255, 0.12); animation: pop 0.6s 1s both cubic-bezier(0.2, 0.9, 0.3, 1.2);
}
.asff header { display: flex; align-items: center; gap: 10px; padding: 8px 14px; border-bottom: 1px solid #2d1a44; }
.asff header img { width: 40px; height: 40px; }
.asff header b { display: block; font-size: 15px; color: var(--fg); }
.asff header span { font-size: 14px; color: var(--tile-purple); }
.asff pre { margin: 0; padding: 10px 14px; font-size: 14px; line-height: 1.4; color: var(--muted); background: transparent; }
.k { color: #7cc4ff; } .s { color: var(--fg); } .p { color: #8a8a8a; }
.hl { color: #000; background: var(--tile-orange); padding: 0 3px; font-weight: 700; }
.scan { position: absolute; left: 0; right: 0; top: 50px; height: 36px; background: linear-gradient(180deg, transparent, rgba(177, 92, 255, 0.16), transparent); animation: scan 2.8s ease-in-out infinite; }
@keyframes scan { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(130px); } }
@keyframes pop { from { opacity: 0; transform: scale(0.94) translateY(8px); } }

.chip {
  position: absolute; top: 268px; display: flex; align-items: center; gap: 8px; height: 40px; padding: 0 14px;
  white-space: nowrap; font-size: 14px; font-weight: 700; color: var(--fg); background: #0d0d0d; border: 1px solid var(--tile-green); animation: rise2 0.5s both ease-out;
}
.chip i { font-style: normal; display: grid; place-items: center; width: 20px; height: 20px; color: #000; background: var(--tile-green); font-size: 14px; }
.c1 { left: 500px; animation-delay: 1.7s; }
.c2 { left: 660px; animation-delay: 1.95s; }
@keyframes rise2 { from { opacity: 0; transform: translateY(10px); } }
</style>

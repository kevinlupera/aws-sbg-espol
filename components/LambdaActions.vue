<script setup lang="ts">
// Slide 13: EventBridge triggers Lambda, which fans out into three containment actions with before -> after state.
// Fixed 854x340 canvas. Resource IDs are illustrative.
const actions = [
  { n: '01', title: 'Aislar', what: 'EC2', art: 'act-isolate', color: 'orange', before: 'sg-0f3a9c', after: 'quarantine_sg' },
  { n: '02', title: 'Bloquear', what: 'IAM', art: 'act-block', color: 'purple', before: 'Access key · Active', after: 'Inactive' },
  { n: '03', title: 'Proteger', what: 'S3', art: 'act-protect', color: 'green', before: 'Bucket público', after: 'Acceso bloqueado' },
]
const cy = (i: number) => 52 + i * 118
</script>

<template>
  <div class="la">
    <svg class="wires" viewBox="0 0 854 340" aria-hidden="true">
      <path v-for="(a, i) in actions" :key="i" :d="`M226 170 C 252 170, 244 ${cy(i)}, 274 ${cy(i)}`" class="wire" :class="a.color" />
      <circle v-for="(a, i) in actions" :key="`p${i}`" r="3.5" :class="['packet', a.color]">
        <animateMotion :path="`M226 170 C 252 170, 244 ${cy(i)}, 274 ${cy(i)}`" dur="1.4s" :begin="`${0.9 + i * 0.3}s`" repeatCount="indefinite" />
      </circle>
    </svg>

    <section class="trigger">
      <img :src="'icons/eventbridge.svg'" alt="" />
      <div><b>EventBridge</b><span>da la orden</span></div>
    </section>

    <section class="fn">
      <header>
        <img :src="'icons/lambda.svg'" alt="" />
        <div><b>AWS Lambda</b><span class="ms">milisegundos</span></div>
      </header>
      <div class="robot"><img :src="'img/art/robot.png'" alt="" /></div>
    </section>

    <section v-for="(a, i) in actions" :key="a.n" class="act" :class="a.color" :style="{ top: `${i * 118}px`, animationDelay: `${600 + i * 260}ms` }">
      <img class="art" :src="`img/art/${a.art}.png`" alt="" />
      <div class="head">
        <span class="n">{{ a.n }}</span>
        <h3>{{ a.title }} <i>{{ a.what }}</i></h3>
      </div>
      <div class="state">
        <span class="was">{{ a.before }}</span>
        <i class="arrow">→</i>
        <span class="now" :style="{ animationDelay: `${1300 + i * 260}ms` }">{{ a.after }}</span>
      </div>
    </section>
  </div>
</template>

<style scoped>
.la { position: relative; width: 854px; height: 340px; margin-top: 22px; font-family: var(--font-mono); }
.wires { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.wire { fill: none; stroke-width: 1.5; stroke-dasharray: 4 5; animation: flow 1.2s linear infinite; }
.wire.orange { stroke: var(--tile-orange); } .wire.purple { stroke: var(--tile-purple); } .wire.green { stroke: var(--tile-green); }
.packet.orange { fill: var(--tile-orange); } .packet.purple { fill: var(--tile-purple); } .packet.green { fill: var(--tile-green); }
@keyframes flow { to { stroke-dashoffset: -18; } }

.trigger {
  position: absolute; left: 0; top: 0; width: 226px; height: 56px; display: flex; align-items: center; gap: 10px; padding: 0 12px;
  background: #0d0d0d; border: 1px solid #2a2a2a; border-left: 3px solid var(--tile-green); animation: rise 0.5s both ease-out;
}
.trigger img { width: 44px; height: 44px; }
.trigger b { display: block; font-size: 14px; color: var(--fg); }
.trigger span { font-size: 14px; color: #8a8a8a; }
.fn {
  position: absolute; left: 0; top: 76px; width: 226px; height: 264px; display: flex; flex-direction: column;
  background: #0a0a0a; border: 1px solid var(--tile-orange); box-shadow: 0 0 0 4px rgba(255, 106, 21, 0.07), 0 0 36px rgba(255, 106, 21, 0.14);
  animation: rise 0.5s 0.2s both ease-out;
}
.fn header { display: flex; align-items: center; gap: 10px; padding: 12px; border-bottom: 1px solid #3a1f0e; }
.fn header img { width: 54px; height: 54px; }
.fn header b { display: block; font-size: 16px; color: var(--fg); }
.ms { display: inline-block; margin-top: 3px; padding: 1px 6px; font-size: 14px; font-weight: 700; color: #000; background: var(--tile-orange); animation: blink 1.6s 1s ease-in-out infinite; }
@keyframes blink { 50% { opacity: 0.55; } }
.robot { flex: 1; min-height: 0; margin: 10px; display: grid; place-items: center; background: #0f161d; }
.robot img { width: 100%; height: 100%; object-fit: contain; }

.act {
  position: absolute; left: 274px; width: 580px; height: 104px; padding: 0 18px 0 12px; display: grid; grid-template-columns: 96px 1fr; grid-template-rows: auto auto;
  align-content: center; column-gap: 14px; row-gap: 10px; background: #0a0a0a; border: 1px solid #2a2a2a; animation: rise 0.5s both ease-out;
}
.act::before { content: ''; position: absolute; left: -1px; top: -1px; width: 46px; height: 4px; }
.act.orange::before { background: var(--tile-orange); } .act.purple::before { background: var(--tile-purple); } .act.green::before { background: var(--tile-green); }
.art { grid-row: 1 / 3; width: 96px; height: 88px; object-fit: contain; align-self: center; }
.head { display: flex; align-items: baseline; gap: 10px; }
.n { font-size: 14px; font-weight: 700; color: #8a8a8a; }
h3 { margin: 0; font-family: var(--font-display); font-size: 20px; color: var(--fg); }
h3 i { font-style: normal; font-size: 14px; color: #8a8a8a; margin-left: 4px; }
.state { display: flex; align-items: center; gap: 12px; font-size: 14px; }
.was { padding: 5px 10px; color: #8a8a8a; background: #000; border: 1px dashed #4a4a4a; text-decoration: line-through; text-decoration-color: #555; }
.arrow { font-style: normal; font-size: 18px; color: #8a8a8a; }
.now { padding: 5px 10px; font-weight: 700; color: #000; animation: flip 0.5s both cubic-bezier(0.2, 0.9, 0.3, 1.3); }
.orange .now { background: var(--tile-orange); } .purple .now { background: var(--tile-purple); } .green .now { background: var(--tile-green); }
@keyframes flip { from { opacity: 0; transform: scale(0.6) rotateX(90deg); } }
@keyframes rise { from { opacity: 0; transform: translateY(12px); } }
</style>

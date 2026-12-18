<script setup lang="ts">
// Slide 14: Lambda -> SNS -> Slack message with context, plus a night timeline. Statement closes the talk's loop.
// Account, region and action come from the original slide; the resource ID is illustrative.
const fields = [
  { k: 'Cuenta', v: '123456789' },
  { k: 'Región', v: 'us-east-1' },
  { k: 'Acción', v: 'instancia aislada' },
]
</script>

<template>
  <div class="sn">
    <svg class="wires" viewBox="0 0 854 340" aria-hidden="true">
      <path d="M74 38 L 168 38" class="wire" />
      <path d="M232 38 L 282 38" class="wire" />
      <circle r="3.5" class="packet"><animateMotion path="M74 38 L 168 38" dur="1.3s" begin="0.8s" repeatCount="indefinite" /></circle>
      <circle r="3.5" class="packet"><animateMotion path="M232 38 L 282 38" dur="0.9s" begin="1.2s" repeatCount="indefinite" /></circle>
    </svg>

    <div class="node n1"><img :src="'icons/lambda.svg'" alt="" /><span>Lambda</span></div>
    <div class="node n2"><img :src="'icons/sns.svg'" alt="" /><span>Amazon SNS</span></div>

    <div class="phone"><img :src="'img/art/phone.png'" alt="" /></div>

    <section class="slack">
      <header>
        <span class="app"><img :src="'icons/sns.svg'" alt="" /></span>
        <b>Alertas de Seguridad AWS</b><em>APP</em><time>3:00 AM</time>
        <span class="chan">#security-alerts</span>
      </header>
      <div class="body">
        <i class="bar" />
        <div>
          <h3>Alerta crítica resuelta</h3>
          <code>Backdoor:EC2/C&amp;CActivity.B · i-0a1b2c3d4e</code>
          <div class="fields">
            <div v-for="f in fields" :key="f.k"><span>{{ f.k }}</span><b>{{ f.v }}</b></div>
          </div>
        </div>
      </div>
    </section>

    <section class="time">
      <p class="label">esa noche</p>
      <div class="track">
        <i class="fill" />
        <div class="ev ev-a"><span class="dot" /><b>3:00:01 AM</b><em>bloqueado</em></div>
        <div class="ev ev-b"><span class="dot" /><b>8:00 AM</b><em>lo lees</em></div>
      </div>
    </section>

    <div class="stmt"><span>Supervisor,</span><span class="hl">no bombero.</span></div>
  </div>
</template>

<style scoped>
.sn { position: relative; width: 854px; height: 340px; margin-top: 22px; font-family: var(--font-mono); }
.wires { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.wire { fill: none; stroke: var(--tile-orange); stroke-width: 1.5; stroke-dasharray: 4 5; animation: flow 1.2s linear infinite; }
.packet { fill: var(--tile-orange); filter: drop-shadow(0 0 6px var(--tile-orange)); }
@keyframes flow { to { stroke-dashoffset: -18; } }
.label { margin: 0 0 8px; font-size: 14px; letter-spacing: 0.08em; text-transform: uppercase; color: #8a8a8a; }

.node { position: absolute; top: 0; width: 76px; height: 76px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px; background: #0d0d0d; border: 1px solid #2a2a2a; animation: rise 0.5s both ease-out; }
.node img { width: 48px; height: 48px; }
.node span { font-size: 14px; color: var(--muted); }
.n1 { left: 0; } .n2 { left: 136px; width: 96px; animation-delay: 0.2s; }
.n2 span { font-size: 14px; }
.phone { position: absolute; left: 0; top: 96px; width: 232px; height: 82px; display: grid; place-items: center; background: #0f161d; border: 1px solid #2a2a2a; animation: rise 0.5s 0.4s both ease-out; }
.phone img { width: 100%; height: 100%; object-fit: contain; }

.slack {
  position: absolute; left: 282px; top: 0; width: 572px; height: 178px; background: #1a1d21; border: 1px solid #2a2a2a;
  font-family: var(--font-body); animation: pop 0.6s 1.2s both cubic-bezier(0.2, 0.9, 0.3, 1.2);
}
.slack header { display: flex; align-items: center; gap: 8px; padding: 10px 14px 0; }
.app { display: grid; place-items: center; width: 30px; height: 30px; font-size: 16px; background: #2b2f36; border-radius: 6px; }
.slack header b { font-size: 14px; color: #fff; }
.slack header em { font-style: normal; font-size: 14px; font-weight: 700; padding: 1px 4px; color: #aaa; background: #2f333a; border-radius: 3px; }
.slack header time { font-size: 14px; color: #8a8f98; }
.chan { margin-left: auto; font-family: var(--font-mono); font-size: 14px; color: #7cc4ff; }
.body { display: flex; gap: 10px; padding: 8px 14px 0 54px; }
.bar { flex: none; width: 4px; background: var(--tile-green); }
.body h3 { margin: 0 0 4px; font-size: 17px; color: #fff; }
.body code { display: block; font-size: 14px; color: #bdbdbd; background: transparent; padding: 0; margin-bottom: 12px; }
.fields { display: grid; grid-template-columns: repeat(3, auto); gap: 24px; }
.fields span { display: block; font-size: 14px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #8a8f98; margin-bottom: 3px; }
.fields b { font-size: 14px; color: #fff; }

.time { position: absolute; left: 0; top: 214px; width: 560px; }
.track { position: relative; height: 80px; }
.track::before { content: ''; position: absolute; left: 0; right: 0; top: 11px; height: 2px; background: repeating-linear-gradient(90deg, #3a3a3a 0 6px, transparent 6px 12px); }
.fill { position: absolute; left: 0; top: 10px; height: 4px; width: 0; background: linear-gradient(90deg, var(--tile-green), var(--tile-blue)); animation: grow 1s 2s forwards ease-out; }
@keyframes grow { to { width: 100%; } }
.ev { position: absolute; top: 0; animation: rise 0.5s both ease-out; }
.ev .dot { display: block; width: 24px; height: 24px; border-radius: 50%; border: 3px solid #000; }
.ev b { display: block; margin-top: 10px; font-size: 18px; color: var(--fg); }
.ev em { font-style: normal; font-size: 14px; }
.ev.ev-a { left: 0; animation-delay: 1.6s; } .ev.ev-a .dot { background: var(--tile-green); } .ev.ev-a em { color: var(--tile-green); }
.ev.ev-b { right: 0; text-align: right; animation-delay: 2.3s; } .ev.ev-b .dot { margin-left: auto; background: var(--tile-blue); } .ev.ev-b em { color: var(--tile-blue); }

.stmt { position: absolute; left: 600px; top: 212px; width: 254px; display: flex; flex-direction: column; gap: 4px; font-family: var(--font-display); font-size: 24px; font-weight: 700; color: var(--fg); animation: rise 0.5s 2.2s both ease-out; }
.stmt .hl { align-self: flex-start; padding: 2px 8px; color: #000; background: var(--tile-green); }
@keyframes rise { from { opacity: 0; transform: translateY(12px); } }
@keyframes pop { from { opacity: 0; transform: scale(0.94) translateY(8px); } }
.app img { width: 100%; height: 100%; object-fit: contain; }
</style>

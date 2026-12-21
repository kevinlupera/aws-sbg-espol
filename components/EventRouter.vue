<script setup lang="ts">
// Slide 12: Security Hub findings stream in, the EventBridge rule routes HIGH/CRITICAL to Lambda and the rest to S3.
// Fixed 854x350 canvas so the SVG connectors line up with the cards (inbox 0-236, rule 266-596, targets 626-854).
const findings = [
  { sev: 'CRITICAL', type: 'Backdoor:EC2/C&CActivity.B', hot: true },
  { sev: 'LOW', type: 'Recon:EC2/PortProbeUnprotectedPort', hot: false },
  { sev: 'HIGH', type: 'CryptoCurrency:EC2/BitcoinTool.B', hot: true },
  { sev: 'INFO', type: 'Policy:S3/BucketBlockPublicAccessDisabled', hot: false },
  { sev: 'HIGH', type: 'UnauthorizedAccess:IAMUser/MaliciousIPCaller', hot: true },
  { sev: 'LOW', type: 'Recon:IAMUser/UserPermissions', hot: false },
]
const chipY = (i: number) => 44 + i * 46 + 17 // vertical center of each chip
const RULE_IN = { x: 266, y: 185 }
const HOT_OUT = 'M596 150 C 616 150, 606 95, 626 95'
const COLD_OUT = 'M596 220 C 616 220, 606 268, 626 268'
</script>

<template>
  <div class="router">
    <svg class="wires" viewBox="0 0 854 350" aria-hidden="true">
      <path
        v-for="(f, i) in findings"
        :key="i"
        :d="`M236 ${chipY(i)} C 254 ${chipY(i)}, 250 ${RULE_IN.y}, ${RULE_IN.x} ${RULE_IN.y}`"
        :class="['wire', f.hot ? 'hot' : 'cold']"
      />
      <path :d="HOT_OUT" class="wire hot thick" />
      <path :d="COLD_OUT" class="wire cold thick" />
      <circle r="4" class="packet hot"><animateMotion :path="HOT_OUT" dur="1.4s" repeatCount="indefinite" /></circle>
      <circle r="3" class="packet cold"><animateMotion :path="COLD_OUT" dur="2.8s" repeatCount="indefinite" /></circle>
    </svg>

    <section class="inbox">
      <p class="label">security-hub › findings</p>
      <div v-for="(f, i) in findings" :key="i" class="chip" :class="{ hot: f.hot }" :style="{ animationDelay: `${i * 90}ms` }">
        <span class="sev">{{ f.sev }}</span>
        <span class="type">{{ f.type }}</span>
      </div>
    </section>

    <section class="rule">
      <header>
        <img :src="'icons/eventbridge.svg'" alt="" />
        <div><b>EventBridge</b><span>regla en tiempo real</span></div>
      </header>
      <pre><span class="p">{</span>
  <span class="k">"source"</span>: [<span class="s">"aws.securityhub"</span>],
  <span class="k">"detail"</span>: { <span class="k">"findings"</span>: {
    <span class="k">"Severity"</span>: {
      <span class="k">"Label"</span>: [<span class="hl">"HIGH"</span>, <span class="hl">"CRITICAL"</span>]
    }
  } }
<span class="p">}</span></pre>
      <div class="scan" />
      <footer>
        <span class="m hot">✓ match → Lambda</span>
        <span class="m">✗ resto → S3</span>
      </footer>
    </section>

    <section class="target hot">
      <img :src="'icons/lambda.svg'" alt="" />
      <div>
        <p class="lane">alta · crítica</p>
        <b>Disparar la cura</b>
        <span>Lambda<br />isolate-resource</span>
      </div>
    </section>
    <section class="target cold">
      <img :src="'icons/s3.svg'" alt="" />
      <div>
        <p class="lane">baja · info</p>
        <b>Guardar log</b>
        <span>Amazon S3</span>
      </div>
    </section>
  </div>
</template>

<style scoped>
.router { position: relative; width: 854px; height: 350px; margin-top: 22px; font-family: var(--font-mono); }
.wires { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.wire { fill: none; stroke-width: 1.5; stroke-dasharray: 4 5; animation: flow 1.2s linear infinite; }
.wire.hot { stroke: var(--tile-orange); }
.wire.cold { stroke: #4a4a4a; animation-duration: 3s; }
.wire.thick { stroke-width: 2.5; stroke-dasharray: none; animation: none; }
.packet.hot { fill: var(--tile-orange); filter: drop-shadow(0 0 6px var(--tile-orange)); }
.packet.cold { fill: #8a8a8a; }
@keyframes flow { to { stroke-dashoffset: -18; } }

.label, .lane { margin: 0; font-size: 14px; letter-spacing: 0.08em; text-transform: uppercase; color: #8a8a8a; }

.inbox { position: absolute; left: 0; top: 0; width: 236px; }
.inbox .label { height: 34px; line-height: 34px; }
.chip {
  display: flex; align-items: center; gap: 8px; height: 34px; margin-bottom: 12px; padding: 0 8px;
  background: #0d0d0d; border: 1px solid #2a2a2a; border-left: 3px solid #4a4a4a;
  animation: rise 0.5s both ease-out;
}
.chip.hot { border-left-color: var(--tile-orange); background: linear-gradient(90deg, rgba(255, 106, 21, 0.12), #0d0d0d 60%); }
.sev { flex: none; width: 76px; font-size: 14px; font-weight: 700; color: #8a8a8a; }
.chip.hot .sev { color: var(--tile-orange); }
.type { font-size: 14px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
@keyframes rise { from { opacity: 0; transform: translateX(-14px); } }

.rule {
  position: absolute; left: 266px; top: 22px; width: 330px; height: 306px; overflow: hidden;
  background: #070707; border: 1px solid var(--tile-green);
  box-shadow: 0 0 0 4px rgba(109, 224, 81, 0.08), 0 0 40px rgba(109, 224, 81, 0.12);
}
.rule header { display: flex; align-items: center; gap: 10px; padding: 12px 14px; border-bottom: 1px solid #1f3a18; }
.rule header img { width: 44px; height: 44px; }
.rule header b { display: block; font-size: 15px; color: var(--fg); }
.rule header span { font-size: 14px; color: var(--tile-green); }
.rule footer { position: absolute; left: 0; right: 0; bottom: 0; display: flex; justify-content: space-between; padding: 10px 14px; border-top: 1px solid #1f3a18; font-size: 14px; color: #8a8a8a; }
.m.hot { color: var(--tile-orange); }
.rule pre { margin: 0; padding: 12px; font-size: 14px; line-height: 1.45; color: var(--muted); background: transparent; }
.k { color: #7cc4ff; }
.s { color: var(--fg); }
.p { color: #8a8a8a; }
.hl { color: #000; background: var(--tile-orange); padding: 0 3px; font-weight: 700; }
.scan {
  position: absolute; left: 0; right: 0; height: 40px; top: 60px;
  background: linear-gradient(180deg, transparent, rgba(109, 224, 81, 0.14), transparent);
  animation: scan 2.6s ease-in-out infinite;
}
@keyframes scan { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(200px); } }

.target {
  position: absolute; left: 626px; width: 228px; height: 118px; padding: 12px;
  display: flex; gap: 10px; align-items: center; background: #0d0d0d; border: 1px solid #3a3a3a;
}
.target.hot { top: 36px; border-color: var(--tile-orange); background: linear-gradient(135deg, rgba(255, 106, 21, 0.22), #0d0d0d 70%); }
.target.cold { top: 209px; }
.target img { width: 48px; height: 48px; flex: none; }
.target b { display: block; font-size: 14px; line-height: 1.2; margin: 4px 0 3px; color: var(--fg); }
.target span { display: block; font-size: 14px; line-height: 1.35; color: var(--muted); }
.target.hot .lane { color: var(--tile-orange); }
</style>

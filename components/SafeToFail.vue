<script setup lang="ts">
// Slide 17: two safe-to-fail controls as operator UI — a dry-run console and a tag-based allowlist.
// Resource IDs and bucket names are illustrative.
const log = [
  { t: '$', c: 'isolate-resource --finding Backdoor:EC2/C&CActivity.B', k: 'cmd' },
  { t: '→', c: 'target   i-0a1b2c3d4e (EC2)', k: '' },
  { t: '→', c: 'action   mover a quarantine_sg', k: '' },
  { t: '!', c: 'DRY_RUN  acción simulada, nada cambió', k: 'warn' },
  { t: '✓', c: 'alerta   enviada a #security-alerts', k: 'ok' },
]
const rule = "if tags.get('PublicAccessAllowed') == 'True':\n    skip()"
const buckets = [
  { name: 'marketing-public-site', tag: 'PublicAccessAllowed: True', verdict: 'SKIP', ok: true },
  { name: 'customer-data-prod', tag: 'sin tag de excepción', verdict: 'REMEDIATE', ok: false },
]
</script>

<template>
  <div class="s2f">
    <section class="panel notify">
      <header>
        <span class="idx">01</span>
        <h3>Solo notificar</h3>
        <div class="toggle" role="img" aria-label="DRY_RUN activado"><span>DRY_RUN</span><i /></div>
      </header>
      <div class="term">
        <div class="bar"><i /><i /><i /><span>lambda · logs</span></div>
        <p v-for="(l, i) in log" :key="i" :class="l.k" :style="{ animationDelay: `${300 + i * 260}ms` }">
          <b>{{ l.t }}</b>{{ l.c }}
        </p>
      </div>
      <footer>Valida la lógica antes de bloquear en producción</footer>
    </section>

    <section class="panel allow">
      <header>
        <span class="idx">02</span>
        <h3>Lista blanca</h3>
        <img :src="'icons/s3.svg'" alt="" />
      </header>
      <div v-for="(b, i) in buckets" :key="b.name" class="bucket" :style="{ animationDelay: `${300 + i * 300}ms` }">
        <div class="meta">
          <b>{{ b.name }}</b>
          <span class="tag" :class="{ none: !b.ok }">{{ b.tag }}</span>
        </div>
        <span class="stamp" :class="b.ok ? 'skip' : 'fix'">{{ b.verdict }}</span>
      </div>
      <code class="rule">{{ rule }}</code>
      <footer>Respeta las excepciones legítimas con Tags</footer>
    </section>
  </div>
</template>

<style scoped>
.s2f { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 22px; width: 854px; height: 340px; margin-top: 22px; }
.panel { position: relative; display: flex; flex-direction: column; padding: 16px 18px; background: #0a0a0a; border: 1px solid #2a2a2a; }
.panel::before { content: ''; position: absolute; left: -1px; top: -1px; width: 46px; height: 4px; }
.notify::before { background: var(--tile-purple); }
.allow::before { background: var(--tile-green); }
header { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
.idx { font-family: var(--font-mono); font-weight: 700; font-size: 14px; color: #8a8a8a; }
h3 { margin: 0; flex: 1; font-family: var(--font-display); font-size: 20px; font-weight: 700; color: var(--fg); }
header img { width: 40px; height: 40px; }
footer { margin-top: auto; padding-top: 10px; border-top: 1px dashed #2a2a2a; font-size: 14px; color: var(--muted); }

.toggle { display: flex; align-items: center; gap: 8px; font-family: var(--font-mono); font-size: 14px; font-weight: 700; color: var(--tile-purple); }
.toggle i { position: relative; width: 34px; height: 18px; border-radius: 9px; background: var(--tile-purple); }
.toggle i::after { content: ''; position: absolute; right: 2px; top: 2px; width: 14px; height: 14px; border-radius: 50%; background: #000; }

.term { flex: 1; background: #000; border: 1px solid #262626; font-family: var(--font-mono); font-size: 14px; }
.bar { display: flex; align-items: center; gap: 5px; padding: 7px 10px; border-bottom: 1px solid #1c1c1c; }
.bar i { width: 7px; height: 7px; border-radius: 50%; background: #333; }
.bar span { margin-left: 8px; font-size: 14px; color: #8a8a8a; text-transform: uppercase; letter-spacing: 0.08em; }
.term p { margin: 0; padding: 4px 12px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; animation: type 0.35s both steps(12); }
.term p b { display: inline-block; width: 16px; color: #8a8a8a; }
.term p.cmd { color: var(--fg); }
.term p.warn { color: #000; background: var(--tile-purple); margin: 6px 0; }
.term p.warn b { color: #000; }
.term p.ok, .term p.ok b { color: var(--tile-green); }
@keyframes type { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }

.bucket {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 10px 12px; margin-bottom: 8px; background: #000; border: 1px solid #262626;
  animation: rise 0.45s both ease-out;
}
.meta { min-width: 0; }
.meta b { display: block; white-space: nowrap; font-family: var(--font-mono); font-size: 14px; color: var(--fg); margin-bottom: 6px; }
.tag { white-space: nowrap; font-family: var(--font-mono); font-size: 14px; padding: 2px 6px; color: #000; background: var(--tile-green); }
.tag.none { color: #8a8a8a; background: transparent; border: 1px dashed #3a3a3a; }
.stamp {
  flex: none; font-family: var(--font-mono); font-weight: 700; font-size: 14px; letter-spacing: 0.08em;
  padding: 6px 9px; transform: rotate(-4deg);
}
.stamp.skip { color: var(--tile-green); border: 2px solid var(--tile-green); }
.stamp.fix { color: #000; background: var(--tile-orange); }
.rule { display: block; white-space: pre; font-family: var(--font-mono); font-size: 14px; color: #7cc4ff; padding: 8px 0 0; background: transparent; }
@keyframes rise { from { opacity: 0; transform: translateY(10px); } }
</style>

<script setup lang="ts">
// Slide 15: Lambda isolate-resource handler as an editor; each of the 3 lines is a "step" with a side label.
// Code lines come from the original diagram (slide-15).
const steps = [
  { n: 1, label: 'Identificar', icon: 'eventbridge', color: 'blue', line: 12 },
  { n: 2, label: 'Aislar', icon: 'ec2', color: 'purple', line: 15 },
  { n: 3, label: 'Reportar', icon: 'sns', color: 'green', line: 18 },
]
</script>

<template>
  <div class="anat">
    <section class="editor">
      <div class="bar"><i /><i /><i /><span>isolate_resource.py</span><em>Python · boto3</em></div>
      <pre class="code"><span class="ln">10</span><span class="kw">def</span> <span class="fn">handler</span>(event, context):
<span class="ln">11</span>    <span class="cm"># receta de 3 pasos</span>
<span class="ln hot c-blue">12</span><span class="row blue">    instance_id = event[<span class="st">'detail'</span>][<span class="st">'...'</span>][<span class="st">'instanceId'</span>]</span>
<span class="ln">13</span>
<span class="ln">14</span>
<span class="ln hot c-purple">15</span><span class="row purple">    ec2.modify_instance_attribute(Groups=[quarantine_sg])</span>
<span class="ln">16</span>
<span class="ln">17</span>
<span class="ln hot c-green">18</span><span class="row green">    <span class="kw">return</span> { <span class="st">'statusCode'</span>: <span class="nm">200</span> }</span></pre>
      <div class="scan" />
    </section>

    <div
      v-for="(s, i) in steps"
      :key="s.n"
      class="label"
      :class="s.color"
      :style="{ top: `${[77, 158, 240][i]}px`, animationDelay: `${500 + i * 350}ms` }"
    >
      <span class="num">{{ s.n }}</span>
      <b>{{ s.label }}</b>
      <img :src="`icons/${s.icon}.svg`" alt="" />
    </div>
  </div>
</template>

<style scoped>
.anat { position: relative; width: 854px; height: 330px; margin-top: 22px; font-family: var(--font-mono); }
.editor { position: absolute; left: 0; top: 0; width: 560px; height: 296px; background: #060606; border: 1px solid #2a2a2a; overflow: hidden; animation: rise 0.5s both ease-out; }
.bar { display: flex; align-items: center; gap: 5px; padding: 9px 12px; border-bottom: 1px solid #1c1c1c; background: #0d0d0d; }
.bar i { width: 8px; height: 8px; border-radius: 50%; background: #333; }
.bar span { margin-left: 10px; font-size: 10px; letter-spacing: 0.08em; text-transform: uppercase; color: #8a8a8a; }
.bar em { margin-left: auto; font-style: normal; font-size: 10px; color: var(--tile-green); }
.code { margin: 0; padding: 14px 0; font-size: 12.5px; line-height: 26px; color: var(--muted); background: transparent; white-space: pre; }
.ln { display: inline-block; width: 38px; padding-right: 14px; text-align: right; color: #4a4a4a; user-select: none; }
.ln.hot.c-blue { color: var(--tile-blue); } .ln.hot.c-purple { color: var(--tile-purple); } .ln.hot.c-green { color: var(--tile-green); }
.row { display: inline-block; padding: 0 12px 0 0; margin-right: -9999px; width: 520px; animation: glow 0.6s both; }
.row.blue { border-left: 3px solid var(--tile-blue); background: rgba(21, 113, 255, 0.14); animation-delay: 0.5s; margin-left: -3px; }
.row.purple { border-left: 3px solid var(--tile-purple); background: rgba(177, 92, 255, 0.14); animation-delay: 0.85s; margin-left: -3px; }
.row.green { border-left: 3px solid var(--tile-green); background: rgba(109, 224, 81, 0.12); animation-delay: 1.2s; margin-left: -3px; }
.kw { color: #ff7ab2; } .fn { color: #7cc4ff; } .st { color: var(--tile-green); } .nm { color: var(--tile-orange); } .cm { color: #6b6b6b; }
.scan { position: absolute; left: 0; right: 0; top: 40px; height: 36px; pointer-events: none; background: linear-gradient(180deg, transparent, rgba(255, 255, 255, 0.05), transparent); animation: scan 4s ease-in-out infinite; }
@keyframes scan { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(240px); } }

.label { position: absolute; left: 592px; width: 262px; height: 62px; display: flex; align-items: center; gap: 12px; padding: 0 14px; background: #0a0a0a; border: 1px solid #2a2a2a; animation: slide 0.5s both ease-out; }
.label::before { content: ''; position: absolute; left: -32px; top: 50%; width: 32px; height: 0; border-top: 2px dashed var(--c); }
.label.blue { --c: var(--tile-blue); } .label.purple { --c: var(--tile-purple); } .label.green { --c: var(--tile-green); }
.label { border-color: var(--c); }
.num { flex: none; width: 28px; height: 28px; display: grid; place-items: center; background: var(--c); color: #000; font-weight: 700; font-size: 14px; }
.label b { flex: 1; font-size: 18px; color: var(--fg); }
.label img { width: 48px; height: 48px; }
@keyframes rise { from { opacity: 0; transform: translateY(12px); } }
@keyframes slide { from { opacity: 0; transform: translateX(-16px); } }
@keyframes glow { from { opacity: 0.2; } }
</style>

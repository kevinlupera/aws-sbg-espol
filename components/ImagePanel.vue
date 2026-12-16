<script setup lang="ts">
// Window-like frame for screenshots and architecture diagrams taken from the original deck.
withDefaults(defineProps<{ src: string; label: string; accent?: 'purple' | 'green' | 'orange' | 'blue'; height?: number }>(), {
  accent: 'green',
  height: 330,
})
</script>

<template>
  <figure class="panel" :style="{ '--a': `var(--tile-${accent})`, height: `${height}px` }">
    <figcaption>
      <i /><i /><i />
      <span>{{ label }}</span>
    </figcaption>
    <div class="view">
      <img :src="src" alt="" />
    </div>
  </figure>
</template>

<style scoped>
.panel {
  position: relative; display: flex; flex-direction: column; width: 854px; margin: 22px 0 0;
  background: #0a0a0a; border: 1px solid #2a2a2a; animation: open 0.6s both cubic-bezier(0.2, 0.9, 0.3, 1);
}
.panel::before { content: ''; position: absolute; left: -1px; top: -1px; width: 46px; height: 4px; background: var(--a); }
figcaption {
  display: flex; align-items: center; gap: 6px; padding: 8px 12px; border-bottom: 1px solid #1c1c1c;
  font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.08em; text-transform: uppercase; color: #8a8a8a;
}
figcaption i { width: 7px; height: 7px; border-radius: 50%; background: #333; }
figcaption span { margin-left: 8px; }
.view {
  position: relative; flex: 1; min-height: 0;
  background-image: radial-gradient(#1a1a1a 1px, transparent 1px); background-size: 16px 16px;
}
.view img { position: absolute; inset: 12px; width: calc(100% - 24px); height: calc(100% - 24px); object-fit: contain; }
@keyframes open { from { opacity: 0; transform: translateY(12px) scale(0.98); } }
</style>

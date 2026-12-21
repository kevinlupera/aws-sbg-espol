<script setup lang="ts">
// Kicker + mono title top-left inside the frame, free content below.
// `organ` adds the immune-system badge (analogy of the talk) at the top-right of the header.
// Optional picture placed with imageBox: [x, y, w, h] on the 960x540 canvas.
import { computed } from 'vue'

const ORGANS: Record<string, { label: string; art?: string; color: string }> = {
  sentidos: { label: 'Los Sentidos', art: 'organ-eye', color: 'blue' },
  cerebro: { label: 'El Cerebro', art: 'organ-brain', color: 'purple' },
  nervioso: { label: 'Sistema nervioso', art: 'organ-nerves', color: 'green' },
  globulos: { label: 'Glóbulos blancos', art: 'organ-shield', color: 'orange' },
  conciencia: { label: 'La Conciencia', art: 'organ-chat', color: 'blue' },
  infeccion: { label: 'La infección', art: 'threat-lock', color: 'orange' },
  vitales: { label: 'Signos vitales', art: 'organ-chat', color: 'green' },
  hipocrates: { label: 'Primum non nocere', color: 'purple' },
  inmunidad: { label: 'Inmunidad digital', art: 'organ-shield', color: 'green' },
}

const props = defineProps<{ kicker?: string; organ?: string; image?: string; imageBox?: [number, number, number, number] }>()
const o = computed(() => (props.organ ? ORGANS[props.organ] : undefined))
</script>

<template>
  <div class="slidev-layout aws-default">
    <div class="content">
      <p v-if="kicker" class="kicker">{{ kicker }}</p>
      <slot />
    </div>
    <div v-if="o" class="organ" :style="{ '--c': `var(--tile-${o.color})` }">
      <img v-if="o.art" :src="`img/art/${o.art}.png`" alt="" />
      <div>
        <span>analogía</span>
        <b>{{ o.label }}</b>
      </div>
    </div>
    <img
      v-if="image && imageBox"
      class="pic"
      :src="image"
      alt=""
      :style="{ left: `${imageBox[0]}px`, top: `${imageBox[1]}px`, width: `${imageBox[2]}px`, height: `${imageBox[3]}px` }"
    />
  </div>
</template>

<style scoped>
.content { position: absolute; left: 78px; top: 56px; right: 28px; bottom: 50px; }
.content :deep(.kicker) { font-size: 14px; margin-bottom: 6px; }
.content :deep(h1) { font-size: 24px; line-height: 1.2; margin: 0; }
.pic { position: absolute; object-fit: contain; }

.organ {
  position: absolute; right: 28px; top: 50px; height: 56px; display: flex; align-items: center; gap: 10px;
  padding: 0 14px 0 6px; background: #0a0a0a; border: 1px solid #2a2a2a; border-left: 3px solid var(--c);
  animation: badge 0.5s both ease-out;
}
.organ img { width: 44px; height: 44px; border-radius: 50%; object-fit: cover; box-shadow: 0 0 0 2px var(--c); }
.organ span { display: block; font-family: var(--font-mono); font-size: 14px; letter-spacing: 0.1em; text-transform: uppercase; color: #8a8a8a; }
.organ b { display: block; font-family: var(--font-mono); font-size: 14px; color: var(--c); white-space: nowrap; }
@keyframes badge { from { opacity: 0; transform: translateX(12px); } }
</style>

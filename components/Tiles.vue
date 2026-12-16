<script setup lang="ts">
// Staircase of colored icon tiles anchored to the bottom-right corner, sitting on the bottom frame line.
// Default pattern copies the reference post (5 cols x 6 rows).
type Icon = 'pills' | 'half' | 'star' | 'dot' | 'dots'
type Tile = { r: number; c: number; color: 'purple' | 'green' | 'orange' | 'blue'; icon: Icon }

const props = withDefaults(defineProps<{ size?: number; tiles?: Tile[] }>(), { size: 50 })

const DEFAULT: Tile[] = [
  { r: 0, c: 4, color: 'purple', icon: 'pills' },
  { r: 1, c: 3, color: 'green', icon: 'half' },
  { r: 1, c: 4, color: 'orange', icon: 'pills' },
  { r: 2, c: 2, color: 'purple', icon: 'star' },
  { r: 3, c: 1, color: 'orange', icon: 'dot' },
  { r: 3, c: 3, color: 'blue', icon: 'dot' },
  { r: 4, c: 2, color: 'orange', icon: 'dots' },
  { r: 5, c: 0, color: 'purple', icon: 'half' },
  { r: 5, c: 1, color: 'orange', icon: 'star' },
]
const list = () => props.tiles ?? DEFAULT
const rows = () => Math.max(...list().map(t => t.r)) + 1
const cols = () => Math.max(...list().map(t => t.c)) + 1
</script>

<template>
  <div
    class="tiles"
    aria-hidden="true"
    :style="{ width: `${cols() * size}px`, height: `${rows() * size}px` }"
  >
    <svg
      v-for="(t, i) in list()"
      :key="i"
      viewBox="0 0 100 100"
      :style="{ left: `${t.c * size}px`, top: `${t.r * size}px`, width: `${size}px`, height: `${size}px`, background: `var(--tile-${t.color})` }"
    >
      <g v-if="t.icon === 'pills'">
        <rect x="15" y="22" width="70" height="22" rx="11" />
        <rect x="15" y="56" width="70" height="22" rx="11" />
      </g>
      <path v-else-if="t.icon === 'half'" d="M56 20A30 30 0 0 0 56 80Z" />
      <path v-else-if="t.icon === 'star'" d="M50 12L57 43L88 50L57 57L50 88L43 57L12 50L43 43Z" />
      <circle v-else-if="t.icon === 'dot'" cx="50" cy="50" r="24" />
      <g v-else>
        <circle cx="30" cy="30" r="12" /><circle cx="70" cy="30" r="12" />
        <circle cx="30" cy="70" r="12" /><circle cx="70" cy="70" r="12" />
      </g>
    </svg>
  </div>
</template>

<style scoped>
.tiles { position: absolute; right: 0; bottom: 40px; }
svg { position: absolute; fill: #000; }
</style>

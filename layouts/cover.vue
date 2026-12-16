<script setup lang="ts">
// Big mono title + kicker + green tags, icon tiles bottom-right. Also used for Demo / Preguntas.
withDefaults(defineProps<{ kicker?: string; tags?: string[]; tileSize?: number }>(), { tileSize: 54 })
</script>

<template>
  <div class="slidev-layout cover">
    <div class="content">
      <p v-if="kicker" class="kicker">{{ kicker }}</p>
      <slot />
      <div v-if="tags?.length" class="tags">
        <span v-for="t in tags" :key="t" class="tag">{{ t }}</span>
      </div>
    </div>
    <Tiles :size="tileSize" />
  </div>
</template>

<style scoped>
.content { position: absolute; left: 78px; top: 100px; width: 560px; }
.content :deep(h1) { font-size: 40px; line-height: 1.15; margin-bottom: 18px; }
.content :deep(p:not(.kicker)) { font-size: 18px; line-height: 1.35; margin: 0 0 20px; }
.tags { display: flex; flex-direction: column; align-items: flex-start; }
.tags .tag { margin-bottom: 10px; }
</style>

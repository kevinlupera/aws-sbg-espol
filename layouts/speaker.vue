<script setup lang="ts">
defineProps<{ image?: string; tags?: string[] }>()
</script>

<template>
  <div class="slidev-layout speaker">
    <div class="content">
      <p class="kicker">Speaker</p>
      <slot />
      <div v-if="tags?.length" class="tags">
        <span v-for="t in tags" :key="t" class="tag">{{ t }}</span>
      </div>
    </div>
    <img v-if="image" class="photo" :src="image" alt="Kevin Lupera" />
  </div>
</template>

<style scoped>
.content { position: absolute; left: 78px; top: 120px; width: 320px; }
.content :deep(h1) { font-size: 34px; line-height: 1.15; margin-bottom: 18px; }
.content :deep(p:not(.kicker)) { font-size: 15px; line-height: 1.4; margin: 0 0 18px; }
.tags { display: flex; flex-direction: column; align-items: flex-start; }
.tags .tag { font-size: 14px; }
/* Square photo sitting on the bottom frame line, like the tiles. */
.photo { position: absolute; left: 520px; top: 120px; width: 380px; height: 380px; object-fit: cover; }
</style>

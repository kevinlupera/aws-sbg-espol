<script setup lang="ts">
// Infographic fitted inside the frame (x 61..960, y 41..499).
defineProps<{ image: string }>()
</script>

<template>
  <div class="slidev-layout full-image">
    <img :src="image" alt="" />
    <slot />
  </div>
</template>

<style scoped>
img { position: absolute; left: 61px; top: 41px; width: 899px; height: 459px; object-fit: contain; }
</style>

<template>
  <div class="slidev-layout agenda">
    <div class="content">
      <p class="kicker">Lo que vamos a ver</p>
      <slot />
    </div>
    <Tiles :size="54" />
  </div>
</template>

<style scoped>
.content { position: absolute; left: 78px; top: 70px; width: 520px; }
.content :deep(h1) { font-size: 40px; line-height: 1.15; margin-bottom: 22px; }
.content :deep(ol) { margin: 0; padding: 0; list-style: none; counter-reset: item; }
.content :deep(li) {
  counter-increment: item;
  font-size: 18px;
  line-height: 1.2;
  margin: 0 0 12px;
}
.content :deep(li::before) {
  content: counter(item, decimal-leading-zero);
  font-family: var(--font-mono);
  font-weight: 700;
  color: var(--accent);
  margin-right: 14px;
}
</style>

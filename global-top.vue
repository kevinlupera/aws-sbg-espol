<!-- Frame lines + footer shared by every slide (canvas 960x540). -->
<template>
  <div class="frame" aria-hidden="true">
    <div class="h top" />
    <div class="h bottom" />
    <div class="v" />
    <div class="footer">
      <span>Kevin Lupera</span>
      <span>{{ String($nav.currentPage).padStart(2, '0') }} / {{ $nav.total }}</span>
    </div>
  </div>
</template>

<style scoped>
.frame { position: absolute; inset: 0; pointer-events: none; }
.h { position: absolute; left: 0; right: 0; height: 1px; background: var(--line); }
.top { top: 40px; }
.bottom { top: 500px; }
.v { position: absolute; top: 0; bottom: 0; left: 60px; width: 1px; background: var(--line); }
.footer {
  position: absolute;
  left: 78px;
  right: 28px;
  top: 500px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 14px;
  color: var(--fg);
}
</style>

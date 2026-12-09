<script setup lang="ts">
import type { Department } from '~/utils/departments'

/** A department's square mark: a drop for Casa Sanitro, a plug for Electrowe, white on black. */
const props = withDefaults(defineProps<{ department: Department; size?: number }>(), { size: 28 })
const iconSize = computed(() => Math.round(props.size * 0.55))
</script>

<template>
  <span class="dept-mark" :class="`dept-mark--${department.handle}`" :style="{ width: `${size}px`, height: `${size}px`, borderRadius: `${Math.round(size / 4)}px` }" aria-hidden="true">
    <component :is="department.icon" :size="iconSize" :stroke-width="2" />
  </span>
</template>

<style scoped>
.dept-mark {
  display: inline-grid;
  place-items: center;
  flex: none;
}
.dept-mark--casa-sanitro {
  background: var(--sanitro-mark);
  color: var(--sanitro-mark-fg, #ffffff);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.25);
}
.dept-mark--electrowe {
  background: var(--electrowe-mark);
  color: var(--electrowe-mark-fg, var(--ink));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.25);
}
</style>

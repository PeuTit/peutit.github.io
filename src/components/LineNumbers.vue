<script setup>
defineProps({
  start: {
    type: Number,
    default: 1,
  },
  count: {
    type: Number,
    required: true,
  },
})
</script>

<template>
  <div class="line-numbers" aria-hidden="true">
    <span v-for="n in count" :key="n" class="line-numbers__ln">
      {{ start + n - 1 }}
    </span>
  </div>
</template>

<style scoped>
.line-numbers {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  user-select: none;
  min-height: 100%;
}

.line-numbers__ln {
  font-size: 13px;
  line-height: var(--ln-row-height, calc(17px * 1.65));
  color: var(--color-ln);
}

.line-numbers__ln:last-child {
  flex: 1;
}
</style>

<script setup>
import { useActiveSection } from '../composables/useActiveSection.js'

const { activeSection, activeFile } = useActiveSection()
</script>

<template>
  <nav class="modeline">
    <div class="modeline__left">
      <span class="modeline__buffer">*portfolio*</span>
      <span class="modeline__sep">|</span>
      <a
        v-for="id in ['hero', 'work', 'contact']"
        :key="id"
        :href="'#' + id"
        class="modeline__link"
        :class="{ 'modeline__link--active': activeSection === id }"
      >
        {{ id === activeSection ? activeFile : '' }}
      </a>
      <span class="modeline__file">{{ activeFile }}</span>
    </div>
    <div class="modeline__right">
      <span class="modeline__badge">[modified]</span>
      <span class="modeline__pos">Ln 1, Col 1</span>
      <span class="modeline__enc">UTF-8</span>
    </div>
  </nav>
</template>

<style scoped>
.modeline {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  height: 36px;
  background: var(--color-modeline-bg);
  color: var(--color-modeline-fg);
  font-size: 15px;
  border-radius: 0;
}

.modeline__left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.modeline__buffer {
  font-weight: 500;
}

.modeline__sep {
  color: var(--color-modeline-dim);
}

.modeline__link {
  display: none;
}

.modeline__file {
  color: var(--color-modeline-fg);
}

.modeline__right {
  display: flex;
  align-items: center;
  gap: 16px;
  color: var(--color-modeline-dim);
}

.modeline__badge {
  color: var(--color-modeline-dim);
}

.modeline__pos {
  color: var(--color-modeline-dim);
}

.modeline__enc {
  color: var(--color-modeline-dim);
}

@media (max-width: 480px) {
  .modeline__right {
    display: none;
  }
}
</style>

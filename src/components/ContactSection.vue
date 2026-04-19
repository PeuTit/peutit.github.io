<script setup>
import { ref, onMounted } from 'vue'
import LineNumbers from './LineNumbers.vue'

const sectionRef = ref(null)

const links = [
  { keyword: 'val', name: 'email', value: 'you@domain.com', href: 'mailto:you@domain.com', external: false },
  { keyword: 'val', name: 'github', value: '@yourhandle', href: 'https://github.com/yourhandle', external: true },
  { keyword: 'val', name: 'linkedin', value: '/in/yourname', href: 'https://linkedin.com/in/yourname', external: true },
]

onMounted(() => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
      }
    },
    { threshold: 0.1 }
  )
  if (sectionRef.value) observer.observe(sectionRef.value)
})
</script>

<template>
  <section id="contact" ref="sectionRef" class="section fade-in">
    <div class="section__inner">
      <LineNumbers :count="9" />
      <div class="contact__content">
        <p class="contact__comment">// let's build something.</p>
        <div class="contact__blank">&nbsp;</div>
        <div class="contact__object-line">
          <span class="contact__keyword">object</span>
          <span class="contact__fg">Contact</span>
          <span class="contact__muted">{</span>
        </div>
        <div v-for="link in links" :key="link.name" class="contact__val-line">
          <span class="contact__indent">&nbsp;&nbsp;</span>
          <span class="contact__keyword">{{ link.keyword }}</span>
          <span class="contact__fg">{{ link.name }}</span>
          <span class="contact__muted">=</span>
          <span class="contact__muted">"</span>
          <a
            :href="link.href"
            class="contact__value"
            :target="link.external ? '_blank' : undefined"
            :rel="link.external ? 'noopener noreferrer' : undefined"
          >{{ link.value }}</a>
          <span class="contact__muted">"</span>
        </div>
        <div class="contact__close-line">
          <span class="contact__muted">}</span>
        </div>

        <div class="minibuffer">
          <span class="minibuffer__prompt">scala&gt;</span>
          <span class="minibuffer__text">navigate</span>
          <a href="#hero" class="minibuffer__link">[ hero</a>
          <a href="#work" class="minibuffer__link">work</a>
          <a href="#contact" class="minibuffer__link">contact ]</a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact__content {
  display: flex;
  flex-direction: column;
}

.contact__comment {
  font-size: 17px;
  color: var(--color-comment);
}

.contact__blank {
  line-height: 1.65;
}

.contact__object-line,
.contact__val-line,
.contact__close-line {
  line-height: 1.65;
  font-size: 17px;
}

.contact__object-line {
  display: flex;
  gap: 0.5ch;
}

.contact__val-line {
  display: flex;
  gap: 0.5ch;
}

.contact__keyword {
  color: var(--color-accent);
}

.contact__fg {
  color: var(--color-fg);
}

.contact__muted {
  color: var(--color-muted);
}

.contact__indent {
  white-space: pre;
}

.contact__value {
  color: var(--color-string);
}

.contact__value:hover {
  text-decoration: underline;
}

.minibuffer {
  margin-top: 48px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  background: var(--color-minibuf-bg);
  border-radius: 2px;
  font-size: 17px;
}

.minibuffer__prompt {
  color: var(--color-accent);
  font-weight: 500;
}

.minibuffer__text {
  color: var(--color-muted);
}

.minibuffer__link {
  color: var(--color-accent);
}

.minibuffer__link:hover {
  text-decoration: underline;
}
</style>

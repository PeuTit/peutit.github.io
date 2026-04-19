<script setup>
import { ref, onMounted } from 'vue'
import LineNumbers from './LineNumbers.vue'

const sectionRef = ref(null)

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
  <section id="hero" ref="sectionRef" class="section section--hero fade-in">
    <div class="section__inner hero__inner">
      <LineNumbers :count="14" />
      <div class="hero__content">
        <p class="hero__comment">// hero</p>
        <div class="hero__blank">&nbsp;</div>
        <div class="hero__import-line">
          <span class="hero__keyword">use</span>
          <span class="hero__var">std::io</span>
          <span class="hero__muted">;</span>
        </div>
        <div class="hero__import-line">
          <span class="hero__keyword">use</span>
          <span class="hero__var">portfolio::config</span>
          <span class="hero__muted">;</span>
        </div>
        <div class="hero__blank">&nbsp;</div>
        <div class="hero__fn-line">
          <span class="hero__keyword">fn</span>
          <span class="hero__var">main</span>
          <span class="hero__muted">() {</span>
        </div>
        <div class="hero__body">
          <div class="hero__name-line">
            <span class="hero__keyword">let</span>
            <span class="hero__var">name</span>
            <span class="hero__muted">=</span>
            <span class="hero__muted">"</span>
            <h1 class="hero__name">Your Name<span class="cursor">&#x2588;</span></h1>
            <span class="hero__muted">";</span>
          </div>
          <div class="hero__role-line">
            <span class="hero__keyword">let</span>
            <span class="hero__var">role</span>
            <span class="hero__muted">=</span>
            <span class="hero__muted">"</span>
            <span class="hero__string">software engineer</span>
            <span class="hero__muted">";</span>
          </div>
          <div class="hero__blank">&nbsp;</div>
          <a href="#work" class="hero__cta">
            <span class="hero__var">view_work</span><span class="hero__muted">();</span>
          </a>
          <a href="#contact" class="hero__cta">
            <span class="hero__var">contact</span><span class="hero__muted">();</span>
          </a>
        </div>
        <div class="hero__close-line">
          <span class="hero__muted">}</span>
        </div>
        <div class="hero__blank">&nbsp;</div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero__inner {
  --hero-fs: clamp(24px, 3.2vw, 42px);
  --ln-row-height: calc(var(--hero-fs) * 1.65);
}

.hero__content {
  display: flex;
  flex-direction: column;
  font-size: var(--hero-fs);
  line-height: 1.65;
}


.hero__comment {
  color: var(--color-comment);
}

.hero__blank {
  line-height: 1.65;
}

.hero__import-line {
  display: flex;
  align-items: baseline;
  gap: 0 0.4ch;
}

.hero__fn-line {
  display: flex;
  align-items: baseline;
  gap: 0 0.4ch;
}

.hero__body {
  padding-left: 2ch;
}

.hero__close-line {
  line-height: 1.65;
}

.hero__name-line {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0 0.4ch;
}

.hero__keyword {
  color: var(--color-accent);
}

.hero__var {
  color: var(--color-fg);
}

.hero__muted {
  color: var(--color-muted);
}

.hero__name {
  font-weight: 500;
  color: var(--color-fg);
  display: inline;
}

.cursor {
  color: var(--color-accent);
}

.hero__role-line {
  display: flex;
  align-items: baseline;
  gap: 0 0.4ch;
}

.hero__string {
  color: var(--color-string);
}

.hero__cta {
  display: block;
  line-height: 1.65;
}

.hero__cta:hover .hero__var {
  text-decoration: underline;
}
</style>

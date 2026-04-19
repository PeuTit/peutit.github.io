<script setup>
import { ref, onMounted } from 'vue'
import LineNumbers from './LineNumbers.vue'
import ProjectCard from './ProjectCard.vue'

const sectionRef = ref(null)

const projects = [
  {
    name: 'alpha',
    tag: 'web',
    description: 'A full-stack web application with real-time collaboration features.',
    linkLabel: 'case-study',
    linkHref: '#',
  },
  {
    name: 'beta',
    tag: 'api',
    description: 'High-performance REST API serving millions of requests daily.',
    linkLabel: 'github',
    linkHref: '#',
  },
  {
    name: 'gamma',
    tag: 'cli',
    description: 'Developer tooling for automating deployment pipelines.',
    linkLabel: 'demo',
    linkHref: '#',
  },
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
  <section id="work" ref="sectionRef" class="section fade-in">
    <div class="section__inner">
      <LineNumbers :count="4" />
      <div class="work__content">
        <p class="work__comment">;; selected work</p>
        <div class="work__blank">&nbsp;</div>
        <div class="work__grid">
          <ProjectCard
            v-for="project in projects"
            :key="project.name"
            v-bind="project"
          />
        </div>
        <div class="work__blank">&nbsp;</div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.work__content {
  display: flex;
  flex-direction: column;
}

.work__comment {
  font-size: 17px;
  color: var(--color-comment);
}

.work__blank {
  line-height: 1.65;
}

.work__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

@media (max-width: 600px) {
  .work__grid {
    grid-template-columns: 1fr;
  }
}
</style>

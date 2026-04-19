import { ref, onMounted, onUnmounted } from 'vue'

const SECTION_FILES = {
  hero: 'hero.rs',
  work: 'work.lisp',
  contact: 'contact.scala',
}

export function useActiveSection() {
  const activeSection = ref('hero')
  const activeFile = ref(SECTION_FILES.hero)
  let observer = null

  onMounted(() => {
    const ids = ['hero', 'work', 'contact']
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean)

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id
            activeSection.value = id
            activeFile.value = SECTION_FILES[id] || id
          }
        }
      },
      { rootMargin: '-40% 0px -50% 0px' }
    )

    for (const el of elements) {
      observer.observe(el)
    }
  })

  onUnmounted(() => {
    if (observer) observer.disconnect()
  })

  return { activeSection, activeFile }
}

<script setup>
import { useTheme } from './composables/useTheme.js'
import AppModeline from './components/AppModeline.vue'
import HeroSection from './components/HeroSection.vue'
import WorkSection from './components/WorkSection.vue'
import ContactSection from './components/ContactSection.vue'

useTheme()
</script>

<template>
  <AppModeline />
  <main>
    <HeroSection />
    <WorkSection />
    <ContactSection />
  </main>
</template>

<template>
  <header class="sticky top-0 z-50 bg-white/90 backdrop-blur border-b">
    <div class="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
      <RouterLink :to="{ name: 'home', params: { locale } }" class="font-semibold text-lg">
        Magnolia Apartment
      </RouterLink>

      <!-- Desktop -->
      <nav class="hidden md:flex gap-6 text-sm items-center">
        <Navlink name="home">{{ $t('nav.home') }}</Navlink>
        <Navlink name="gallery">{{ $t('nav.gallery') }}</Navlink>
        <Navlink name="info">{{ $t('nav.info') }}</Navlink>
        <Navlink name="location">{{ $t('nav.location') }}</Navlink>
        <Navlink name="book">{{ $t('nav.book') }}</Navlink>

        <LanguageSwitch />
      </nav>

      <!-- Mobile -->
      <button class="md:hidden w-10 h-10 flex items-center justify-center relative" @click="open = !open"
        aria-label="Menu">
        <span class="absolute h-0.5 w-6 bg-gray-900 transition-transform duration-300"
          :class="open ? 'rotate-45' : '-translate-y-2'" />
        <span class="absolute h-0.5 w-6 bg-gray-900 transition-opacity duration-300"
          :class="open ? 'opacity-0' : 'opacity-100'" />
        <span class="absolute h-0.5 w-6 bg-gray-900 transition-transform duration-300"
          :class="open ? '-rotate-45' : 'translate-y-2'" />
      </button>

    </div>

    <!-- Mobile menu -->
    <div v-if="open" class="md:hidden border-t bg-white">
      <nav class="flex flex-col px-4 py-4 gap-3">
        <Navlink name="home" @click="open = false">{{ $t('nav.home') }}</Navlink>
        <Navlink name="gallery" @click="open = false">{{ $t('nav.gallery') }}</Navlink>
        <Navlink name="info" @click="open = false">{{ $t('nav.info') }}</Navlink>
        <Navlink name="location" @click="open = false">{{ $t('nav.location') }}</Navlink>
        <Navlink name="book" @click="open = false">{{ $t('nav.book') }}</Navlink>

        <LanguageSwitch class="mt-4 self-start" />
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import Navlink from './Navlink.vue'
import LanguageSwitch from './LanguageSwitch.vue'

const open = ref(false)

watch(open, (value) => {
  document.body.style.overflow = value ? 'hidden' : ''
})

const route = useRoute()

const locale = computed(() => route.params.locale || 'it')
</script>

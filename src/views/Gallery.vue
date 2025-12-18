<script setup>
import { ref } from 'vue'
import { galleryImages } from '@/data/gallery'
import { useHead } from '@vueuse/head'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

useHead({
  title: t('seo.gallery.title'),
  meta: [
    {
      name: 'description',
      content: t('seo.gallery.description'),
    },
    {
      property: 'og:title',
      content: t('seo.gallery.title'),
    },
    {
      property: 'og:description',
      content: t('seo.gallery.description'),
    },
    {
      property: 'og:type',
      content: 'website',
    },
  ],
})
const selected = ref(null)
</script>

<template>
  <section class="space-y-8">
    <header class="max-w-2xl space-y-3">
      <h1>{{ $t('nav.gallery') }}</h1>
      <p>
        {{ $t('gallery.text') }}
      </p>
    </header>

    <!-- Grid -->
    <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
      <button v-for="img in galleryImages" :key="img.id" class="group relative aspect-[4/3] overflow-hidden rounded-xl"
        @click="selected = img.src">
        <img :src="img.src" alt=""
          class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" />
        <div class="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition" />
      </button>
    </div>

    <!-- Lightbox -->
    <div v-if="selected" class="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
      @click.self="selected = null">
      <img :src="selected" alt="" class="max-w-full max-h-full rounded-lg shadow-xl" />

      <button class="absolute top-4 right-4 text-white text-2xl" @click="selected = null" aria-label="Close">
        ✕
      </button>
    </div>
  </section>
</template>

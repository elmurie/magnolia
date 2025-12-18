<script setup>
import { useHead } from '@vueuse/head'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

useHead({
  title: t('seo.location.title'),
  meta: [
    {
      name: 'description',
      content: t('seo.location.description'),
    },
    {
      property: 'og:title',
      content: t('seo.location.title'),
    },
    {
      property: 'og:description',
      content: t('seo.location.description'),
    },
    {
      property: 'og:type',
      content: 'website',
    },
  ],
})
</script>

<template>
  <section class="space-y-6 max-w-2xl">
    <h1>{{ $t('location.title') }}</h1>
    <p>{{ $t('location.text') }}</p>

    <!-- qui poi metteremo la mappa -->
  </section>
</template>

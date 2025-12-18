<script setup>
import { useHead } from '@vueuse/head'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

useHead({
  title: t('seo.info.title'),
  meta: [
    {
      name: 'description',
      content: t('seo.info.description'),
    },
    {
      property: 'og:title',
      content: t('seo.info.title'),
    },
    {
      property: 'og:description',
      content: t('seo.info.description'),
    },
    {
      property: 'og:type',
      content: 'website',
    },
  ],
})
</script>

<template>
  <section class="space-y-8 max-w-2xl">
    <header class="space-y-3">
      <h1>{{ $t('info.title') }}</h1>
      <p>{{ $t('info.intro') }}</p>
    </header>

    <ul class="list-disc pl-5 space-y-2 text-gray-600">
      <li>{{ $t('info.checkin') }}</li>
      <li>{{ $t('info.checkout') }}</li>
      <li>{{ $t('info.rules') }}</li>
    </ul>
  </section>
</template>

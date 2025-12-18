<script setup>
import { useHead } from '@vueuse/head'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

useHead({
  title: t('seo.book.title'),
  meta: [
    {
      name: 'description',
      content: t('seo.book.description'),
    },
    {
      property: 'og:title',
      content: t('seo.book.title'),
    },
    {
      property: 'og:description',
      content: t('seo.book.description'),
    },
    {
      property: 'og:type',
      content: 'website',
    },
  ],
})
</script>

<template>
  <section class="space-y-8">
    <div class="space-y-3 max-w-2xl">
      <h1>Titolo pagina</h1>
      <p>
        Breve descrizione che introduce il contenuto della pagina.
      </p>
    </div>

    <!-- contenuto -->
  </section>
</template>

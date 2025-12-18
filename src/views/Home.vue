<script setup>
import { useHead } from '@vueuse/head'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

useHead({
  title: t('seo.home.title'),
  meta: [
    {
      name: 'description',
      content: t('seo.home.description'),
    },
    {
      property: 'og:title',
      content: t('seo.home.title'),
    },
    {
      property: 'og:description',
      content: t('seo.home.description'),
    },
    {
      property: 'og:type',
      content: 'website',
    },
  ],
})
</script>

<template>
  <section class="space-y-16">
    <!-- Hero -->
    <div class="grid md:grid-cols-2 gap-12 items-center">
      <div class="space-y-6">
        <h1>{{ $t('home.title') }}</h1>

        <p class="max-w-md">
          {{ $t('home.subtitle') }}
        </p>

        <a href="https://www.airbnb.it" target="_blank"
          class="inline-flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition">
          {{ $t('home.cta') }} →
        </a>
      </div>

      <div class="rounded-2xl overflow-hidden shadow-lg">
        <img
          src="https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTQwMTM4MzgzMzIzMTk0OTExNQ==/original/e41f3f93-164d-446c-9a66-5910a0297419.jpeg?im_w=1200"
          alt="" class="w-full h-full object-cover" />
      </div>
    </div>

    <!-- Features -->
    <div class="grid md:grid-cols-3 gap-8">
      <div>
        <h3>{{ $t('home.features.location.title') }}</h3>
        <p>{{ $t('home.features.location.text') }}</p>
      </div>

      <div>
        <h3>{{ $t('home.features.comfort.title') }}</h3>
        <p>{{ $t('home.features.comfort.text') }}</p>
      </div>

      <div>
        <h3>{{ $t('home.features.welcome.title') }}</h3>
        <p>{{ $t('home.features.welcome.text') }}</p>
      </div>
    </div>
  </section>
</template>



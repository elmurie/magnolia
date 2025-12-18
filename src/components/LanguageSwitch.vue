<template>
  <div class="relative">
    <!-- Trigger -->
    <button @click="open = true" class="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 transition"
      aria-label="Change language">
      <span class="uppercase font-medium">{{ locale }}</span>
      <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <path d="M19 9l-7 7-7-7" />
      </svg>
    </button>

    <!-- DESKTOP dropdown -->
    <div v-if="open" class="
        hidden md:block
        absolute right-0 mt-2 min-w-[8rem]
        rounded-lg bg-white shadow-lg border z-50
      ">
      <button v-for="l in languages" :key="l.code" @click="switchLang(l.code)"
        class="w-full px-3 py-2 text-left text-sm hover:bg-gray-100 transition" :class="{
          'font-semibold text-gray-900': locale === l.code,
          'text-gray-600': locale !== l.code,
        }">
        {{ l.label }}
      </button>
    </div>

    <!-- MOBILE bottom sheet -->
    <Transition name="sheet" v-if="open" class="md:hidden fixed inset-0 z-50">
      <!-- backdrop -->
      <div class="absolute inset-0 bg-black/40" @click="open = false">

        <!-- sheet -->
        <div class="
        absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl p-6 space-y-4 shadow-2xl
        ">
          <div class="flex items-center justify-between">
            <p class="font-medium">Language</p>
            <button @click="open = false" aria-label="Close">✕</button>
          </div>

          <button v-for="l in languages" :key="l.code" @click="switchLang(l.code)" class="
            w-full flex justify-between items-center
            px-4 py-3 rounded-lg
            border
            text-sm
          " :class="locale === l.code
            ? 'border-gray-900 font-semibold'
            : 'border-gray-200 text-gray-600'
            ">
            {{ l.label }}
            <span v-if="locale === l.code">✓</span>
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()
const route = useRoute()
const router = useRouter()

const open = ref(false)

const languages = [
  { code: 'it', label: 'Italiano' },
  { code: 'en', label: 'English' },
]

function switchLang(lang) {
  locale.value = lang
  open.value = false

  router.push({
    name: route.name,
    params: { ...route.params, locale: lang },
  })
}
</script>

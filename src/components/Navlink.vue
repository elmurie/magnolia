<template>
  <RouterLink :to="toWithLocale" class="relative py-1 text-gray-600 hover:text-gray-900 transition"
    active-class="text-gray-900 font-medium">
    <slot />
    <span class="absolute left-0 -bottom-1 h-0.5 w-full bg-gray-900 origin-left scale-x-0 transition-transform"
      :class="{ 'scale-x-100': isActive }" />
  </RouterLink>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const props = defineProps({
  name: { type: String, required: true },
})

const route = useRoute()

const locale = computed(() => route.params.locale || 'it')

const toWithLocale = computed(() => ({
  name: props.name,
  params: { locale: locale.value },
}))

const isActive = computed(() => route.name === props.name)
</script>

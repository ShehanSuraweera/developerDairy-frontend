<template>
  <button
    @click="$emit('click')"
    class="flex flex-col items-center justify-center p-4 rounded-lg border-2 border-dashed transition-all hover:border-solid hover:shadow-md"
    :class="`border-${color}-200 hover:border-${color}-300 hover:bg-${color}-50`"
  >
    <div
      class="w-8 h-8 rounded-full flex items-center justify-center mb-2"
      :class="`bg-${color}-100`"
    >
      <span class="text-sm">{{ icon }}</span>
    </div>
    <span class="text-sm font-medium text-gray-700">{{ label }}</span>
  </button>
</template>

<script setup lang="ts">
interface Props {
  icon: string
  label: string
  color: string
}

defineProps<Props>()
defineEmits<{
  click: []
}>()
</script>

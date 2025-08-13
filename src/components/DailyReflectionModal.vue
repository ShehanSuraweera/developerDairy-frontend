<template>
  <!-- ... template content ... -->
  <button
    @click="emit('close')"
    class="text-gray-400 hover:text-gray-600 p-1"
  >
    ✕
  </button>
  <!-- ... rest of template ... -->
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { DailyEntry } from '@/types'

const emit = defineEmits<{
  close: []
  saved: [data: DailyEntry]
}>()

// ... rest of your reactive data ...

function handleSubmit(): void {
  const data: DailyEntry = {
      id: 0,
      date: '',
      learningGoals: [],
      accomplishments: [],
      challenges: [],
      tomorrowPlans: [],
      mood: 'excellent',
      productivityScore: 0,
      createdAt: '',
      updatedAt: ''
  }
  
  emit('saved', data)
}
</script>

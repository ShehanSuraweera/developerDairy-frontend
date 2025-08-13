<template>
  <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
    <div class="flex items-center justify-between">
      <div>
        <p class="text-xs font-medium text-gray-600 uppercase tracking-wide">
          {{ title }}
        </p>
        <div class="mt-1 flex items-baseline">
          <p class="text-lg font-bold text-gray-900">
            {{ value }}
          </p>
          <p v-if="completed !== undefined" class="ml-1 text-sm text-gray-500">
            /{{ completed + (typeof value === 'number' ? value - completed : 0) }}
          </p>
        </div>
      </div>
      <div class="flex-shrink-0">
        <div
          class="w-8 h-8 rounded-full flex items-center justify-center"
          :class="`bg-${color}-100`"
        >
          <span class="text-sm">{{ icon }}</span>
        </div>
      </div>
    </div>
    
    <!-- Progress bar for tasks -->
    <div v-if="completed !== undefined && typeof value === 'number'" class="mt-3">
      <div class="w-full bg-gray-200 rounded-full h-1.5">
        <div
          class="h-1.5 rounded-full transition-all duration-300"
          :class="`bg-${color}-500`"
          :style="{ width: `${value > 0 ? (completed / value) * 100 : 0}%` }"
        ></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  title: string
  value: string | number
  completed?: number
  icon: string
  color: string
}

defineProps<Props>()
</script>

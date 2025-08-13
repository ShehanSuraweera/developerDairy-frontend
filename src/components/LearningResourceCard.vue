<template>
  <div class="bg-white rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all">
    <div class="p-6">
      <div class="flex items-start justify-between mb-3">
        <div class="flex items-center space-x-2">
          <span class="text-2xl">{{ getTypeIcon(resource.type) }}</span>
          <span
            class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium"
            :class="getTypeColor(resource.type)"
          >
            {{ resource.type }}
          </span>
        </div>
        
        <div class="flex items-center space-x-1">
          <button
            v-if="resource.url"
            @click="$emit('open', resource)"
            class="text-blue-600 hover:text-blue-800 p-1"
            title="Open Resource"
          >
            🔗
          </button>
          <button
            @click="$emit('edit', resource.id)"
            class="text-gray-400 hover:text-gray-600 p-1"
          >
            ✏️
          </button>
          <button
            @click="$emit('delete', resource.id)"
            class="text-gray-400 hover:text-red-600 p-1"
          >
            🗑️
          </button>
        </div>
      </div>
      
      <h3 class="font-semibold text-gray-900 mb-2 line-clamp-2">{{ resource.title }}</h3>
      
      <p v-if="resource.description" class="text-sm text-gray-600 mb-3 line-clamp-3">
        {{ resource.description }}
      </p>
      
      <div class="flex items-center justify-between mb-3">
        <span class="text-sm font-medium text-gray-700">{{ resource.technology }}</span>
        <span v-if="resource.estimatedTime" class="text-xs text-gray-500">
          {{ resource.estimatedTime }}min
        </span>
      </div>
      
      <div class="flex items-center justify-between">
        <select
          :value="resource.status"
          @change="$emit('update-status', resource.id, ($event.target as HTMLSelectElement).value)"
          class="text-sm border border-gray-300 rounded px-2 py-1"
          :class="getStatusColor(resource.status)"
        >
          <option value="to-read">To Read</option>
          <option value="reading">Reading</option>
          <option value="completed">Completed</option>
          <option value="bookmarked">Bookmarked</option>
        </select>
        
        <div class="flex items-center">
          <span
            v-for="i in 5"
            :key="i"
            @click="$emit('update-rating', resource.id, i)"
            class="cursor-pointer text-sm"
            :class="i <= (resource.rating || 0) ? 'text-yellow-400' : 'text-gray-300'"
          >
            ⭐
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { LearningResource } from '@/types'

interface Props {
  resource: LearningResource
}

defineProps<Props>()

const emit = defineEmits<{
  'update-status': [id: number, status: LearningResource['status']]
  'update-rating': [id: number, rating: number]
  edit: [id: number]
  delete: [id: number]
  open: [resource: LearningResource]
}>()

function getTypeIcon(type: LearningResource['type']): string {
  switch (type) {
    case 'article': return '📄'
    case 'documentation': return '📚'
    case 'video': return '🎥'
    case 'course': return '🎓'
    case 'tutorial': return '🛠️'
    case 'book': return '📖'
    default: return '📝'
  }
}

function getTypeColor(type: LearningResource['type']): string {
  switch (type) {
    case 'article': return 'bg-blue-100 text-blue-700'
    case 'documentation': return 'bg-green-100 text-green-700'
    case 'video': return 'bg-red-100 text-red-700'
    case 'course': return 'bg-purple-100 text-purple-700'
    case 'tutorial': return 'bg-orange-100 text-orange-700'
    case 'book': return 'bg-indigo-100 text-indigo-700'
    default: return 'bg-gray-100 text-gray-700'
  }
}

function getStatusColor(status: LearningResource['status']): string {
  switch (status) {
    case 'completed': return 'text-green-600 border-green-300'
    case 'reading': return 'text-blue-600 border-blue-300'
    case 'to-read': return 'text-yellow-600 border-yellow-300'
    case 'bookmarked': return 'text-gray-600 border-gray-300'
    default: return 'text-gray-600 border-gray-300'
  }
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>

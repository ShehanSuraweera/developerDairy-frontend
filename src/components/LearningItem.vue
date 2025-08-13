<template>
  <div
    class="flex items-center p-3 rounded-lg border border-gray-200 bg-white hover:border-gray-300 transition-all"
    :class="compact ? 'p-2' : 'p-3'"
  >
    <div class="flex-shrink-0">
      <div
        class="w-8 h-8 rounded-full flex items-center justify-center"
        :class="getTypeColor(resource.type)"
      >
        {{ getTypeIcon(resource.type) }}
      </div>
    </div>
    
    <div class="ml-3 flex-1 min-w-0">
      <div class="flex items-start justify-between">
        <div class="flex-1 min-w-0">
          <h4 class="font-medium text-gray-900 truncate">
            {{ resource.title }}
          </h4>
          
          <div class="flex items-center mt-1 space-x-3">
            <span class="text-sm text-gray-600">{{ resource.technology }}</span>
            
            <span
              class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium"
              :class="getStatusClass(resource.status)"
            >
              {{ resource.status.replace('-', ' ') }}
            </span>
            
            <span v-if="resource.estimatedTime" class="text-xs text-gray-500">
              {{ resource.estimatedTime }}min
            </span>
          </div>
          
          <p
            v-if="resource.description && !compact"
            class="text-sm text-gray-600 mt-1 line-clamp-2"
          >
            {{ resource.description }}
          </p>
          
          <div v-if="resource.rating && !compact" class="flex items-center mt-2">
            <div class="flex items-center">
              <span
                v-for="i in 5"
                :key="i"
                class="text-sm"
                :class="i <= resource.rating ? 'text-yellow-400' : 'text-gray-300'"
              >
                ⭐
              </span>
            </div>
            <span class="ml-2 text-xs text-gray-500">{{ resource.rating }}/5</span>
          </div>
        </div>
        
        <div v-if="!compact" class="ml-4 flex-shrink-0 flex items-center space-x-2">
          <button
            v-if="resource.url"
            @click="openResource"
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
    </div>
  </div>
</template>

<script setup lang="ts">
import type { LearningResource } from '@/types'

interface Props {
  resource: LearningResource
  compact?: boolean
}

const props = defineProps<Props>()

defineEmits<{
  edit: [id: number]
  delete: [id: number]
}>()

function getTypeIcon(type: LearningResource['type']): string {
  switch (type) {
    case 'article':
      return '📄'
    case 'documentation':
      return '📚'
    case 'video':
      return '🎥'
    case 'course':
      return '🎓'
    case 'tutorial':
      return '🛠️'
    case 'book':
      return '📖'
    default:
      return '📝'
  }
}

function getTypeColor(type: LearningResource['type']): string {
  switch (type) {
    case 'article':
      return 'bg-blue-100 text-blue-700'
    case 'documentation':
      return 'bg-green-100 text-green-700'
    case 'video':
      return 'bg-red-100 text-red-700'
    case 'course':
      return 'bg-purple-100 text-purple-700'
    case 'tutorial':
      return 'bg-orange-100 text-orange-700'
    case 'book':
      return 'bg-indigo-100 text-indigo-700'
    default:
      return 'bg-gray-100 text-gray-700'
  }
}

function getStatusClass(status: LearningResource['status']): string {
  switch (status) {
    case 'completed':
      return 'bg-green-100 text-green-800'
    case 'reading':
      return 'bg-blue-100 text-blue-800'
    case 'to-read':
      return 'bg-yellow-100 text-yellow-800'
    case 'bookmarked':
      return 'bg-gray-100 text-gray-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

function openResource(): void {
  if (props.resource.url) {
    window.open(props.resource.url, '_blank')
  }
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>

<template>
  <div
    class="flex items-center p-3 rounded-lg border transition-all"
    :class="[
      task.completed 
        ? 'bg-gray-50 border-gray-200' 
        : 'bg-white border-gray-200 hover:border-gray-300',
      compact ? 'p-2' : 'p-3'
    ]"
  >
    <input
      type="checkbox"
      :checked="task.completed"
      @change="$emit('toggle', task.id)"
      class="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
    >
    
    <div class="ml-3 flex-1 min-w-0">
      <div class="flex items-start justify-between">
        <div class="flex-1 min-w-0">
          <h4
            class="font-medium truncate"
            :class="task.completed ? 'line-through text-gray-500' : 'text-gray-900'"
          >
            {{ task.title }}
          </h4>
          
          <p
            v-if="task.description && !compact"
            class="text-sm text-gray-600 mt-1 line-clamp-2"
          >
            {{ task.description }}
          </p>
          
          <div class="flex items-center mt-2 space-x-3">
            <span
              class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium"
              :class="getPriorityClass(task.priority)"
            >
              {{ task.priority }}
            </span>
            
            <span
              class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium"
              :class="getCategoryClass(task.category)"
            >
              {{ task.category }}
            </span>
            
            <span class="text-xs text-gray-500">
              {{ formatDate(task.dueDate) }}
            </span>
          </div>
          
          <div v-if="task.tags.length > 0 && !compact" class="flex items-center mt-2 space-x-1">
            <span
              v-for="tag in task.tags.slice(0, 3)"
              :key="tag"
              class="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-700"
            >
              #{{ tag }}
            </span>
            <span v-if="task.tags.length > 3" class="text-xs text-gray-500">
              +{{ task.tags.length - 3 }}
            </span>
          </div>
        </div>
        
        <div v-if="!compact" class="ml-4 flex-shrink-0">
          <button
            @click="$emit('edit', task.id)"
            class="text-gray-400 hover:text-gray-600 p-1"
          >
            ✏️
          </button>
          <button
            @click="$emit('delete', task.id)"
            class="text-gray-400 hover:text-red-600 p-1 ml-1"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Task } from '@/types'

interface Props {
  task: Task
  compact?: boolean
}

defineProps<Props>()

defineEmits<{
  toggle: [id: number]
  edit: [id: number]
  delete: [id: number]
}>()

function getPriorityClass(priority: Task['priority']): string {
  switch (priority) {
    case 'urgent':
      return 'bg-red-100 text-red-800'
    case 'high':
      return 'bg-orange-100 text-orange-800'
    case 'medium':
      return 'bg-yellow-100 text-yellow-800'
    case 'low':
      return 'bg-green-100 text-green-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

function getCategoryClass(category: Task['category']): string {
  switch (category) {
    case 'office':
      return 'bg-blue-100 text-blue-800'
    case 'learning':
      return 'bg-purple-100 text-purple-800'
    case 'research':
      return 'bg-indigo-100 text-indigo-800'
    case 'personal':
      return 'bg-pink-100 text-pink-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

function formatDate(date: string): string {
  const today = new Date()
  const taskDate = new Date(date)
  const diffTime = taskDate.getTime() - today.getTime()
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  
  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return 'Tomorrow'
  if (diffDays === -1) return 'Yesterday'
  if (diffDays < 0) return `${Math.abs(diffDays)} days ago`
  return `${diffDays} days`
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>

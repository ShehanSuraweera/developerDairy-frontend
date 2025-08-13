<template>
  <div
    class="bg-white rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all cursor-pointer"
    :class="compact ? 'p-4' : 'p-6'"
    @click="$emit('click')"
  >
    <div class="flex items-start justify-between">
      <div class="flex-1 min-w-0">
        <div class="flex items-center space-x-2 mb-2">
          <h4 class="font-semibold text-gray-900 truncate">{{ project.name }}</h4>
          <span
            class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium"
            :class="getTypeClass(project.type)"
          >
            {{ project.type }}
          </span>
        </div>
        
        <p
          v-if="project.description && !compact"
          class="text-sm text-gray-600 mb-3 line-clamp-2"
        >
          {{ project.description }}
        </p>
        
        <!-- Progress Bar -->
        <div class="mb-3">
          <div class="flex items-center justify-between mb-1">
            <span class="text-xs font-medium text-gray-600">Progress</span>
            <span class="text-xs font-medium text-gray-900">{{ project.progress }}%</span>
          </div>
          <div class="w-full bg-gray-200 rounded-full h-2">
            <div
              class="h-2 rounded-full transition-all duration-300"
              :class="getProgressColor(project.progress)"
              :style="{ width: `${project.progress}%` }"
            ></div>
          </div>
        </div>
        
        <!-- Technologies -->
        <div v-if="!compact && project.technologies.length > 0" class="mb-3">
          <div class="flex flex-wrap gap-1">
            <span
              v-for="tech in project.technologies.slice(0, 4)"
              :key="tech"
              class="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-700"
            >
              {{ tech }}
            </span>
            <span v-if="project.technologies.length > 4" class="text-xs text-gray-500 py-1">
              +{{ project.technologies.length - 4 }}
            </span>
          </div>
        </div>
        
        <!-- Status and Priority -->
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-2">
            <span
              class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium"
              :class="getStatusClass(project.status)"
            >
              {{ project.status.replace('-', ' ') }}
            </span>
            
            <span
              class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium"
              :class="getPriorityClass(project.priority)"
            >
              {{ project.priority }}
            </span>
          </div>
          
          <div v-if="project.dueDate" class="text-xs text-gray-500">
            Due {{ formatDate(project.dueDate) }}
          </div>
        </div>
      </div>
      
      <div v-if="!compact" class="ml-4 flex-shrink-0">
        <button
          @click.stop="$emit('edit', project.id)"
          class="text-gray-400 hover:text-gray-600 p-1"
        >
          ✏️
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Project } from '@/types'

interface Props {
  project: Project
  compact?: boolean
}

defineProps<Props>()

defineEmits<{
  click: []
  edit: [id: number]
}>()

function getTypeClass(type: Project['type']): string {
  switch (type) {
    case 'office':
      return 'bg-blue-100 text-blue-800'
    case 'research':
      return 'bg-purple-100 text-purple-800'
    case 'personal':
      return 'bg-green-100 text-green-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

function getStatusClass(status: Project['status']): string {
  switch (status) {
    case 'active':
      return 'bg-green-100 text-green-800'
    case 'on-hold':
      return 'bg-yellow-100 text-yellow-800'
    case 'completed':
      return 'bg-blue-100 text-blue-800'
    case 'archived':
      return 'bg-gray-100 text-gray-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

function getPriorityClass(priority: Project['priority']): string {
  switch (priority) {
    case 'high':
      return 'bg-red-100 text-red-800'
    case 'medium':
      return 'bg-yellow-100 text-yellow-800'
    case 'low':
      return 'bg-green-100 text-green-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

function getProgressColor(progress: number): string {
  if (progress >= 80) return 'bg-green-500'
  if (progress >= 60) return 'bg-blue-500'
  if (progress >= 40) return 'bg-yellow-500'
  if (progress >= 20) return 'bg-orange-500'
  return 'bg-red-500'
}

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  })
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

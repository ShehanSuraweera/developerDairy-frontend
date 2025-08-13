<template>
  <div class="bg-white rounded-lg border border-gray-200 p-4">
    <div class="flex items-center justify-between mb-4">
      <h3 class="font-semibold text-gray-900 flex items-center">
        <span class="w-3 h-3 rounded-full mr-2" :class="`bg-${column.color}-500`"></span>
        {{ column.title }}
      </h3>
      <span class="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
        {{ tasks.length }}
      </span>
    </div>

    <div class="space-y-3 min-h-64" @drop="handleDrop" @dragover="handleDragOver">
      <div
        v-for="task in tasks"
        :key="task.id"
        :draggable="true"
        @dragstart="handleDragStart(task)"
        class="bg-gray-50 border border-gray-200 rounded-lg p-3 cursor-move hover:shadow-md transition-shadow"
      >
        <div class="flex items-start justify-between mb-2">
          <h4 class="font-medium text-gray-900 text-sm line-clamp-2">{{ task.title }}</h4>
          <div class="flex space-x-1 ml-2">
            <button @click="$emit('edit-task', task.id)" class="text-gray-400 hover:text-gray-600">
              ✏️
            </button>
            <button @click="$emit('delete-task', task.id)" class="text-gray-400 hover:text-red-600">
              🗑️
            </button>
          </div>
        </div>

        <p v-if="task.description" class="text-xs text-gray-600 mb-2 line-clamp-2">
          {{ task.description }}
        </p>

        <div class="flex items-center justify-between">
          <span
            class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium"
            :class="getPriorityClass(task.priority)"
          >
            {{ task.priority }}
          </span>

          <span class="text-xs text-gray-500">
            {{ formatDate(task.dueDate) }}
          </span>
        </div>

        <div v-if="task.tags.length > 0" class="flex flex-wrap gap-1 mt-2">
          <span
            v-for="tag in task.tags.slice(0, 3)"
            :key="tag"
            class="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-700"
          >
            #{{ tag }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Task } from '@/types'

interface Column {
  id: string
  title: string
  status: string
  color: string
}

interface Props {
  column: Column
  tasks: Task[]
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'task-moved': [taskId: number, newStatus: string]
  'edit-task': [taskId: number]
  'delete-task': [taskId: number]
  'toggle-task': [taskId: number]
}>()

let draggedTask: Task | null = null

function handleDragStart(task: Task): void {
  draggedTask = task
}

function handleDragOver(event: DragEvent): void {
  event.preventDefault()
}

function handleDrop(event: DragEvent): void {
  event.preventDefault()
  if (draggedTask) {
    emit('task-moved', draggedTask.id, props.column.status) // Use emit instead of $emit
    draggedTask = null
  }
}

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

function formatDate(date: string): string {
  const today = new Date()
  const taskDate = new Date(date)
  const diffTime = taskDate.getTime() - today.getTime()
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return 'Tomorrow'
  if (diffDays === -1) return 'Yesterday'
  if (diffDays < 0) return `${Math.abs(diffDays)}d ago`
  return `${diffDays}d`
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

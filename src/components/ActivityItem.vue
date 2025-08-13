<template>
  <div class="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
    <div class="flex-shrink-0">
      <div
        class="w-8 h-8 rounded-full flex items-center justify-center"
        :class="getActivityColor(activity.type)"
      >
        {{ getActivityIcon(activity.type) }}
      </div>
    </div>
    
    <div class="flex-1 min-w-0">
      <p class="text-sm text-gray-900">
        {{ activity.description }}
      </p>
      <p class="text-xs text-gray-500 mt-1">
        {{ formatTime(activity.timestamp) }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
interface ActivityItem {
  id: number
  type: string
  description: string
  timestamp: string
}

interface Props {
  activity: ActivityItem
}

defineProps<Props>()

function getActivityIcon(type: string): string {
  switch (type) {
    case 'task_completed':
      return '✅'
    case 'task_added':
      return '➕'
    case 'learning_added':
      return '📚'
    case 'learning_completed':
      return '🎓'
    case 'project_updated':
      return '🚀'
    case 'research_milestone':
      return '🔬'
    case 'note_added':
      return '📝'
    default:
      return '📌'
  }
}

function getActivityColor(type: string): string {
  switch (type) {
    case 'task_completed':
      return 'bg-green-100 text-green-600'
    case 'task_added':
      return 'bg-blue-100 text-blue-600'
    case 'learning_added':
      return 'bg-purple-100 text-purple-600'
    case 'learning_completed':
      return 'bg-indigo-100 text-indigo-600'
    case 'project_updated':
      return 'bg-orange-100 text-orange-600'
    case 'research_milestone':
      return 'bg-pink-100 text-pink-600'
    case 'note_added':
      return 'bg-yellow-100 text-yellow-600'
    default:
      return 'bg-gray-100 text-gray-600'
  }
}

function formatTime(timestamp: string): string {
  const now = new Date()
  const time = new Date(timestamp)
  const diffMs = now.getTime() - time.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMins / 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffMins < 1) return 'Just now'
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 7) return `${diffDays}d ago`
  
  return time.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  })
}
</script>

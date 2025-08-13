<template>
  <div class="fixed inset-0 bg-black opacity-50 transition-opacity"></div>
  <div class="fixed inset-0 flex items-center justify-center z-50 p-4">
    <div class="bg-white rounded-lg w-full max-w-2xl max-h-screen overflow-y-auto">
      <div class="p-6">
        <div class="flex justify-between items-center mb-6">
          <h3 class="text-xl font-semibold text-gray-900">Edit Task</h3>
          <button @click="emit('close')" class="text-gray-400 hover:text-gray-600 p-1">✕</button>
        </div>

        <form @submit.prevent="handleSubmit">
          <div class="space-y-6">
            <!-- Task Title -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Task Title <span class="text-red-500">*</span>
              </label>
              <input
                v-model="taskData.title"
                type="text"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500"
              />
            </div>

            <!-- Description -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                v-model="taskData.description"
                rows="4"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500"
              ></textarea>
            </div>

            <!-- Status and Completion -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select
                  v-model="taskData.status"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500"
                >
                  <option value="pending">📋 Pending</option>
                  <option value="in-progress">⏳ In Progress</option>
                  <option value="review">👀 Review</option>
                  <option value="completed">✅ Completed</option>
                  <option value="cancelled">❌ Cancelled</option>
                </select>
              </div>

              <div class="flex items-center">
                <label class="flex items-center cursor-pointer">
                  <input
                    v-model="taskData.completed"
                    type="checkbox"
                    class="h-5 w-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500 mr-3"
                  />
                  <span class="text-sm font-medium text-gray-700">Mark as completed</span>
                </label>
              </div>
            </div>

            <!-- Priority and Category -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                <select
                  v-model="taskData.priority"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500"
                >
                  <option value="low">🟢 Low</option>
                  <option value="medium">🟡 Medium</option>
                  <option value="high">🟠 High</option>
                  <option value="urgent">🔴 Urgent</option>
                </select>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select
                  v-model="taskData.category"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500"
                >
                  <option value="personal">👤 Personal</option>
                  <option value="office">🏢 Office</option>
                  <option value="learning">📚 Learning</option>
                  <option value="research">🔬 Research</option>
                </select>
              </div>
            </div>

            <!-- Due Date -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Due Date <span class="text-red-500">*</span>
              </label>
              <input
                v-model="taskData.dueDate"
                type="date"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500"
              />
            </div>

            <!-- Tags -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Tags</label>
              <div class="flex flex-wrap gap-2 mb-2">
                <span
                  v-for="tag in taskData.tags"
                  :key="tag"
                  class="inline-flex items-center px-2 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800"
                >
                  #{{ tag }}
                  <button
                    type="button"
                    @click="removeTag(tag)"
                    class="ml-1 text-blue-600 hover:text-blue-800"
                  >
                    ×
                  </button>
                </span>
              </div>
              <div class="flex gap-2">
                <input
                  v-model="newTag"
                  type="text"
                  placeholder="Add a tag..."
                  class="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500"
                  @keyup.enter="addTag"
                />
                <button
                  type="button"
                  @click="addTag"
                  class="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
                >
                  Add
                </button>
              </div>
            </div>

            <!-- Task Metadata -->
            <div class="bg-gray-50 rounded-lg p-4">
              <h4 class="text-sm font-medium text-gray-900 mb-2">Task Information</h4>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                <div>
                  <span class="font-medium">Created:</span>
                  {{ formatDate(task.createdAt) }}
                </div>
                <div>
                  <span class="font-medium">Last Updated:</span>
                  {{ formatDate(task.updatedAt) }}
                </div>
              </div>
            </div>
          </div>

          <!-- Form Actions -->
          <div class="flex justify-between mt-8 pt-6 border-t border-gray-200">
            <button
              type="button"
              @click="confirmDelete"
              class="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium"
            >
              Delete Task
            </button>

            <div class="flex space-x-3">
              <button
                type="button"
                @click="emit('close')"
                class="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium"
              >
                Save Changes
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import type { Task } from '@/types'

interface Props {
  task: Task
}

const props = defineProps<Props>()

const emit = defineEmits<{
  close: []
  updated: [task: Task]
  deleted: [taskId: number]
}>()

const taskData = ref({
  title: '',
  description: '',
  completed: false,
  dueDate: '',
  priority: 'medium' as Task['priority'],
  category: 'personal' as Task['category'],
  status: 'pending' as Task['status'],
  tags: [] as string[],
})

const newTag = ref<string>('')

function addTag(): void {
  const tag = newTag.value.trim().toLowerCase()
  if (tag && !taskData.value.tags.includes(tag)) {
    taskData.value.tags.push(tag)
    newTag.value = ''
  }
}

function removeTag(tag: string): void {
  taskData.value.tags = taskData.value.tags.filter((t) => t !== tag)
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function confirmDelete(): void {
  if (confirm(`Are you sure you want to delete "${props.task.title}"?`)) {
    emit('deleted', Number(props.task.id))
    emit('close')
  }
}

function handleSubmit(): void {
  const updatedTask: Task = {
    ...props.task,
    title: taskData.value.title,
    description: taskData.value.description || undefined,
    completed: taskData.value.completed,
    dueDate: taskData.value.dueDate,
    priority: taskData.value.priority,
    category: taskData.value.category,
    tags: taskData.value.tags,
    updatedAt: new Date().toISOString(),
  }

  // Auto-update status based on completion
  if (taskData.value.completed && taskData.value.status !== 'completed') {
    updatedTask.status = 'completed'
  } else if (!taskData.value.completed && taskData.value.status === 'completed') {
    updatedTask.status = 'pending'
  } else {
    updatedTask.status = taskData.value.status
  }

  emit('updated', updatedTask)
}

// Initialize form data with task props
onMounted(() => {
  taskData.value = {
    title: props.task.title,
    description: props.task.description || '',
    completed: props.task.completed,
    dueDate: props.task.dueDate,
    priority: props.task.priority,
    category: props.task.category,
    status: props.task.status || 'pending',
    tags: [...props.task.tags],
  }
})
</script>

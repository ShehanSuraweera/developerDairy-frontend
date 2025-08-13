<template>
  <div class="fixed inset-0 bg-black opacity-50 transition-opacity"></div>
  <div class="fixed inset-0 flex items-center justify-center z-50 p-4">
    <div class="bg-white rounded-lg w-full max-w-2xl max-h-screen overflow-y-auto">
      <div class="p-6">
        <div class="flex justify-between items-center mb-6">
          <h3 class="text-xl font-semibold text-gray-900">Add New Task</h3>
          <button
            @click="emit('close')"
            :disabled="isSubmitting"
            class="text-gray-400 hover:text-gray-600 p-1 disabled:opacity-50"
          >
            ✕
          </button>
        </div>

        <!-- Error Message -->
        <div v-if="errorMessage" class="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p class="text-sm text-red-600 flex items-center">
            <span class="mr-2">⚠️</span>
            {{ errorMessage }}
          </p>
        </div>

        <!-- Loading State -->
        <div v-if="isSubmitting" class="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p class="text-sm text-blue-600 flex items-center">
            <svg
              class="animate-spin -ml-1 mr-3 h-4 w-4 text-blue-600"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                class="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4"
              ></circle>
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            Creating task...
          </p>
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
                :disabled="isSubmitting"
                placeholder="What needs to be done?"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
              />
            </div>

            <!-- Description -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                v-model="taskData.description"
                rows="4"
                :disabled="isSubmitting"
                placeholder="Add more details about this task..."
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
              ></textarea>
            </div>

            <!-- Row 1: Priority and Category -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                <select
                  v-model="taskData.priority"
                  :disabled="isSubmitting"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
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
                  :disabled="isSubmitting"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
                >
                  <option value="personal">👤 Personal</option>
                  <option value="office">🏢 Office</option>
                  <option value="learning">📚 Learning</option>
                  <option value="research">🔬 Research</option>
                </select>
              </div>
            </div>

            <!-- Row 2: Due Date and Status -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Due Date <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="taskData.dueDate"
                  type="date"
                  required
                  :disabled="isSubmitting"
                  :min="today"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select
                  v-model="taskData.status"
                  :disabled="isSubmitting"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
                >
                  <option value="pending">📋 Pending</option>
                  <option value="in-progress">⏳ In Progress</option>
                  <option value="review">👀 Review</option>
                  <option value="completed">✅ Completed</option>
                </select>
              </div>
            </div>

            <!-- Project Assignment (if applicable) -->
            <div v-if="taskData.category === 'office' || taskData.category === 'research'">
              <label class="block text-sm font-medium text-gray-700 mb-2">Project</label>
              <select
                v-model="taskData.projectId"
                :disabled="isSubmitting"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
              >
                <option :value="undefined">No project assigned</option>
                <option v-for="project in availableProjects" :key="project.id" :value="project.id">
                  {{ project.name }}
                </option>
              </select>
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
                    :disabled="isSubmitting"
                    class="ml-1 text-blue-600 hover:text-blue-800 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    ×
                  </button>
                </span>
              </div>
              <div class="flex gap-2">
                <input
                  v-model="newTag"
                  type="text"
                  :disabled="isSubmitting"
                  placeholder="Add a tag..."
                  class="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
                  @keyup.enter="addTag"
                />
                <button
                  type="button"
                  @click="addTag"
                  :disabled="isSubmitting"
                  class="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Add Tag
                </button>
              </div>
            </div>

            <!-- Quick Actions -->
            <div class="bg-gray-50 rounded-lg p-4">
              <h4 class="text-sm font-medium text-gray-900 mb-3">Quick Actions</h4>
              <div class="flex flex-wrap gap-2">
                <button
                  type="button"
                  @click="setQuickDate('today')"
                  :disabled="isSubmitting"
                  class="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Due Today
                </button>
                <button
                  type="button"
                  @click="setQuickDate('tomorrow')"
                  :disabled="isSubmitting"
                  class="px-3 py-1 text-sm bg-green-100 text-green-700 rounded-full hover:bg-green-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Due Tomorrow
                </button>
                <button
                  type="button"
                  @click="setQuickDate('week')"
                  :disabled="isSubmitting"
                  class="px-3 py-1 text-sm bg-purple-100 text-purple-700 rounded-full hover:bg-purple-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Due This Week
                </button>
                <button
                  type="button"
                  @click="setQuickPriority('high')"
                  :disabled="isSubmitting"
                  class="px-3 py-1 text-sm bg-orange-100 text-orange-700 rounded-full hover:bg-orange-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  High Priority
                </button>
              </div>
            </div>
          </div>

          <!-- Form Actions -->
          <div class="flex justify-end space-x-3 mt-8 pt-6 border-t border-gray-200">
            <button
              type="button"
              @click="emit('close')"
              :disabled="isSubmitting"
              class="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              :disabled="isSubmitting || !taskData.title.trim() || !taskData.dueDate"
              class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center"
            >
              <svg
                v-if="isSubmitting"
                class="animate-spin -ml-1 mr-3 h-4 w-4 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  class="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  stroke-width="4"
                ></circle>
                <path
                  class="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              {{ isSubmitting ? 'Creating...' : 'Create Task' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import type { Task } from '@/types'
import { taskAPI } from '@/services/api'

interface Project {
  id: number
  name: string
  type: 'office' | 'research' | 'personal'
}

const emit = defineEmits<{
  close: []
  added: [task: Task]
}>()

// Reactive state
const isSubmitting = ref<boolean>(false)
const errorMessage = ref<string>('')

// Sample projects data - replace with actual data later
const availableProjects = ref<Project[]>([
  { id: 1, name: 'Daily Diary App', type: 'personal' },
  { id: 2, name: 'Final Year Research', type: 'research' },
  { id: 3, name: 'Office Project Alpha', type: 'office' },
])

const taskData = ref({
  title: '',
  description: '',
  priority: 'medium' as Task['priority'],
  category: 'personal' as Task['category'],
  dueDate: '',
  status: 'pending' as Task['status'],
  projectId: undefined as number | undefined,
  tags: [] as string[],
})

const newTag = ref<string>('')

const today = computed<string>(() => {
  return new Date().toISOString().split('T')[0]
})

// Functions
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

function setQuickDate(period: 'today' | 'tomorrow' | 'week'): void {
  const today = new Date()

  switch (period) {
    case 'today':
      taskData.value.dueDate = today.toISOString().split('T')[0]
      break
    case 'tomorrow':
      const tomorrow = new Date(today)
      tomorrow.setDate(tomorrow.getDate() + 1)
      taskData.value.dueDate = tomorrow.toISOString().split('T')[0]
      break
    case 'week':
      const nextWeek = new Date(today)
      nextWeek.setDate(nextWeek.getDate() + 7)
      taskData.value.dueDate = nextWeek.toISOString().split('T')[0]
      break
  }
}

function setQuickPriority(priority: Task['priority']): void {
  taskData.value.priority = priority
}

// Helper function to convert number to UUID string
function generateUUIDFromNumber(num: number): string {
  // Simple approach: pad the number and create a UUID-like string
  const paddedNum = num.toString().padStart(8, '0')
  return `${paddedNum}-0000-0000-0000-000000000000`
}

async function handleSubmit(): Promise<void> {
  if (isSubmitting.value) return

  isSubmitting.value = true
  errorMessage.value = ''

  try {
    // Prepare request data - CONVERT REACTIVE ARRAYS TO PLAIN ARRAYS
    const requestData = {
      title: taskData.value.title.trim(),
      description: taskData.value.description.trim() || null,
      dueDate: new Date(taskData.value.dueDate + 'T00:00:00Z').toISOString(),
      priority: taskData.value.priority,
      category: taskData.value.category,
      status: taskData.value.status,
      projectId: taskData.value.projectId ? generateUUIDFromNumber(taskData.value.projectId) : null, // ← Convert to UUID string
      tags: Array.from(taskData.value.tags),
    }

    console.log('Sending task data:', requestData)

    // Send POST request to backend
    const response = await taskAPI.createTask(requestData)

    console.log('Backend response:', response.data)

    // Check if request was successful
    if (response.status === 201 && response.data.task) {
      const createdTask: Task = response.data.task

      // Emit the created task to parent component
      emit('added', createdTask)

      // Reset form
      resetForm()

      // Close modal
      emit('close')
    } else {
      throw new Error('Unexpected response from server')
    }
  } catch (error: any) {
    console.error('Failed to create task:', error)

    if (error.response) {
      // Server responded with error status
      if (error.response.data?.error) {
        errorMessage.value = error.response.data.error
      } else {
        errorMessage.value = `Server error: ${error.response.status} ${error.response.statusText}`
      }
    } else if (error.request) {
      // Network error or server not responding
      errorMessage.value =
        'Cannot connect to server. Make sure the backend is running on port 8080.'
    } else {
      // Other error
      errorMessage.value = error.message || 'An unexpected error occurred while creating the task.'
    }
  } finally {
    isSubmitting.value = false
  }
}

function resetForm(): void {
  taskData.value = {
    title: '',
    description: '',
    priority: 'medium',
    category: 'personal',
    dueDate: '',
    status: 'pending',
    projectId: undefined,
    tags: [],
  }
  newTag.value = ''
  errorMessage.value = ''
}

// Set default due date to today when component mounts
onMounted(() => {
  if (!taskData.value.dueDate) {
    taskData.value.dueDate = today.value
  }
})
</script>

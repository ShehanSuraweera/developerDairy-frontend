<template>
  <div class="fixed inset-0 bg-black opacity-50 transition-opacity"></div>
  <div class="fixed inset-0 flex items-center justify-center z-50 p-4">
    <div class="bg-white rounded-lg w-full max-w-md">
      <div class="p-6">
        <div class="flex justify-between items-center mb-6">
          <h3 class="text-lg font-semibold text-gray-900">Quick Add Task ⚡</h3>
          <button @click="emit('close')" class="text-gray-400 hover:text-gray-600 p-1">✕</button>
        </div>

        <form @submit.prevent="handleSubmit">
          <div class="space-y-4">
            <!-- Task Title -->
            <div>
              <input
                v-model="taskData.title"
                type="text"
                required
                placeholder="What needs to be done?"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500 text-lg"
                autofocus
              />
            </div>

            <!-- Quick Settings Row -->
            <div class="grid grid-cols-2 gap-3">
              <select
                v-model="taskData.priority"
                class="px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500"
              >
                <option value="low">🟢 Low</option>
                <option value="medium">🟡 Medium</option>
                <option value="high">🟠 High</option>
                <option value="urgent">🔴 Urgent</option>
              </select>

              <select
                v-model="taskData.category"
                class="px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500"
              >
                <option value="personal">👤 Personal</option>
                <option value="office">🏢 Office</option>
                <option value="learning">📚 Learning</option>
                <option value="research">🔬 Research</option>
              </select>
            </div>

            <!-- Due Date -->
            <div>
              <input
                v-model="taskData.dueDate"
                type="date"
                :min="today"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500"
              />
            </div>

            <!-- Quick Date Buttons -->
            <div class="flex gap-2">
              <button
                type="button"
                @click="setQuickDate('today')"
                class="flex-1 px-3 py-2 text-sm bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200"
              >
                Today
              </button>
              <button
                type="button"
                @click="setQuickDate('tomorrow')"
                class="flex-1 px-3 py-2 text-sm bg-green-100 text-green-700 rounded-lg hover:bg-green-200"
              >
                Tomorrow
              </button>
              <button
                type="button"
                @click="setQuickDate('week')"
                class="flex-1 px-3 py-2 text-sm bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200"
              >
                Next Week
              </button>
            </div>

            <!-- Description (Optional) -->
            <div>
              <textarea
                v-model="taskData.description"
                rows="2"
                placeholder="Quick description (optional)..."
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500"
              ></textarea>
            </div>
          </div>

          <!-- Form Actions -->
          <div class="flex justify-end space-x-3 mt-6">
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
              Add Task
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

const emit = defineEmits<{
  close: []
  added: [task: Task]
}>()

const taskData = ref({
  title: '',
  description: '',
  priority: 'medium' as Task['priority'],
  category: 'personal' as Task['category'],
  dueDate: '',
})

const today = computed<string>(() => {
  return new Date().toISOString().split('T')[0]
})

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

function handleSubmit(): void {
  if (!taskData.value.dueDate) {
    taskData.value.dueDate = today.value
  }

  const now = new Date().toISOString()

  const newTask: Task = {
    id: Date.now(),
    title: taskData.value.title,
    description: taskData.value.description || undefined,
    completed: false,
    dueDate: taskData.value.dueDate,
    priority: taskData.value.priority,
    category: taskData.value.category,
    tags: [],
    createdAt: now,
    updatedAt: now,
    status: 'pending', // or another default status value as defined in your Task type
  }

  emit('added', newTask)
}

// Set default due date to today when component mounts
onMounted(() => {
  taskData.value.dueDate = today.value
})
</script>

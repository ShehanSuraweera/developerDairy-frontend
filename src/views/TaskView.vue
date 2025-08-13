<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-7xl mx-auto py-6 px-4">
      <!-- Header Section -->
      <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 class="text-3xl font-bold text-gray-900 mb-2">Task Hub ✅</h1>
          <p class="text-gray-600">
            Manage your daily tasks, office work, learning goals, and research milestones.
          </p>
        </div>
        <div class="mt-4 md:mt-0 flex space-x-3">
          <button
            @click="showAddTaskModal = true"
            class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium flex items-center"
          >
            <span class="mr-2">➕</span>
            Add Task
          </button>
          <button
            @click="showQuickAddModal = true"
            class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium flex items-center"
          >
            <span class="mr-2">⚡</span>
            Quick Add
          </button>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        <StatCard title="Total Tasks" :value="totalTasks" icon="📋" color="blue" />
        <StatCard
          title="Today's Tasks"
          :value="todayTasks"
          :completed="todayCompleted"
          icon="📅"
          color="orange"
        />
        <StatCard title="In Progress" :value="inProgressTasks" icon="⏳" color="yellow" />
        <StatCard title="Completed" :value="completedTasks" icon="✅" color="green" />
        <StatCard title="Overdue" :value="overdueTasks" icon="🚨" color="red" />
      </div>

      <!-- Filters and Search -->
      <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div class="flex flex-col lg:flex-row gap-4">
          <!-- Search -->
          <div class="flex-1">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search tasks, descriptions, or tags..."
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500"
            />
          </div>

          <!-- Category Filter -->
          <div class="md:w-48">
            <select
              v-model="selectedCategory"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500"
            >
              <option value="">All Categories</option>
              <option value="personal">Personal</option>
              <option value="office">Office</option>
              <option value="learning">Learning</option>
              <option value="research">Research</option>
            </select>
          </div>

          <!-- Priority Filter -->
          <div class="md:w-48">
            <select
              v-model="selectedPriority"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500"
            >
              <option value="">All Priorities</option>
              <option value="urgent">Urgent</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>

          <!-- Status Filter -->
          <div class="md:w-48">
            <select
              v-model="selectedStatus"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500"
            >
              <option value="">All Status</option>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <!-- Date Filter -->
          <div class="md:w-48">
            <select
              v-model="selectedDateFilter"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500"
            >
              <option value="">All Dates</option>
              <option value="today">Today</option>
              <option value="tomorrow">Tomorrow</option>
              <option value="this-week">This Week</option>
              <option value="overdue">Overdue</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Task Actions Bar -->
      <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div class="flex flex-wrap gap-2 mb-4 md:mb-0">
          <button
            @click="viewMode = 'kanban'"
            class="px-3 py-2 rounded-lg font-medium transition-colors"
            :class="
              viewMode === 'kanban'
                ? 'bg-blue-100 text-blue-700'
                : 'text-gray-600 hover:text-gray-900'
            "
          >
            📊 Kanban
          </button>
          <button
            @click="viewMode = 'list'"
            class="px-3 py-2 rounded-lg font-medium transition-colors"
            :class="
              viewMode === 'list'
                ? 'bg-blue-100 text-blue-700'
                : 'text-gray-600 hover:text-gray-900'
            "
          >
            📄 List
          </button>
          <button
            @click="viewMode = 'calendar'"
            class="px-3 py-2 rounded-lg font-medium transition-colors"
            :class="
              viewMode === 'calendar'
                ? 'bg-blue-100 text-blue-700'
                : 'text-gray-600 hover:text-gray-900'
            "
          >
            📅 Calendar
          </button>
        </div>

        <div class="flex items-center space-x-4 text-sm text-gray-600">
          <span>{{ filteredTasks.length }} tasks found</span>
          <select v-model="sortBy" class="border border-gray-300 rounded px-2 py-1 text-sm">
            <option value="dueDate">Due Date</option>
            <option value="priority">Priority</option>
            <option value="created">Created Date</option>
            <option value="title">Title A-Z</option>
            <option value="category">Category</option>
          </select>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="filteredTasks.length === 0" class="text-center py-12">
        <div class="text-gray-400 text-6xl mb-4">✅</div>
        <h3 class="text-xl font-medium text-gray-900 mb-2">No tasks found</h3>
        <p class="text-gray-600 mb-4">Start organizing your work by creating your first task</p>
        <button
          @click="showAddTaskModal = true"
          class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium"
        >
          Create Your First Task
        </button>
      </div>

      <!-- Kanban View -->
      <div
        v-else-if="viewMode === 'kanban'"
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <KanbanColumn
          v-for="column in kanbanColumns"
          :key="column.id"
          :column="column"
          :tasks="getTasksByStatus(column.status)"
          @task-moved="moveTask"
          @edit-task="editTask"
          @delete-task="deleteTask"
          @toggle-task="toggleTask"
        />
      </div>

      <!-- List View -->
      <div v-else-if="viewMode === 'list'" class="space-y-3">
        <TaskItem
          v-for="task in filteredTasks"
          :key="task.id"
          :task="task"
          @toggle="toggleTask"
          @edit="editTask"
          @delete="deleteTask"
        />
      </div>

      <!-- Calendar View -->
      <div
        v-else-if="viewMode === 'calendar'"
        class="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
      >
        <TaskCalendar
          :tasks="filteredTasks"
          @date-selected="filterByDate"
          @task-clicked="editTask"
        />
      </div>

      <!-- Bulk Actions (when tasks are selected) -->
      <div
        v-if="selectedTasks.length > 0"
        class="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-white rounded-lg shadow-lg border border-gray-200 p-4 flex items-center space-x-4"
      >
        <span class="text-sm font-medium text-gray-700">
          {{ selectedTasks.length }} task(s) selected
        </span>
        <button
          @click="bulkMarkComplete"
          class="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm"
        >
          Mark Complete
        </button>
        <button
          @click="bulkChangePriority"
          class="bg-orange-600 hover:bg-orange-700 text-white px-3 py-1 rounded text-sm"
        >
          Change Priority
        </button>
        <button
          @click="bulkDelete"
          class="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm"
        >
          Delete
        </button>
        <button
          @click="clearSelection"
          class="text-gray-600 hover:text-gray-800 px-3 py-1 rounded text-sm"
        >
          Clear
        </button>
      </div>
    </div>

    <!-- Add Task Modal -->
    <AddTaskModal
      v-if="showAddTaskModal"
      @close="showAddTaskModal = false"
      @added="handleTaskAdded"
    />

    <!-- Quick Add Modal -->
    <QuickAddTaskModal
      v-if="showQuickAddModal"
      @close="showQuickAddModal = false"
      @added="handleTaskAdded"
    />

    <!-- Edit Task Modal -->
    <EditTaskModal
      v-if="showEditModal && editingTask"
      :task="editingTask"
      @close="closeEditModal"
      @updated="handleTaskUpdated"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import type { Task } from '@/types'
import { taskAPI } from '@/services/api'

// Import components
import StatCard from '@/components/StatCard.vue'
import TaskItem from '@/components/TaskItem.vue'
import KanbanColumn from '@/components/KanbanColumn.vue'
import TaskCalendar from '@/components/TaskCalendar.vue'
import AddTaskModal from '@/components/AddTaskModal.vue'
import QuickAddTaskModal from '@/components/QuickAddTaskModal.vue'
import EditTaskModal from '@/components/EditTaskModal.vue'

// Reactive state
const searchQuery = ref<string>('')
const selectedCategory = ref<string>('')
const selectedPriority = ref<string>('')
const selectedStatus = ref<string>('')
const selectedDateFilter = ref<string>('')
const viewMode = ref<'kanban' | 'list' | 'calendar'>('list')
const sortBy = ref<string>('dueDate')

const showAddTaskModal = ref<boolean>(false)
const showQuickAddModal = ref<boolean>(false)
const showEditModal = ref<boolean>(false)
const editingTask = ref<Task | null>(null)

const tasks = ref<Task[]>([])
const selectedTasks = ref<number[]>([])
const loading = ref<boolean>(false)
const error = ref<string>('')

// Stats from API
const stats = ref({
  total: 0,
  completed: 0,
  pending: 0,
  inProgress: 0,
  overdue: 0,
})

// Kanban columns configuration
const kanbanColumns = [
  { id: 'todo', title: 'To Do', status: 'pending', color: 'gray' },
  { id: 'progress', title: 'In Progress', status: 'in-progress', color: 'blue' },
  { id: 'review', title: 'Review', status: 'review', color: 'yellow' },
  { id: 'done', title: 'Done', status: 'completed', color: 'green' },
]

// API Functions
async function loadTasks(): Promise<void> {
  try {
    loading.value = true
    error.value = ''

    // Build filters object
    const filters: any = {}
    if (searchQuery.value) filters.search = searchQuery.value
    if (selectedCategory.value) filters.category = selectedCategory.value
    if (selectedPriority.value) filters.priority = selectedPriority.value
    if (selectedStatus.value) filters.status = selectedStatus.value
    if (selectedDateFilter.value) filters.dateFilter = selectedDateFilter.value
    if (sortBy.value) filters.sortBy = sortBy.value

    const response = await taskAPI.getTasks(filters)
    tasks.value = response.data.tasks || response.data || []
  } catch (err) {
    console.error('Failed to load tasks:', err)
    error.value = 'Failed to load tasks. Please try again.'
    tasks.value = []
  } finally {
    loading.value = false
  }
}

async function loadStats(): Promise<void> {
  try {
    const response = await taskAPI.getStats()
    stats.value = response.data
  } catch (err) {
    console.error('Failed to load stats:', err)
  }
}

async function handleTaskAdded(taskData: Partial<Task>): Promise<void> {
  try {
    loading.value = true
    const response = await taskAPI.createTask(taskData)
    const newTask = response.data

    // Add the new task to the local array
    tasks.value.unshift(newTask)

    // Close modals
    showAddTaskModal.value = false
    showQuickAddModal.value = false

    // Refresh stats
    await loadStats()

    error.value = ''
  } catch (err) {
    console.error('Failed to create task:', err)
    error.value = 'Failed to create task. Please try again.'
  } finally {
    loading.value = false
  }
}

async function toggleTask(taskId: number): Promise<void> {
  try {
    const task = tasks.value.find((t) => Number(t.id) === Number(taskId))
    if (!task) return

    const updatedData = {
      completed: !task.completed,
      status: !task.completed ? 'completed' : 'pending',
      updatedAt: new Date().toISOString(),
    }

    const response = await taskAPI.updateTask(taskId.toString(), updatedData)
    const updatedTask = response.data

    // Update local state
    const index = tasks.value.findIndex((t) => Number(t.id) === Number(taskId))
    if (index !== -1) {
      tasks.value[index] = { ...tasks.value[index], ...updatedTask }
    }

    // Refresh stats
    await loadStats()
  } catch (err) {
    console.error('Failed to update task:', err)
    error.value = 'Failed to update task. Please try again.'
  }
}

async function editTask(taskId: number): Promise<void> {
  try {
    const response = await taskAPI.getTask(taskId.toString())
    editingTask.value = response.data
    showEditModal.value = true
  } catch (err) {
    console.error('Failed to fetch task for editing:', err)
    error.value = 'Failed to load task details.'
  }
}

async function handleTaskUpdated(updatedTaskData: Partial<Task>): Promise<void> {
  try {
    if (!editingTask.value) return

    loading.value = true
    const response = await taskAPI.updateTask(editingTask.value.id.toString(), updatedTaskData)
    const updatedTask = response.data

    // Update local state
    const index = tasks.value.findIndex((t) => t.id === editingTask.value!.id)
    if (index !== -1) {
      tasks.value[index] = updatedTask
    }

    closeEditModal()
    await loadStats()
    error.value = ''
  } catch (err) {
    console.error('Failed to update task:', err)
    error.value = 'Failed to update task. Please try again.'
  } finally {
    loading.value = false
  }
}

async function deleteTask(taskId: number): Promise<void> {
  if (!confirm('Are you sure you want to delete this task?')) return

  try {
    loading.value = true
    await taskAPI.deleteTask(taskId.toString())

    // Remove from local state
    tasks.value = tasks.value.filter((t) => Number(t.id) !== Number(taskId))

    // Refresh stats
    await loadStats()
    error.value = ''
  } catch (err) {
    console.error('Failed to delete task:', err)
    error.value = 'Failed to delete task. Please try again.'
  } finally {
    loading.value = false
  }
}

async function moveTask(taskId: number, newStatus: string): Promise<void> {
  const allowedStatuses = ['completed', 'pending', 'in-progress', 'review', 'cancelled']
  if (!allowedStatuses.includes(newStatus)) return

  try {
    const updatedData = {
      status: newStatus,
      completed: newStatus === 'completed',
      updatedAt: new Date().toISOString(),
    }

    const response = await taskAPI.updateTask(taskId.toString(), updatedData)
    const updatedTask = response.data

    // Update local state
    const index = tasks.value.findIndex((t) => Number(t.id) === Number(taskId))
    if (index !== -1) {
      tasks.value[index] = { ...tasks.value[index], ...updatedTask }
    }

    await loadStats()
  } catch (err) {
    console.error('Failed to move task:', err)
    error.value = 'Failed to move task. Please try again.'
  }
}

// Bulk Actions
async function bulkMarkComplete(): Promise<void> {
  try {
    loading.value = true
    const promises = selectedTasks.value.map((taskId) =>
      taskAPI.updateTask(taskId.toString(), {
        completed: true,
        status: 'completed',
        updatedAt: new Date().toISOString(),
      }),
    )

    await Promise.allSettled(promises)

    // Reload tasks to get fresh data
    await loadTasks()
    await loadStats()
    clearSelection()
    error.value = ''
  } catch (err) {
    console.error('Failed to bulk update tasks:', err)
    error.value = 'Some tasks failed to update. Please try again.'
  } finally {
    loading.value = false
  }
}

async function bulkChangePriority(): Promise<void> {
  const newPriority = prompt('Enter new priority (urgent, high, medium, low):')
  if (!newPriority || !['urgent', 'high', 'medium', 'low'].includes(newPriority)) return

  try {
    loading.value = true
    const promises = selectedTasks.value.map((taskId) =>
      taskAPI.updateTask(taskId.toString(), {
        priority: newPriority as Task['priority'],
        updatedAt: new Date().toISOString(),
      }),
    )

    await Promise.allSettled(promises)

    // Reload tasks to get fresh data
    await loadTasks()
    clearSelection()
    error.value = ''
  } catch (err) {
    console.error('Failed to bulk update priorities:', err)
    error.value = 'Some tasks failed to update. Please try again.'
  } finally {
    loading.value = false
  }
}

async function bulkDelete(): Promise<void> {
  if (!confirm(`Are you sure you want to delete ${selectedTasks.value.length} tasks?`)) return

  try {
    loading.value = true
    const promises = selectedTasks.value.map((taskId) => taskAPI.deleteTask(taskId.toString()))

    await Promise.allSettled(promises)

    // Reload tasks to get fresh data
    await loadTasks()
    await loadStats()
    clearSelection()
    error.value = ''
  } catch (err) {
    console.error('Failed to bulk delete tasks:', err)
    error.value = 'Some tasks failed to delete. Please try again.'
  } finally {
    loading.value = false
  }
}

function clearSelection(): void {
  selectedTasks.value = []
}

function closeEditModal(): void {
  showEditModal.value = false
  editingTask.value = null
}

function filterByDate(date: Date): void {
  // Handle calendar date selection
  selectedDateFilter.value = date.toISOString().split('T')[0]
  loadTasks() // Reload with new filter
}

// Computed properties using API stats when available
const totalTasks = computed<number>(() => stats.value.total || tasks.value.length)

const todayTasks = computed<number>(() => {
  const today = new Date().toDateString()
  return tasks.value.filter((t) => new Date(t.dueDate).toDateString() === today).length
})

const todayCompleted = computed<number>(() => {
  const today = new Date().toDateString()
  return tasks.value.filter((t) => new Date(t.dueDate).toDateString() === today && t.completed)
    .length
})

const inProgressTasks = computed<number>(
  () =>
    stats.value.inProgress ||
    tasks.value.filter((t) => !t.completed && t.status !== 'cancelled').length,
)

const completedTasks = computed<number>(
  () => stats.value.completed || tasks.value.filter((t) => t.completed).length,
)

const overdueTasks = computed<number>(() => {
  if (stats.value.overdue) return stats.value.overdue

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return tasks.value.filter((t) => !t.completed && new Date(t.dueDate) < today).length
})

const filteredTasks = computed<Task[]>(() => {
  // If using server-side filtering, return tasks as-is
  // If client-side filtering is needed, implement here
  return tasks.value
})

// Functions for Kanban view
function getTasksByStatus(status: string): Task[] {
  return tasks.value.filter((task) => {
    if (status === 'pending') return !task.completed && (!task.status || task.status === 'pending')
    if (status === 'completed') return task.completed
    return task.status === status
  })
}

// Watch for filter changes and reload tasks
import { watch } from 'vue'

let filterDebounceTimer: ReturnType<typeof setTimeout> | null = null

watch(
  [searchQuery, selectedCategory, selectedPriority, selectedStatus, selectedDateFilter, sortBy],
  () => {
    if (filterDebounceTimer) clearTimeout(filterDebounceTimer)
    filterDebounceTimer = setTimeout(() => {
      loadTasks()
    }, 300)
  },
)

// Load data on component mount
onMounted(async () => {
  await Promise.all([loadTasks(), loadStats()])
})
</script>

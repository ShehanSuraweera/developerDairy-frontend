<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header Section -->
    <!-- <div class="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
      <div class="max-w-7xl mx-auto px-4 py-6">
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center">
          <div>
            <h1 class="text-2xl md:text-3xl font-bold">
              Welcome back, Developer! 👨‍💻
            </h1>
            <p class="text-blue-100 mt-1">{{ currentDate }}</p>
          </div>
          <div class="mt-4 md:mt-0 flex space-x-3">
            <button
              @click="showQuickAdd = true"
              class="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg font-medium transition-colors"
            >
              + Quick Add
            </button>
            <button
              @click="showDailyReflection = true"
              class="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg font-medium transition-colors"
            >
              📝 Daily Log
            </button>
          </div>
        </div>
      </div>
    </div> -->

    <div class="max-w-7xl mx-auto px-4 py-6">
      <!-- Quick Stats Grid -->
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        <StatCard
          title="Today's Tasks"
          :value="stats.tasksToday"
          :completed="stats.tasksCompleted"
          icon="✅"
          color="blue"
        />
        <StatCard
          title="Learning Queue"
          :value="stats.learningResources"
          icon="📚"
          color="green"
        />
        <StatCard
          title="Active Projects"
          :value="stats.activeProjects"
          icon="🚀"
          color="purple"
        />
        <StatCard
          title="Research Progress"
          :value="`${stats.researchProgress}%`"
          icon="🔬"
          color="orange"
        />
        <StatCard
          title="Weekly Learning"
          :value="`${stats.weeklyLearningHours}h`"
          icon="⏰"
          color="indigo"
        />
        <StatCard
          title="Productivity"
          :value="todayProductivity"
          icon="📊"
          color="pink"
        />
      </div>

      <!-- Main Content Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Left Column -->
        <div class="lg:col-span-2 space-y-6">
          <!-- Today's Focus -->
          <DashboardCard title="Today's Focus" icon="🎯">
            <div class="space-y-4">
              <!-- Priority Tasks -->
              <div>
                <h4 class="font-medium text-gray-900 mb-2">Priority Tasks</h4>
                <div class="space-y-2">
                  <TaskItem
                    v-for="task in priorityTasks"
                    :key="task.id"
                    :task="task"
                    @toggle="toggleTask"
                    compact
                  />
                </div>
              </div>

              <!-- Learning Goals -->
              <div>
                <h4 class="font-medium text-gray-900 mb-2">Learning Goals</h4>
                <div class="space-y-2">
                  <LearningItem
                    v-for="resource in todayLearning"
                    :key="resource.id"
                    :resource="resource"
                    compact
                  />
                </div>
              </div>
            </div>
          </DashboardCard>

          <!-- Recent Activity -->
          <DashboardCard title="Recent Activity" icon="⚡">
            <div class="space-y-3">
              <ActivityItem
                v-for="activity in recentActivities"
                :key="activity.id"
                :activity="activity"
              />
            </div>
          </DashboardCard>

          <!-- Learning Progress -->
          <DashboardCard title="Learning Progress" icon="📈">
            <div class="space-y-4">
              <div
                v-for="tech in learningProgress"
                :key="tech.name"
                class="flex items-center justify-between"
              >
                <div class="flex items-center space-x-3">
                  <div class="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                       :class="getTechColor(tech.name)">
                    {{ tech.name.charAt(0) }}
                  </div>
                  <div>
                    <p class="font-medium text-gray-900">{{ tech.name }}</p>
                    <p class="text-sm text-gray-600">{{ tech.resources }} resources</p>
                  </div>
                </div>
                <div class="flex items-center space-x-2">
                  <div class="w-16 bg-gray-200 rounded-full h-2">
                    <div
                      class="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      :style="{ width: `${tech.progress}%` }"
                    ></div>
                  </div>
                  <span class="text-sm font-medium text-gray-600">{{ tech.progress }}%</span>
                </div>
              </div>
            </div>
          </DashboardCard>
        </div>

        <!-- Right Column -->
        <div class="space-y-6">
          <!-- Quick Actions -->
          <DashboardCard title="Quick Actions" icon="⚡">
            <div class="grid grid-cols-2 gap-3">
              <QuickActionButton
                @click="navigateTo('/tasks/new')"
                icon="✅"
                label="Add Task"
                color="blue"
              />
              <QuickActionButton
                @click="navigateTo('/learning/new')"
                icon="📚"
                label="Save Resource"
                color="green"
              />
              <QuickActionButton
                @click="navigateTo('/projects')"
                icon="🚀"
                label="Manage Projects"
                color="purple"
              />
              <QuickActionButton
                @click="navigateTo('/research')"
                icon="🔬"
                label="Research Hub"
                color="orange"
              />
            </div>
          </DashboardCard>

          <!-- Active Projects -->
          <DashboardCard title="Active Projects" icon="🚀">
            <div class="space-y-3">
              <ProjectCard
                v-for="project in activeProjects"
                :key="project.id"
                :project="project"
                @click="viewProject(project.id)"
                compact
              />
            </div>
            <router-link
              to="/projects"
              class="text-sm text-blue-600 hover:text-blue-800 font-medium mt-3 inline-block"
            >
              View all projects →
            </router-link>
          </DashboardCard>

          <!-- Research Status -->
          <DashboardCard title="Research Status" icon="🔬">
            <div class="space-y-4">
              <div class="text-center">
                <div class="relative w-20 h-20 mx-auto mb-3">
                  <svg class="w-20 h-20 transform -rotate-90">
                    <circle
                      cx="40"
                      cy="40"
                      r="32"
                      stroke="currentColor"
                      stroke-width="6"
                      fill="none"
                      class="text-gray-200"
                    />
                    <circle
                      cx="40"
                      cy="40"
                      r="32"
                      stroke="currentColor"
                      stroke-width="6"
                      fill="none"
                      stroke-linecap="round"
                      class="text-orange-500"
                      :stroke-dasharray="circumference"
                      :stroke-dashoffset="circumference - (stats.researchProgress / 100) * circumference"
                    />
                  </svg>
                  <div class="absolute inset-0 flex items-center justify-center">
                    <span class="text-lg font-bold text-gray-900">{{ stats.researchProgress }}%</span>
                  </div>
                </div>
                <p class="text-sm text-gray-600">Overall Progress</p>
              </div>
              
              <div class="space-y-2">
                <div
                  v-for="milestone in researchMilestones"
                  :key="milestone.id"
                  class="flex items-center justify-between text-sm"
                >
                  <span class="text-gray-600">{{ milestone.name }}</span>
                  <span
                    class="px-2 py-1 rounded-full text-xs font-medium"
                    :class="getMilestoneStatusClass(milestone.status)"
                  >
                    {{ milestone.status }}
                  </span>
                </div>
              </div>
            </div>
          </DashboardCard>

          <!-- Mood & Productivity -->
          <DashboardCard title="Today's Vibe" icon="😊">
            <div class="text-center space-y-3">
              <div class="flex justify-center space-x-2">
                <button
                  v-for="mood in moods"
                  :key="mood.value"
                  @click="updateMood(mood.value)"
                  class="w-10 h-10 rounded-full flex items-center justify-center transition-all"
                  :class="currentMood === mood.value 
                    ? 'bg-blue-100 ring-2 ring-blue-500 scale-110' 
                    : 'hover:bg-gray-100'"
                >
                  {{ mood.emoji }}
                </button>
              </div>
              <p class="text-sm text-gray-600">How are you feeling today?</p>
            </div>
          </DashboardCard>
        </div>
      </div>
    </div>

    <!-- Quick Add Modal -->
    <QuickAddModal
      v-if="showQuickAdd"
      @close="showQuickAdd = false"
      @added="handleQuickAdd"
    />

    <!-- Daily Reflection Modal -->
    <DailyReflectionModal
      v-if="showDailyReflection"
      @close="showDailyReflection = false"
      @saved="handleDailyReflection"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import type { Task, LearningResource, Project, QuickStats, DailyEntry } from '@/types'

// Components (we'll create these separately)
import StatCard from '@/components/StatCard.vue'
import DashboardCard from '@/components/DashboardCard.vue'
import TaskItem from '@/components/TaskItem.vue'
import LearningItem from '@/components/LearningItem.vue'
import ActivityItem from '@/components/ActivityItem.vue'
import ProjectCard from '@/components/ProjectCard.vue'
import QuickActionButton from '@/components/QuickActionButton.vue'
import QuickAddModal from '@/components/QuickAddModal.vue'
import DailyReflectionModal from '@/components/DailyReflectionModal.vue'

const router = useRouter()

// Reactive data
const showQuickAdd = ref<boolean>(false)
const showDailyReflection = ref<boolean>(false)
const currentMood = ref<string>('good')

const stats = ref<QuickStats>({
  tasksToday: 8,
  tasksCompleted: 3,
  learningResources: 12,
  activeProjects: 4,
  researchProgress: 65,
  weeklyLearningHours: 18
})

const priorityTasks = ref<Task[]>([])
const todayLearning = ref<LearningResource[]>([])
const activeProjects = ref<Project[]>([])
const recentActivities = ref<any[]>([])
const learningProgress = ref<any[]>([])
const researchMilestones = ref<any[]>([])

// Computed properties
const currentDate = computed<string>(() => {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
})

const todayProductivity = computed<string>(() => {
  const completed = stats.value.tasksCompleted
  const total = stats.value.tasksToday
  return total > 0 ? `${Math.round((completed / total) * 100)}%` : '0%'
})

const circumference = computed<number>(() => 2 * Math.PI * 32)

const moods = [
  { value: 'excellent', emoji: '🤩' },
  { value: 'good', emoji: '😊' },
  { value: 'okay', emoji: '😐' },
  { value: 'challenging', emoji: '😅' },
  { value: 'difficult', emoji: '😰' }
]

// Functions
function navigateTo(path: string): void {
  router.push(path)
}

function toggleTask(taskId: number): void {
  // Implementation for toggling task completion
  console.log('Toggle task:', taskId)
}

function viewProject(projectId: number): void {
  router.push(`/projects/${projectId}`)
}

function updateMood(mood: string): void {
  currentMood.value = mood
  // Save to backend
}

function getTechColor(tech: string): string {
  const colors = [
    'bg-blue-100 text-blue-800',
    'bg-green-100 text-green-800',
    'bg-purple-100 text-purple-800',
    'bg-orange-100 text-orange-800',
    'bg-pink-100 text-pink-800'
  ]
  return colors[tech.length % colors.length]
}

function getMilestoneStatusClass(status: string): string {
  switch (status) {
    case 'completed':
      return 'bg-green-100 text-green-800'
    case 'in-progress':
      return 'bg-blue-100 text-blue-800'
    case 'pending':
      return 'bg-gray-100 text-gray-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

function handleQuickAdd(data: any): void {
  // Handle quick add functionality
  console.log('Quick add:', data)
  showQuickAdd.value = false
}

function handleDailyReflection(data: DailyEntry): void {
  // Handle daily reflection save
  console.log('Daily reflection:', data)
  showDailyReflection.value = false
}

function loadDashboardData(): void {
  // Load sample data - will connect to Supabase later
  const now = new Date().toISOString()
  
  priorityTasks.value = [
    {
      id: 1,
      title: 'Complete TypeScript learning module',
      completed: false,
      dueDate: '2025-08-12',
      priority: 'high',
      category: 'learning',
      tags: ['typescript', 'frontend'],
      createdAt: now,
      updatedAt: now
    },
    {
      id: 2,
      title: 'Review research paper on AI ethics',
      completed: false,
      dueDate: '2025-08-12',
      priority: 'urgent',
      category: 'research',
      tags: ['research', 'ai', 'ethics'],
      createdAt: now,
      updatedAt: now
    }
  ]

  todayLearning.value = [
    {
      id: 1,
      title: 'Vue 3 Composition API Deep Dive',
      type: 'article',
      url: 'https://vuejs.org/guide/composition-api',
      technology: 'Vue.js',
      status: 'reading',
      estimatedTime: 45,
      createdAt: now,
      updatedAt: now
    }
  ]

  activeProjects.value = [
    {
      id: 1,
      name: 'Daily Diary App',
      type: 'personal',
      status: 'active',
      priority: 'high',
      progress: 35,
      startDate: '2025-08-01',
      technologies: ['Vue.js', 'TypeScript', 'Go', 'Supabase'],
      resources: [],
      createdAt: now,
      updatedAt: now
    }
  ]

  learningProgress.value = [
    { name: 'Vue.js', progress: 75, resources: 8 },
    { name: 'TypeScript', progress: 60, resources: 5 },
    { name: 'Go', progress: 40, resources: 12 },
    { name: 'Supabase', progress: 30, resources: 4 }
  ]

  researchMilestones.value = [
    { id: 1, name: 'Literature Review', status: 'completed' },
    { id: 2, name: 'Methodology', status: 'in-progress' },
    { id: 3, name: 'Data Collection', status: 'pending' },
    { id: 4, name: 'Analysis', status: 'pending' }
  ]

  recentActivities.value = [
    {
      id: 1,
      type: 'task_completed',
      description: 'Completed "Set up TypeScript configuration"',
      timestamp: new Date(Date.now() - 1800000).toISOString()
    },
    {
      id: 2,
      type: 'learning_added',
      description: 'Added "Advanced Go Patterns" to learning queue',
      timestamp: new Date(Date.now() - 3600000).toISOString()
    }
  ]
}

// Load data on component mount
onMounted(() => {
  loadDashboardData()
})
</script>

<style scoped>
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>

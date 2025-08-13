<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-7xl mx-auto py-6 px-4">
      <!-- Header Section -->
      <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 class="text-3xl font-bold text-gray-900 mb-2">Learning Hub 📚</h1>
          <p class="text-gray-600">Track your learning journey, save resources, and monitor progress across technologies.</p>
        </div>
        <div class="mt-4 md:mt-0 flex space-x-3">
          <button
            @click="showAddResourceModal = true"
            class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium flex items-center"
          >
            <span class="mr-2">➕</span>
            Add Resource
          </button>
          <button
            @click="showImportModal = true"
            class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium flex items-center"
          >
            <span class="mr-2">📥</span>
            Import URL
          </button>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Total Resources"
          :value="totalResources"
          icon="📚"
          color="blue"
        />
        <StatCard
          title="In Progress"
          :value="inProgressCount"
          icon="⏳"
          color="yellow"
        />
        <StatCard
          title="Completed"
          :value="completedCount"
          icon="✅"
          color="green"
        />
        <StatCard
          title="This Week"
          :value="weeklyHours"
          icon="⚡"
          color="purple"
        />
      </div>

      <!-- Filters and Search -->
      <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div class="flex flex-col md:flex-row gap-4">
          <!-- Search -->
          <div class="flex-1">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search resources, technologies, or topics..."
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500"
            >
          </div>
          
          <!-- Technology Filter -->
          <div class="md:w-48">
            <select
              v-model="selectedTechnology"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500"
            >
              <option value="">All Technologies</option>
              <option v-for="tech in technologies" :key="tech" :value="tech">
                {{ tech }}
              </option>
            </select>
          </div>
          
          <!-- Status Filter -->
          <div class="md:w-48">
            <select
              v-model="selectedStatus"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500"
            >
              <option value="">All Status</option>
              <option value="to-read">To Read</option>
              <option value="reading">Reading</option>
              <option value="completed">Completed</option>
              <option value="bookmarked">Bookmarked</option>
            </select>
          </div>
          
          <!-- Type Filter -->
          <div class="md:w-48">
            <select
              v-model="selectedType"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500"
            >
              <option value="">All Types</option>
              <option value="article">Articles</option>
              <option value="video">Videos</option>
              <option value="course">Courses</option>
              <option value="documentation">Documentation</option>
              <option value="tutorial">Tutorials</option>
              <option value="book">Books</option>
            </select>
          </div>
        </div>
      </div>

      <!-- View Toggle -->
      <div class="flex justify-between items-center mb-6">
        <div class="flex space-x-2">
          <button
            @click="viewMode = 'grid'"
            class="px-3 py-2 rounded-lg font-medium transition-colors"
            :class="viewMode === 'grid' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:text-gray-900'"
          >
            📊 Grid
          </button>
          <button
            @click="viewMode = 'list'"
            class="px-3 py-2 rounded-lg font-medium transition-colors"
            :class="viewMode === 'list' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:text-gray-900'"
          >
            📄 List
          </button>
        </div>
        
        <div class="flex items-center space-x-4 text-sm text-gray-600">
          <span>{{ filteredResources.length }} resources found</span>
          <select
            v-model="sortBy"
            class="border border-gray-300 rounded px-2 py-1 text-sm"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="title">Title A-Z</option>
            <option value="technology">Technology</option>
            <option value="status">Status</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      <!-- Learning Resources -->
      <div v-if="filteredResources.length === 0" class="text-center py-12">
        <div class="text-gray-400 text-6xl mb-4">📚</div>
        <h3 class="text-xl font-medium text-gray-900 mb-2">No resources found</h3>
        <p class="text-gray-600 mb-4">Start building your learning library by adding resources</p>
        <button
          @click="showAddResourceModal = true"
          class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium"
        >
          Add Your First Resource
        </button>
      </div>

      <!-- Grid View -->
      <div v-else-if="viewMode === 'grid'" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <LearningResourceCard
          v-for="resource in filteredResources"
          :key="resource.id"
          :resource="resource"
          @update-status="updateResourceStatus"
          @update-rating="updateResourceRating"
          @edit="editResource"
          @delete="deleteResource"
          @open="openResource"
        />
      </div>

      <!-- List View -->
      <div v-else class="space-y-3">
        <LearningItem
          v-for="resource in filteredResources"
          :key="resource.id"
          :resource="resource"
          @edit="editResource"
          @delete="deleteResource"
        />
      </div>

      <!-- Pagination -->
      <div v-if="filteredResources.length > 0" class="mt-8 flex justify-center">
        <div class="flex items-center space-x-2">
          <button
            @click="currentPage > 1 && (currentPage--)"
            :disabled="currentPage === 1"
            class="px-3 py-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          
          <span class="px-4 py-2 text-sm text-gray-600">
            Page {{ currentPage }} of {{ totalPages }}
          </span>
          
          <button
            @click="currentPage < totalPages && (currentPage++)"
            :disabled="currentPage === totalPages"
            class="px-3 py-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    </div>

    <!-- Add Resource Modal -->
    <AddResourceModal
      v-if="showAddResourceModal"
      @close="showAddResourceModal = false"
      @added="handleResourceAdded"
    />

    <!-- Import URL Modal -->
    <ImportUrlModal
      v-if="showImportModal"
      @close="showImportModal = false"
      @imported="handleResourceImported"
    />

    <!-- Edit Resource Modal -->
    <EditResourceModal
      v-if="showEditModal && editingResource"
      :resource="editingResource"
      @close="closeEditModal"
      @updated="handleResourceUpdated"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import type { LearningResource } from '@/types'

// Import components
import StatCard from '@/components/StatCard.vue'
import LearningItem from '@/components/LearningItem.vue'
import LearningResourceCard from '@/components/LearningResourceCard.vue'
// import AddResourceModal from '@/components/AddResourceModal.vue'
// import ImportUrlModal from '@/components/ImportUrlModal.vue'
// import EditResourceModal from '@/components/EditResourceModal.vue'

// Reactive state
const searchQuery = ref<string>('')
const selectedTechnology = ref<string>('')
const selectedStatus = ref<string>('')
const selectedType = ref<string>('')
const viewMode = ref<'grid' | 'list'>('grid')
const sortBy = ref<string>('newest')
const currentPage = ref<number>(1)
const itemsPerPage = 12

const showAddResourceModal = ref<boolean>(false)
const showImportModal = ref<boolean>(false)
const showEditModal = ref<boolean>(false)
const editingResource = ref<LearningResource | null>(null)

const learningResources = ref<LearningResource[]>([])

// Computed properties
const totalResources = computed<number>(() => learningResources.value.length)

const inProgressCount = computed<number>(() => 
  learningResources.value.filter(r => r.status === 'reading').length
)

const completedCount = computed<number>(() => 
  learningResources.value.filter(r => r.status === 'completed').length
)

const weeklyHours = computed<string>(() => {
  // Calculate hours spent learning this week
  const thisWeek = learningResources.value.filter(r => {
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)
    return r.status === 'completed' && new Date(r.completedAt || '') > weekAgo
  })
  
  const totalMinutes = thisWeek.reduce((sum, r) => sum + (r.estimatedTime || 0), 0)
  return `${Math.round(totalMinutes / 60)}h`
})

const technologies = computed<string[]>(() => {
  const techs = [...new Set(learningResources.value.map(r => r.technology))]
  return techs.sort()
})

const filteredResources = computed<LearningResource[]>(() => {
  let filtered = learningResources.value

  // Search filter
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(r => 
      r.title.toLowerCase().includes(query) ||
      r.technology.toLowerCase().includes(query) ||
      r.description?.toLowerCase().includes(query)
    )
  }

  // Technology filter
  if (selectedTechnology.value) {
    filtered = filtered.filter(r => r.technology === selectedTechnology.value)
  }

  // Status filter
  if (selectedStatus.value) {
    filtered = filtered.filter(r => r.status === selectedStatus.value)
  }

  // Type filter
  if (selectedType.value) {
    filtered = filtered.filter(r => r.type === selectedType.value)
  }

  // Sorting
  filtered.sort((a, b) => {
    switch (sortBy.value) {
      case 'newest':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      case 'oldest':
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      case 'title':
        return a.title.localeCompare(b.title)
      case 'technology':
        return a.technology.localeCompare(b.technology)
      case 'status':
        return a.status.localeCompare(b.status)
      case 'rating':
        return (b.rating || 0) - (a.rating || 0)
      default:
        return 0
    }
  })

  return filtered
})

const totalPages = computed<number>(() => 
  Math.ceil(filteredResources.value.length / itemsPerPage)
)

// Functions
function updateResourceStatus(resourceId: number, newStatus: LearningResource['status']): void {
  const resource = learningResources.value.find(r => r.id === resourceId)
  if (resource) {
    resource.status = newStatus
    resource.updatedAt = new Date().toISOString()
    if (newStatus === 'completed') {
      resource.completedAt = new Date().toISOString()
    }
    // Save to backend/Supabase later
  }
}

function updateResourceRating(resourceId: number, rating: number): void {
  const resource = learningResources.value.find(r => r.id === resourceId)
  if (resource) {
    resource.rating = rating
    resource.updatedAt = new Date().toISOString()
    // Save to backend/Supabase later
  }
}

function editResource(resourceId: number): void {
  editingResource.value = learningResources.value.find(r => r.id === resourceId) || null
  showEditModal.value = true
}

function deleteResource(resourceId: number): void {
  if (confirm('Are you sure you want to delete this resource?')) {
    learningResources.value = learningResources.value.filter(r => r.id !== resourceId)
    // Delete from backend/Supabase later
  }
}

function openResource(resource: LearningResource): void {
  if (resource.url) {
    // Mark as reading if not already completed
    if (resource.status === 'to-read' || resource.status === 'bookmarked') {
      updateResourceStatus(resource.id, 'reading')
    }
    window.open(resource.url, '_blank')
  }
}

function handleResourceAdded(resource: LearningResource): void {
  learningResources.value.unshift(resource)
  showAddResourceModal.value = false
}

function handleResourceImported(resource: LearningResource): void {
  learningResources.value.unshift(resource)
  showImportModal.value = false
}

function closeEditModal(): void {
  showEditModal.value = false
  editingResource.value = null
}

function handleResourceUpdated(updatedResource: LearningResource): void {
  const index = learningResources.value.findIndex(r => r.id === updatedResource.id)
  if (index !== -1) {
    learningResources.value[index] = updatedResource
  }
  closeEditModal()
}

function loadLearningResources(): void {
  // Sample data - will be replaced with Supabase data
  const now = new Date().toISOString()
  
  learningResources.value = [
    {
      id: 1,
      title: 'Vue 3 Composition API Deep Dive',
      type: 'article',
      url: 'https://vuejs.org/guide/composition-api',
      description: 'Complete guide to Vue 3 Composition API with practical examples',
      technology: 'Vue.js',
      status: 'reading',
      rating: 5,
      estimatedTime: 45,
      createdAt: now,
      updatedAt: now
    },
    {
      id: 2,
      title: 'TypeScript Handbook',
      type: 'documentation',
      url: 'https://www.typescriptlang.org/docs/',
      description: 'Official TypeScript documentation and handbook',
      technology: 'TypeScript',
      status: 'to-read',
      estimatedTime: 120,
      createdAt: now,
      updatedAt: now
    },
    {
      id: 3,
      title: 'Go by Example',
      type: 'tutorial',
      url: 'https://gobyexample.com/',
      description: 'Hands-on introduction to Go using annotated example programs',
      technology: 'Go',
      status: 'completed',
      rating: 4,
      estimatedTime: 90,
      completedAt: now,
      createdAt: now,
      updatedAt: now
    },
    {
      id: 4,
      title: 'Supabase Authentication Guide',
      type: 'article',
      url: 'https://supabase.com/docs/guides/auth',
      description: 'Complete guide to implementing authentication with Supabase',
      technology: 'Supabase',
      status: 'bookmarked',
      estimatedTime: 60,
      createdAt: now,
      updatedAt: now
    },
    {
      id: 5,
      title: 'Clean Code Principles',
      type: 'book',
      description: 'Best practices for writing maintainable and readable code',
      technology: 'Software Engineering',
      status: 'reading',
      rating: 5,
      estimatedTime: 480,
      createdAt: now,
      updatedAt: now
    }
  ]
}

// Load data on component mount
onMounted(() => {
  loadLearningResources()
})
</script>

<template>
  <nav class="bg-white shadow-lg border-b border-gray-200 relative z-40">
    <div class="max-w-7xl mx-auto px-4">
      <div class="flex justify-between items-center h-16">
        <div class="flex items-center space-x-4">
          <h1 class="text-xl font-bold text-gray-800">📖 Developer Diary</h1>
          <span class="text-sm text-gray-500 hidden md:block">
            {{ currentDate }}
          </span>
        </div>
        
        <!-- Desktop Navigation -->
        <div class="hidden lg:flex space-x-4">
          <router-link
            v-for="link in navLinks"
            :key="link.name"
            :to="link.path"
            class="flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors"
            :class="isActiveRoute(link) 
              ? 'bg-blue-100 text-blue-700' 
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'"
          >
            <span class="mr-2">{{ link.icon }}</span>
            {{ link.name }}
          </router-link>
        </div>

        <!-- Mobile Menu Button -->
        <div class="lg:hidden">
          <button
            @click="mobileMenuOpen = !mobileMenuOpen"
            class="text-gray-600 hover:text-gray-900 p-2 rounded-md transition-colors"
            :class="mobileMenuOpen ? 'bg-gray-100' : ''"
          >
            <span v-if="!mobileMenuOpen" class="text-xl">☰</span>
            <span v-else class="text-xl">✕</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Navigation Overlay -->
    <Teleport to="body">
      <div
        v-if="mobileMenuOpen"
        class="fixed inset-0 z-50 md:hidden"
        @click="mobileMenuOpen = false"
      >
        <!-- Backdrop -->

<div class="fixed inset-0 bg-black opacity-50 transition-opacity"></div>

        
        <!-- Mobile Menu Panel -->
        <div class="fixed top-0 right-0 h-full w-80 max-w-sm bg-white shadow-xl transform transition-transform">
          <!-- Header -->
          <div class="flex items-center justify-between p-4 border-b border-gray-200">
            <h2 class="text-lg font-semibold text-gray-900">Navigation</h2>
            <button
              @click="mobileMenuOpen = false"
              class="text-gray-400 hover:text-gray-600 p-2 rounded-md transition-colors"
            >
              <span class="text-xl">✕</span>
            </button>
          </div>
          
          <!-- Navigation Links -->
          <div class="flex flex-col py-4" @click.stop>
            <router-link
              v-for="link in navLinks"
              :key="link.name"
              :to="link.path"
              @click="mobileMenuOpen = false"
              class="flex items-center justify-between px-6 py-4 text-base font-medium transition-colors hover:bg-gray-50"
              :class="isActiveRoute(link)
                ? 'bg-blue-50 text-blue-700 border-r-4 border-blue-700'
                : 'text-gray-600 hover:text-gray-900'"
            >
              <div class="flex items-center">
                <span class="mr-4 text-xl">{{ link.icon }}</span>
                {{ link.name }}
              </div>
              
              <!-- Badge -->
              <span v-if="link.badge" class="ml-auto">
                <span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                  {{ link.badge }}
                </span>
              </span>
              
              <!-- Active indicator arrow -->
              <span v-if="isActiveRoute(link)" class="ml-2 text-blue-700">
                →
              </span>
            </router-link>
          </div>
          
          <!-- Footer Section (Optional) -->
          <div class="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 bg-gray-50">
            <div class="text-center">
              <p class="text-sm text-gray-500">{{ currentDate }}</p>
              <p class="text-xs text-gray-400 mt-1">Keep building! 🚀</p>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </nav>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import type { NavLink } from '@/types'

const route = useRoute()
const mobileMenuOpen = ref<boolean>(false)

// Enhanced nav links for developer workflow
const navLinks: NavLink[] = [
  { 
    name: 'Dashboard', 
    path: '/', 
    icon: '🏠',
    exactMatch: true
  },
  { 
    name: 'Tasks', 
    path: '/tasks', 
    icon: '✅',
    badge: undefined // Will be populated with task count
  },
  { 
    name: 'Learning', 
    path: '/learning', 
    icon: '📚',
    badge: undefined // Will be populated with pending resources
  },
  { 
    name: 'Projects', 
    path: '/projects', 
    icon: '🚀',
    badge: undefined // Will be populated with active projects
  },
  { 
    name: 'Research', 
    path: '/research', 
    icon: '🔬',
    badge: undefined
  },
  { 
    name: 'Notes', 
    path: '/notes', 
    icon: '📝',
    badge: undefined
  },
  { 
    name: 'Analytics', 
    path: '/analytics', 
    icon: '📊',
    badge: undefined
  }
]

// Computed property for current date
const currentDate = computed<string>(() => {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  })
})

// Enhanced route matching function
function isActiveRoute(link: NavLink): boolean {
  if (link.exactMatch) {
    return route.path === link.path
  }
  
  // Handle nested routes (e.g., /tasks/123 should highlight Tasks)
  if (link.path === '/') {
    return route.path === '/'
  }
  
  return route.path.startsWith(link.path)
}

// Close mobile menu on escape key
function handleEscapeKey(event: KeyboardEvent): void {
  if (event.key === 'Escape') {
    mobileMenuOpen.value = false
  }
}

// Prevent body scroll when mobile menu is open
function toggleBodyScroll(isOpen: boolean): void {
  if (isOpen) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
}

// Watch for mobile menu state changes
function handleMobileMenuChange(): void {
  toggleBodyScroll(mobileMenuOpen.value)
}

// Lifecycle hooks
onMounted(() => {
  document.addEventListener('keydown', handleEscapeKey)
  // Watch for mobile menu changes
  watch(mobileMenuOpen, handleMobileMenuChange)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleEscapeKey)
  // Restore body scroll when component unmounts
  document.body.style.overflow = ''
})

// Watch for route changes to close mobile menu
watch(route, () => {
  mobileMenuOpen.value = false
})
</script>

<style scoped>
/* Smooth slide-in animation for mobile menu */
.transform {
  transform: translateX(0);
}

/* You can add custom animations here if needed */
@media (max-width: 767px) {
  .mobile-menu-enter-active,
  .mobile-menu-leave-active {
    transition: all 0.3s ease;
  }
  
  .mobile-menu-enter-from {
    transform: translateX(100%);
    opacity: 0;
  }
  
  .mobile-menu-leave-to {
    transform: translateX(100%);
    opacity: 0;
  }
}
</style>

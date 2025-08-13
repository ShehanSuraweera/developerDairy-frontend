<template>
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div class="bg-white rounded-lg w-full max-w-md max-h-screen overflow-y-auto">
      <div class="p-6">
        <div class="flex justify-between items-center mb-6">
          <h3 class="text-lg font-semibold text-gray-900">Quick Add</h3>
          <button
            @click="emit('close')"
            class="text-gray-400 hover:text-gray-600 p-1"
          >
            ✕
          </button>
        </div>
        
        <!-- Type Selection -->
        <div class="grid grid-cols-2 gap-3 mb-6">
          <button
            v-for="type in quickAddTypes"
            :key="type.value"
            @click="selectedType = type.value"
            class="flex flex-col items-center p-4 rounded-lg border-2 transition-all"
            :class="selectedType === type.value
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-200 hover:border-gray-300'"
          >
            <span class="text-2xl mb-2">{{ type.icon }}</span>
            <span class="text-sm font-medium">{{ type.label }}</span>
          </button>
        </div>
        
        <!-- Dynamic Form -->
        <form @submit.prevent="handleSubmit">
          <!-- ... rest of your form content ... -->
          
          <!-- Form Actions -->
          <div class="flex justify-end space-x-3 mt-6 pt-6 border-t border-gray-200">
            <button
              type="button"
              @click="emit('close')"
              class="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium"
            >
              Add {{ quickAddTypes.find(t => t.value === selectedType)?.label }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits<{
  close: []
  added: [data: any]
}>()

const quickAddTypes = [
  { value: 'note', label: 'Note', icon: '📝' },
  { value: 'task', label: 'Task', icon: '✅' }
]

const selectedType = ref(quickAddTypes[0].value) // Default to first type

// ... rest of your reactive data ...

function handleSubmit(): void {
  let data
  const now = new Date().toISOString()

  // ... your data preparation logic ...

  emit('added', data)
  resetForms()
}

// ... rest of your functions ...
function resetForms() {
    selectedType.value = quickAddTypes[0].value
    // Reset other form fields here if you have them, e.g.:
    // noteContent.value = ''
    // taskTitle.value = ''
    // taskDueDate.value = null
}

</script>
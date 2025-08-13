<template>
  <div class="task-calendar">
    <div class="flex items-center justify-between mb-6">
      <h3 class="text-lg font-semibold text-gray-900">{{ currentMonth }} {{ currentYear }}</h3>
      <div class="flex space-x-2">
        <button @click="previousMonth" class="p-2 rounded-lg hover:bg-gray-100">←</button>
        <button @click="nextMonth" class="p-2 rounded-lg hover:bg-gray-100">→</button>
      </div>
    </div>

    <div class="grid grid-cols-7 gap-1 mb-2">
      <div
        v-for="day in daysOfWeek"
        :key="day"
        class="p-2 text-center text-sm font-medium text-gray-600"
      >
        {{ day }}
      </div>
    </div>

    <div class="grid grid-cols-7 gap-1">
      <div
        v-for="date in calendarDates"
        :key="date.dateString"
        class="min-h-24 border border-gray-200 rounded p-1 cursor-pointer hover:bg-gray-50"
        :class="{
          'bg-blue-50': date.isToday,
          'text-gray-400': !date.isCurrentMonth,
        }"
        @click="$emit('date-selected', date.date)"
      >
        <div class="text-sm font-medium mb-1">{{ date.day }}</div>
        <div class="space-y-1">
          <div
            v-for="task in getTasksForDate(date.date)"
            :key="task.id"
            class="text-xs p-1 rounded truncate cursor-pointer"
            :class="getTaskClass(task)"
            @click.stop="$emit('task-clicked', task.id)"
          >
            {{ task.title }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Task } from '@/types'

interface Props {
  tasks: Task[]
}

const props = defineProps<Props>()

defineEmits<{
  'date-selected': [date: Date]
  'task-clicked': [taskId: number]
}>()

const currentDate = ref(new Date())

const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const currentMonth = computed(() =>
  currentDate.value.toLocaleDateString('en-US', { month: 'long' }),
)

const currentYear = computed(() => currentDate.value.getFullYear())

const calendarDates = computed(() => {
  const year = currentDate.value.getFullYear()
  const month = currentDate.value.getMonth()

  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const startDate = new Date(firstDay)
  startDate.setDate(startDate.getDate() - firstDay.getDay())

  const dates = []
  const today = new Date()

  for (
    let d = new Date(startDate);
    d <= lastDay || dates.length % 7 !== 0;
    d.setDate(d.getDate() + 1)
  ) {
    dates.push({
      date: new Date(d),
      day: d.getDate(),
      dateString: d.toISOString().split('T')[0],
      isCurrentMonth: d.getMonth() === month,
      isToday: d.toDateString() === today.toDateString(),
    })
  }

  return dates
})

function getTasksForDate(date: Date): Task[] {
  const dateString = date.toISOString().split('T')[0]
  return props.tasks.filter((task) => task.dueDate === dateString)
}

function getTaskClass(task: Task): string {
  if (task.completed) return 'bg-green-100 text-green-800'

  switch (task.priority) {
    case 'urgent':
      return 'bg-red-100 text-red-800'
    case 'high':
      return 'bg-orange-100 text-orange-800'
    case 'medium':
      return 'bg-yellow-100 text-yellow-800'
    case 'low':
      return 'bg-blue-100 text-blue-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

function previousMonth(): void {
  currentDate.value = new Date(currentDate.value.getFullYear(), currentDate.value.getMonth() - 1, 1)
}

function nextMonth(): void {
  currentDate.value = new Date(currentDate.value.getFullYear(), currentDate.value.getMonth() + 1, 1)
}
</script>

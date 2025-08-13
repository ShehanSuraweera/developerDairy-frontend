import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import './style.css'

const app = createApp(App)



// Global component registration (optional)
import StatCard from './components/StatCard.vue'
import DashboardCard from './components/DashboardCard.vue'
import TaskItem from './components/TaskItem.vue'
import LearningItem from './components/LearningItem.vue'
import ProjectCard from './components/ProjectCard.vue'
import ActivityItem from './components/ActivityItem.vue'
import QuickActionButton from './components/QuickActionButton.vue'


// Register global components (optional)
app.component('StatCard', StatCard)
app.component('DashboardCard', DashboardCard)
app.component('TaskItem', TaskItem)
app.component('LearningItem', LearningItem)
app.component('ProjectCard', ProjectCard)
app.component('ActivityItem', ActivityItem)
app.component('QuickActionButton', QuickActionButton)

app.use(router)
app.mount('#app')

app.use(createPinia())

// Base types
export interface Task {
  id: string
  title: string
  description?: string
  completed: boolean
  dueDate: string
  priority: 'low' | 'medium' | 'high' | 'urgent'
  category: 'personal' | 'office' | 'learning' | 'research'
  status: 'pending' | 'in-progress' | 'review' | 'completed' | 'cancelled'
  projectId?: string // UUID string
  tags: string[]
  createdAt: string
  updatedAt: string
}

export interface LearningResource {
  id: number
  title: string
  type: 'article' | 'documentation' | 'video' | 'course' | 'tutorial' | 'book'
  url?: string
  description?: string
  technology: string
  status: 'to-read' | 'reading' | 'completed' | 'bookmarked'
  rating?: number
  notes?: string
  estimatedTime?: number
  completedAt?: string
  createdAt: string
  updatedAt: string
}

export interface Project {
  id: number
  name: string
  type: 'office' | 'research' | 'personal'
  description?: string
  status: 'active' | 'on-hold' | 'completed' | 'archived'
  priority: 'low' | 'medium' | 'high'
  startDate: string
  dueDate?: string
  progress: number
  technologies: string[]
  resources: ProjectResource[]
  createdAt: string
  updatedAt: string
}

export interface ProjectResource {
  id: number
  projectId: number
  title: string
  type: 'document' | 'link' | 'file' | 'note'
  url?: string
  content?: string
  category: string
  createdAt: string
}

export interface DailyEntry {
  id: number
  date: string
  learningGoals: string[]
  accomplishments: string[]
  challenges: string[]
  tomorrowPlans: string[]
  mood: 'excellent' | 'good' | 'okay' | 'challenging' | 'difficult'
  productivityScore: number
  createdAt: string
  updatedAt: string
}

export interface QuickStats {
  tasksToday: number
  tasksCompleted: number
  learningResources: number
  activeProjects: number
  researchProgress: number
  weeklyLearningHours: number
}

export interface NavLink {
  name: string
  path: string
  icon: string
  badge?: number | string
  exactMatch?: boolean
}

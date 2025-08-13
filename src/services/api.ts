import axios from 'axios'
import type { Task } from '@/types'

// API Configuration
const API_BASE_URL = 'http://localhost:8080/api/v1'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 seconds timeout
})

// Request interceptor for authentication (future use)
apiClient.interceptors.request.use((config) => {
  // Add auth token if needed
  // const token = localStorage.getItem('authToken')
  // if (token) {
  //   config.headers.Authorization = `Bearer ${token}`
  // }
  return config
})

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error)
    return Promise.reject(error)
  },
)

// Task API functions
export const taskAPI = {
  // Get all tasks with optional filters
  getTasks: (filters?: any) => {
    const params = new URLSearchParams(filters)
    return apiClient.get(`/tasks?${params.toString()}`)
  },

  // Get task by ID
  getTask: (id: string) => {
    return apiClient.get(`/tasks/${id}`)
  },

  // Create new task
  createTask: (taskData: any) => {
    return apiClient.post('/tasks', taskData)
  },

  // Update task
  updateTask: (id: string, taskData: any) => {
    return apiClient.put(`/tasks/${id}`, taskData)
  },

  // Delete task
  deleteTask: (id: string) => {
    return apiClient.delete(`/tasks/${id}`)
  },

  // Get task statistics
  getStats: () => {
    return apiClient.get('/tasks/stats')
  },
}

'use client'

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react'
import { Task, TaskCategory, TaskPriority } from '@/lib/types'
import {
  loadTasks,
  saveTasks,
  createTask,
  toggleTask,
  deleteTask,
  getProgress,
} from '@/lib/tasks'

interface TasksContextValue {
  tasks: Task[]
  progress: { total: number; done: number; pct: number }
  addTask: (name: string, cat: TaskCategory, pri: TaskPriority, time: string) => void
  toggle: (id: string) => void
  remove: (id: string) => void
}

const TasksContext = createContext<TasksContextValue | null>(null)

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([])

  // Cargar desde localStorage al montar
  useEffect(() => {
    setTasks(loadTasks())
  }, [])

  // Guardar cada vez que cambian
  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  const addTask = useCallback(
    (name: string, cat: TaskCategory, pri: TaskPriority, time: string) => {
      if (!name.trim()) return
      setTasks((prev) => [...prev, createTask(name, cat, pri, time)])
    },
    []
  )

  const toggle = useCallback((id: string) => {
    setTasks((prev) => toggleTask(prev, id))
  }, [])

  const remove = useCallback((id: string) => {
    setTasks((prev) => deleteTask(prev, id))
  }, [])

  return (
    <TasksContext.Provider
      value={{ tasks, progress: getProgress(tasks), addTask, toggle, remove }}
    >
      {children}
    </TasksContext.Provider>
  )
}

export function useTasks() {
  const ctx = useContext(TasksContext)
  if (!ctx) throw new Error('useTasks must be used inside TasksProvider')
  return ctx
}

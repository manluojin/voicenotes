import { useEffect, useState } from 'react'
import type { Note } from '@/types/note.types'
import { getDeadlineStatus } from '@/utils/deadlineUtils'

interface NotificationResult {
  hasPermission: boolean
  pendingNotes: Note[]
  requestPermission: () => Promise<void>
}

export function useDeadlineNotifications(notes: Note[]): NotificationResult {
  const [hasPermission, setHasPermission] = useState(false)
  const [pendingNotes, setPendingNotes] = useState<Note[]>([])

  useEffect(() => {
    if ('Notification' in window) {
      setHasPermission(Notification.permission === 'granted')
    }
  }, [])

  useEffect(() => {
    const urgentNotes = notes.filter((note) => {
      if (!note.deadline) return false
      const status = getDeadlineStatus(note.deadline)
      return status.isOverdue || status.isToday
    })
    setPendingNotes(urgentNotes)
  }, [notes])

  const requestPermission = async () => {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission()
      setHasPermission(permission === 'granted')
      
      if (permission === 'granted' && pendingNotes.length > 0) {
        showPendingNotifications(pendingNotes)
      }
    }
  }

  const showPendingNotifications = (notes: Note[]) => {
    notes.forEach((note, index) => {
      setTimeout(() => {
        if (Notification.permission === 'granted' && note.deadline) {
          const status = getDeadlineStatus(note.deadline)
          const title = status.isOverdue ? '笔记已逾期' : '笔记即将截止'
          
          new Notification(title, {
            body: note.title,
            icon: '/vite.svg',
            tag: `deadline-${note.id}`,
          })
        }
      }, index * 1000)
    })
  }

  useEffect(() => {
    if (hasPermission && pendingNotes.length > 0) {
      const timer = setTimeout(() => {
        showPendingNotifications(pendingNotes)
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [hasPermission, pendingNotes])

  return {
    hasPermission,
    pendingNotes,
    requestPermission,
  }
}
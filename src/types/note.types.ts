export interface Note {
  id: string
  title: string
  content: string
  isPinned: boolean
  createdAt: Date
  updatedAt: Date
  deadline?: Date
  isUrgent: boolean
}

export type CreateNoteInput = Omit<Note, 'id' | 'createdAt' | 'updatedAt'>

export type UpdateNoteInput = Partial<Omit<Note, 'id' | 'createdAt' | 'updatedAt'>>

export interface DeadlineStatus {
  isOverdue: boolean
  isToday: boolean
  isTomorrow: boolean
  isThisWeek: boolean
  remainingDays: number
  remainingHours: number
  statusText: string
}

export type QuickDeadlineOption = 'today' | 'tomorrow' | 'thisWeek' | 'nextWeek'